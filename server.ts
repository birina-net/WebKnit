import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import { isIP } from 'node:net';
import path from 'path';

const PORT = Number(process.env.PORT) || 3000;
const ALLOWED_SERVICES = new Set(['Flagship Website', 'App Development']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAKE_HOST_REGEX = /^(?:[a-z0-9-]+\.)+(?:make|integromat)\.com$/i;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const GEO_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const GEO_CACHE_MAX_ENTRIES = 1000;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

interface GeoCacheEntry {
  country: string;
  expiresAt: number;
}

interface PricingTier {
  currency: string;
  headlinePrice: string;
  ctaPrice: string;
}

const REGIONAL_PRICING: Record<'CA' | 'AE' | 'IN' | 'US' | 'DEFAULT', PricingTier> = {
  CA: {
    currency: 'CAD',
    headlinePrice: '$499',
    ctaPrice: '$499',
  },
  AE: {
    currency: 'AED',
    headlinePrice: 'AED899',
    ctaPrice: 'AED899',
  },
  IN: {
    currency: 'INR',
    headlinePrice: '₹6999/-',
    ctaPrice: '₹6999/-',
  },
  US: {
    currency: 'USD',
    headlinePrice: '$399',
    ctaPrice: '$399',
  },
  DEFAULT: {
    currency: 'USD',
    headlinePrice: '$399',
    ctaPrice: '$399',
  },
};

const rateLimitStore = new Map<string, RateLimitEntry>();
const geoCacheStore = new Map<string, GeoCacheEntry>();

function stripControlChars(value: string, preserveNewlines = false): string {
  return preserveNewlines
    ? value.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    : value.replace(/[\x00-\x1F\x7F]/g, ' ');
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

function validateMakeWebhookUrl(rawUrl: string): string | null {
  try {
    const cleaned = rawUrl.trim().replace(/^["']+|["']+$/g, '').trim();
    const parsed = new URL(cleaned);
    if (parsed.protocol !== 'https:') {
      return null;
    }
    if (!MAKE_HOST_REGEX.test(parsed.hostname)) {
      return null;
    }
    if (!parsed.pathname || parsed.pathname === '/') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function normalizeIp(rawIp: string): string {
  const trimmed = rawIp.trim();
  if (trimmed.startsWith('::ffff:')) {
    return trimmed.slice(7);
  }
  return trimmed;
}

function isPublicIp(ip: string): boolean {
  const version = isIP(ip);
  if (version === 4) {
    const parts = ip.split('.').map(Number);
    if (parts.length !== 4 || parts.some((p) => Number.isNaN(p) || p < 0 || p > 255)) {
      return false;
    }
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return false;
    if (a === 169 && b === 254) return false;
    if (a === 172 && b >= 16 && b <= 31) return false;
    if (a === 192 && b === 168) return false;
    if (a === 100 && b >= 64 && b <= 127) return false;
    if (a >= 224) return false;
    return true;
  }
  if (version === 6) {
    const lower = ip.toLowerCase();
    if (lower === '::' || lower === '::1') return false;
    if (lower.startsWith('fc') || lower.startsWith('fd')) return false;
    if (lower.startsWith('fe8') || lower.startsWith('fe9') || lower.startsWith('fea') || lower.startsWith('feb')) {
      return false;
    }
    if (lower.startsWith('ff')) return false;
    return true;
  }
  return false;
}

function getHeaderCountryCode(req: Request): string | null {
  const candidateHeaders = [
    'cf-ipcountry',
    'x-vercel-ip-country',
    'cloudfront-viewer-country',
    'x-appengine-country',
    'x-country-code',
    'x-client-country',
    'x-geo-country',
  ];

  for (const header of candidateHeaders) {
    const raw = req.headers[header];
    const value = Array.isArray(raw) ? raw[0] : raw;
    if (typeof value === 'string') {
      const code = value.trim().toUpperCase();
      if (/^[A-Z]{2}$/.test(code) && code !== 'XX' && code !== 'T1' && code !== 'ZZ') {
        return code;
      }
    }
  }
  return null;
}

function extractCandidateIps(req: Request): string[] {
  const candidateIps: string[] = [];

  const singleIpHeaders = ['cf-connecting-ip', 'true-client-ip', 'fastly-client-ip', 'x-real-ip'];
  for (const header of singleIpHeaders) {
    const raw = req.headers[header];
    const value = Array.isArray(raw) ? raw[0] : raw;
    if (typeof value === 'string' && value.trim().length > 0) {
      candidateIps.push(normalizeIp(value));
    }
  }

  const forwarded = req.headers['x-forwarded-for'];
  const forwardedList = Array.isArray(forwarded) ? forwarded : forwarded ? [forwarded] : [];
  for (const entry of forwardedList) {
    for (const part of entry.split(',')) {
      if (part.trim().length > 0) {
        candidateIps.push(normalizeIp(part));
      }
    }
  }

  const rfcForwarded = req.headers['forwarded'];
  if (typeof rfcForwarded === 'string' && rfcForwarded.length > 0) {
    const matches = rfcForwarded.matchAll(/for=(?:"?\[?)([a-fA-F0-9:.]+)(?:\]?"?)/g);
    for (const match of matches) {
      if (match[1]) {
        candidateIps.push(normalizeIp(match[1]));
      }
    }
  }

  if (req.socket.remoteAddress) {
    candidateIps.push(normalizeIp(req.socket.remoteAddress));
  }

  return candidateIps;
}

async function detectCountryFromRequest(
  req: Request
): Promise<{ country: string | null; source: 'header' | 'ip' | 'none' }> {
  const headerCountry = getHeaderCountryCode(req);
  if (headerCountry) {
    return { country: headerCountry, source: 'header' };
  }

  const publicIp = extractCandidateIps(req).find((ip) => isPublicIp(ip));
  if (!publicIp) {
    return { country: null, source: 'none' };
  }

  const now = Date.now();
  const cached = geoCacheStore.get(publicIp);
  if (cached && cached.expiresAt > now) {
    return { country: cached.country, source: 'ip' };
  }

  try {
    const geoResponse = await fetch(`https://api.country.is/${encodeURIComponent(publicIp)}`, {
      signal: AbortSignal.timeout(2500),
    });
    if (geoResponse.ok) {
      const payload = (await geoResponse.json()) as { country?: unknown };
      if (typeof payload.country === 'string' && /^[A-Z]{2}$/i.test(payload.country.trim())) {
        const country = payload.country.trim().toUpperCase();
        if (geoCacheStore.size >= GEO_CACHE_MAX_ENTRIES) {
          geoCacheStore.clear();
        }
        geoCacheStore.set(publicIp, {
          country,
          expiresAt: now + GEO_CACHE_TTL_MS,
        });
        return { country, source: 'ip' };
      }
    }
  } catch {
    // Fall back to default USD pricing when external geo lookup is unavailable
  }

  return { country: null, source: 'none' };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/pricing', async (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'private, no-store');

    const { country, source } = await detectCountryFromRequest(req);
    const tier =
      country === 'CA'
        ? REGIONAL_PRICING.CA
        : country === 'AE'
          ? REGIONAL_PRICING.AE
          : country === 'IN'
            ? REGIONAL_PRICING.IN
            : country === 'US'
              ? REGIONAL_PRICING.US
              : REGIONAL_PRICING.DEFAULT;

    res.status(200).json({
      country: country ?? 'UNKNOWN',
      source,
      currency: tier.currency,
      headlinePrice: tier.headlinePrice,
      ctaPrice: tier.ctaPrice,
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = getClientIp(req);
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many inquiries submitted recently. Please wait a few minutes or email webknit.in@gmail.com directly.',
      });
      return;
    }

    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    // Honeypot check to silently drop automated spam without wasting Make operations
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({ ok: true });
      return;
    }

    const service = typeof body.service === 'string' ? body.service.trim() : '';
    const name = typeof body.name === 'string' ? stripControlChars(body.name).trim() : '';
    const email = typeof body.email === 'string' ? stripControlChars(body.email).trim() : '';
    const mobile = typeof body.mobile === 'string' ? stripControlChars(body.mobile).trim() : '';
    const company = typeof body.company === 'string' ? stripControlChars(body.company).trim() : '';
    const brief = typeof body.brief === 'string' ? stripControlChars(body.brief, true).trim() : '';

    if (!ALLOWED_SERVICES.has(service)) {
      res.status(400).json({ error: 'Please select a valid service.' });
      return;
    }
    if (name.length < 2 || name.length > 120) {
      res.status(400).json({ error: 'Please enter your full name (2 to 120 characters).' });
      return;
    }
    if (!EMAIL_REGEX.test(email) || email.length > 254) {
      res.status(400).json({ error: 'Please enter a valid work email address.' });
      return;
    }
    const mobileDigits = mobile.replace(/\D/g, '');
    if (
      !mobile ||
      !/^[+\d\s().-]+$/.test(mobile) ||
      mobileDigits.length < 7 ||
      mobileDigits.length > 15 ||
      mobile.length > 30
    ) {
      res.status(400).json({ error: 'Please enter a valid mobile number (7 to 15 digits).' });
      return;
    }
    if (company.length > 160) {
      res.status(400).json({ error: 'Company name must be 160 characters or fewer.' });
      return;
    }
    if (brief.length < 15 || brief.length > 3000) {
      res.status(400).json({ error: 'Project brief must be between 15 and 3,000 characters.' });
      return;
    }

    const rawWebhookUrl = process.env.MAKE_WEBHOOK_URL;
    if (!rawWebhookUrl || !rawWebhookUrl.trim()) {
      res.status(503).json({
        error: 'Make webhook is not configured yet. Add MAKE_WEBHOOK_URL in AI Studio Secrets, or email webknit.in@gmail.com.',
      });
      return;
    }

    const validWebhookUrl = validateMakeWebhookUrl(rawWebhookUrl);
    if (!validWebhookUrl) {
      res.status(500).json({
        error: 'Configured MAKE_WEBHOOK_URL must be a valid https://*.make.com webhook URL.',
      });
      return;
    }

    try {
      const makeResponse = await fetch(validWebhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          submittedAt: new Date().toISOString(),
          service,
          name,
          email,
          mobile,
          company: company || 'Not provided',
          brief,
          source: 'Web Knit Contact Form',
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!makeResponse.ok) {
        res.status(502).json({
          error: 'Unable to deliver inquiry to Make right now. Please try again or email webknit.in@gmail.com.',
        });
        return;
      }

      res.status(200).json({ ok: true });
    } catch {
      res.status(502).json({
        error: 'Connection to Make timed out. Please try again or email webknit.in@gmail.com.',
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*all', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Web Knit server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
