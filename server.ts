import express, { type Request, type Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import dns from 'node:dns/promises';
import net from 'node:net';
import dotenv from 'dotenv';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');

interface StoredInquiry {
  id: string;
  receivedAt: string;
  fullName: string;
  email: string;
  country: string;
  phone: string;
  businessName: string;
  service: string;
  currency: string;
  budget: string;
  description: string;
  forwarded: boolean;
}

const ALLOWED_CURRENCIES = new Set(['USD', 'EUR', 'GBP', 'AED']);
const ALLOWED_SERVICES = new Set([
  'Video Editing',
  'Graphic Designing',
  'Social Media Management',
  'Website Development',
  'Digital Marketing',
  'Real Estate Marketing',
  'AI Solutions & Automation',
  'Branding & Creative Solutions',
  'Multiple Services / Full Digital Package',
]);

// Simple in-memory rate limiter (5 submissions per IP per 10 minutes)
const rateBuckets = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return false;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return true;
}

function isPrivateIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const parts = ip.split('.').map(Number);
    if (parts[0] === 10 || parts[0] === 127 || parts[0] === 0) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
    return false;
  }
  if (net.isIPv6(ip)) {
    const normalized = ip.toLowerCase();
    return (
      normalized === '::1' ||
      normalized.startsWith('fc') ||
      normalized.startsWith('fd') ||
      normalized.startsWith('fe80') ||
      normalized.includes('127.0.0.1')
    );
  }
  return true;
}

async function isSafeWebhookUrl(rawUrl: string): Promise<URL | null> {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();
    if (host === 'localhost' || host.endsWith('.local')) return null;
    if (net.isIP(host)) {
      return isPrivateIp(host) ? null : parsed;
    }
    const records = await dns.lookup(host, { all: true });
    if (records.length === 0) return null;
    for (const rec of records) {
      if (isPrivateIp(rec.address)) return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function assertConfinedPath(targetPath: string, baseDir: string): string {
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(targetPath);
  if (!resolvedTarget.startsWith(resolvedBase + path.sep)) {
    throw new Error('Invalid storage path');
  }
  return resolvedTarget;
}

async function readInquiries(): Promise<StoredInquiry[]> {
  try {
    const safeFile = assertConfinedPath(INQUIRIES_FILE, DATA_DIR);
    const raw = await fs.readFile(safeFile, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function appendInquiry(record: StoredInquiry): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const safeFile = assertConfinedPath(INQUIRIES_FILE, DATA_DIR);
  const existing = await readInquiries();
  existing.unshift(record);
  const tmpFile = assertConfinedPath(
    path.resolve(DATA_DIR, `inquiries.${crypto.randomBytes(6).toString('hex')}.tmp`),
    DATA_DIR
  );
  await fs.writeFile(tmpFile, JSON.stringify(existing, null, 2), 'utf8');
  await fs.rename(tmpFile, safeFile);
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\0/g, '').trim().slice(0, maxLen);
}

function safeCompareToken(provided: string, expected: string): boolean {
  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length || a.length === 0) return false;
  return crypto.timingSafeEqual(a, b);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/config/public', (_req: Request, res: Response) => {
    res.json({
      whatsappConfigured: Boolean((process.env.VITE_WHATSAPP_NUMBER ?? '').replace(/[^\d]/g, '')),
      webhookConfigured: Boolean((process.env.INQUIRY_WEBHOOK_URL ?? '').trim()),
    });
  });

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many inquiries submitted recently. Please wait a few minutes before trying again.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};

    // Honeypot check — silently reject automated spam bots
    const honeypot = sanitizeText(body.company_website, 200);
    if (honeypot.length > 0) {
      res.status(400).json({ ok: false, error: 'Invalid submission detected.' });
      return;
    }

    // Minimum fill time check (blocks instant bot posts)
    const elapsed = typeof body.formElapsedMs === 'number' ? body.formElapsedMs : 2000;
    if (elapsed < 1200) {
      res.status(400).json({
        ok: false,
        error: 'Please take a moment to review your inquiry before submitting.',
      });
      return;
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const country = sanitizeText(body.country, 100);
    const phone = sanitizeText(body.phone, 40);
    const businessName = sanitizeText(body.businessName, 140);
    const service = sanitizeText(body.service, 100);
    const currencyRaw = sanitizeText(body.currency, 8).toUpperCase();
    const currency = ALLOWED_CURRENCIES.has(currencyRaw) ? currencyRaw : 'USD';
    const budget = sanitizeText(body.budget, 80);
    const description = sanitizeText(body.description, 3000);

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (!country) {
      fieldErrors.country = 'Please select your country.';
    }
    if (phone && !/^[0-9+\-\s().]{6,25}$/.test(phone)) {
      fieldErrors.phone = 'Please enter a valid international phone number.';
    }
    if (!ALLOWED_SERVICES.has(service)) {
      fieldErrors.service = 'Please select a valid service.';
    }
    if (description.length < 15) {
      fieldErrors.description = 'Please include at least 15 characters describing your project.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please correct the highlighted fields before submitting.',
        fieldErrors,
      });
      return;
    }

    const id = `NB-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    let forwarded = false;
    const rawWebhook = (process.env.INQUIRY_WEBHOOK_URL ?? '').trim();
    if (rawWebhook) {
      const safeUrl = await isSafeWebhookUrl(rawWebhook);
      if (safeUrl) {
        try {
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 5000);
          const forwardRes = await fetch(safeUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({
              id,
              receivedAt,
              agencyEmailTarget: (process.env.AGENCY_NOTIFICATION_EMAIL ?? '').trim() || undefined,
              fullName,
              email,
              country,
              phone,
              businessName,
              service,
              currency,
              budget,
              description,
            }),
          });
          clearTimeout(timeout);
          forwarded = forwardRes.ok;
        } catch {
          forwarded = false;
        }
      }
    }

    const record: StoredInquiry = {
      id,
      receivedAt,
      fullName,
      email,
      country,
      phone,
      businessName,
      service,
      currency,
      budget,
      description,
      forwarded,
    };

    try {
      await appendInquiry(record);
    } catch {
      res.status(500).json({
        ok: false,
        error: 'We encountered a server error while saving your inquiry. Please try again later.',
      });
      return;
    }

    res.status(201).json({
      ok: true,
      id,
      receivedAt,
      deliveryMode: forwarded ? 'stored_and_forwarded' : 'stored',
    });
  });

  // Protected admin inquiry listing — requires ADMIN_VIEW_TOKEN Bearer token
  app.get('/api/inquiries', async (req: Request, res: Response) => {
    const adminToken = (process.env.ADMIN_VIEW_TOKEN ?? '').trim();
    if (!adminToken) {
      res.status(503).json({
        ok: false,
        error: 'Inquiry access is disabled until ADMIN_VIEW_TOKEN is configured on the server.',
      });
      return;
    }
    const authHeader = req.headers.authorization ?? '';
    const provided = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!safeCompareToken(provided, adminToken)) {
      res.status(401).json({ ok: false, error: 'Unauthorized.' });
      return;
    }
    const records = await readInquiries();
    res.json({ ok: true, count: records.length, inquiries: records });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(DIST_DIR));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(DIST_DIR, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Northbridge Digital server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
