import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

interface InquiryPayload {
  name: string;
  phone: string;
  email?: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
}

interface StoredInquiry extends InquiryPayload {
  referenceId: string;
  status: 'request_received';
  submittedAt: string;
}

const VALID_SERVICES = new Set([
  'Maternity Photography',
  'Newborn Photography',
  'Kids Photography',
  'Family Photography',
  'Wedding & Event Photography',
  'Commercial Photography',
  'General Studio Consultation',
]);

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function validateInquiry(body: Record<string, unknown>): {
  valid: boolean;
  errors: Record<string, string>;
  data?: InquiryPayload;
} {
  const errors: Record<string, string> = {};

  const name = sanitizeText(body.name, 100);
  const phone = sanitizeText(body.phone, 30);
  const email = sanitizeText(body.email, 120);
  const service = sanitizeText(body.service, 80);
  const preferredDate = sanitizeText(body.preferredDate, 20);
  const preferredTime = sanitizeText(body.preferredTime, 40);
  const message = sanitizeText(body.message, 1500);

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  if (email.length > 0) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      errors.email = 'Please enter a valid email address or leave this field blank.';
    }
  }

  if (!VALID_SERVICES.has(service)) {
    errors.service = 'Please select a photography service.';
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    errors.preferredDate = 'Please select a preferred date.';
  } else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(`${preferredDate}T00:00:00`);
    if (Number.isNaN(chosen.getTime()) || chosen < today) {
      errors.preferredDate = 'Please choose today or an upcoming date.';
    }
  }

  if (!preferredTime) {
    errors.preferredTime = 'Please select a preferred time window.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      name,
      phone,
      email: email || undefined,
      service,
      preferredDate,
      preferredTime,
      message: message || undefined,
    },
  };
}

async function appendInquiry(record: StoredInquiry): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let existing: StoredInquiry[] = [];
  try {
    const raw = await fs.readFile(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.push(record);
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  const rootEntry = path.resolve(__dirname, 'studiopark.html');
  app.use('/assets', express.static(path.resolve(__dirname, 'assets')));

  app.get(['/', '/studiopark.html'], (_req: Request, res: Response) => {
    if (IS_PRODUCTION) {
      res.sendFile(path.resolve(__dirname, 'dist', 'studiopark.html'));
      return;
    }
    res.sendFile(rootEntry);
  });

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const validation = validateInquiry(body);

    if (!validation.valid || !validation.data) {
      res.status(400).json({
        success: false,
        message: 'Please review the highlighted fields before submitting your request.',
        errors: validation.errors,
      });
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const dateStamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const referenceId = `PPS-${dateStamp}-${randomCode}`;

    const record: StoredInquiry = {
      ...validation.data,
      referenceId,
      status: 'request_received',
      submittedAt: new Date().toISOString(),
    };

    try {
      await appendInquiry(record);

      let webhookForwarded = false;
      const webhookUrl = process.env.INQUIRY_WEBHOOK_URL?.trim();
      if (webhookUrl) {
        try {
          const webhookRes = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(record),
          });
          webhookForwarded = webhookRes.ok;
        } catch {
          webhookForwarded = false;
        }
      }

      res.status(201).json({
        success: true,
        referenceId: record.referenceId,
        status: record.status,
        submittedAt: record.submittedAt,
        webhookForwarded,
        message:
          'Your photoshoot inquiry has been recorded. Our studio team will call or message you to confirm availability.',
      });
    } catch {
      res.status(500).json({
        success: false,
        message:
          'We could not record your inquiry right now. Please call or message +91 75071 93291 directly.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: 'studiopark.html' }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'studiopark.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Photo Park Studio server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
