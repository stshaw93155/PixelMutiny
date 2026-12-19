import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import {
  JSON_SECURITY_HEADERS,
  createRateLimiter,
  escapeHtml,
  getClientIp,
  isValidEmail,
  pickAllowedFields,
  readSafeJsonBody,
  safeUrl,
  sanitizeHeader,
  sanitizeLog,
} from '../../../lib/security.js';

const isRateLimited = createRateLimiter({
  windowMs: 60 * 60 * 1000,
  maxRequests: 5,
  maxKeys: 1000,
});

const LEADS_FILE = path.join(process.cwd(), 'data', 'leads.json');
const ALLOWED_KEYS = [
  'name',
  'email',
  'phone',
  'companyUrl',
  'brief',
  'services',
  'budget',
  'timeline',
  'currency',
  'estimatedTotal',
  'website_hp',
];

function jsonResponse(payload, status = 200) {
  return NextResponse.json(payload, { status, headers: JSON_SECURITY_HEADERS });
}

async function saveLeadToDatabase(lead) {
  try {
    let existingLeads = [];
    try {
      const data = await fs.readFile(LEADS_FILE, 'utf-8');
      const parsed = JSON.parse(data);
      existingLeads = Array.isArray(parsed) ? parsed : [];
    } catch {
      existingLeads = [];
    }

    existingLeads.unshift(lead);
    await fs.mkdir(path.dirname(LEADS_FILE), { recursive: true });
    await fs.writeFile(LEADS_FILE, JSON.stringify(existingLeads, null, 2), 'utf-8');
  } catch (err) {
    console.error('[DATABASE LEAD SAVE ERROR]:', sanitizeLog(err?.message || err));
  }
}

async function sendResendEmails(lead) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log('[RESEND NOTICE]: RESEND_API_KEY not configured. Lead recorded locally.');
    return { sent: false, reason: 'No API Key' };
  }

  try {
    const safeName = sanitizeHeader(lead.name, 100);
    const safeServicesSummary = sanitizeHeader(lead.services.join(', ') || 'General Inquiry', 120);

    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'PixelMutiny Leads <leads@pixelmutiny.com>',
        to: ['hello@pixelmutiny.com'],
        subject: `New Project Inquiry: ${safeName} (${safeServicesSummary})`,
        html: `
          <h2>New Project Specification Received</h2>
          <p><strong>Name:</strong> ${escapeHtml(lead.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(lead.email)}</p>
          <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(lead.phone || 'N/A')}</p>
          <p><strong>Company / URL:</strong> ${escapeHtml(lead.companyUrl || 'N/A')}</p>
          <p><strong>Services:</strong> ${escapeHtml(lead.services.join(', '))}</p>
          <p><strong>Budget:</strong> ${escapeHtml(lead.budget)}</p>
          <p><strong>Timeline:</strong> ${escapeHtml(lead.timeline)}</p>
          <p><strong>Currency:</strong> ${escapeHtml(lead.currency)}</p>
          <p><strong>Estimated Starting Price:</strong> ${escapeHtml(lead.estimatedTotal)}</p>
          <p><strong>Project Brief:</strong></p>
          <blockquote style="background:#f4f4f4;padding:12px;border-left:4px solid #000;">${escapeHtml(lead.brief) || 'No brief provided.'}</blockquote>
          <hr/>
          <small>Submitted at: ${escapeHtml(lead.createdAt)}</small>
        `,
      }),
    });

    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'PixelMutiny <hello@pixelmutiny.com>',
        to: [lead.email],
        subject: `We received your project brief, ${safeName}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#141619;">
            <h2>We got your project brief.</h2>
            <p>Hi ${escapeHtml(lead.name)},</p>
            <p>Thank you for reaching out to PixelMutiny. We have received your inquiry regarding <strong>${escapeHtml(lead.services.join(', ') || 'your project')}</strong>.</p>
            <p>We reply within 1 business day with next steps.</p>
            <br/>
            <p>Best regards,<br/><strong>PixelMutiny DigiMedia</strong><br/>Delhi NCR, India</p>
          </div>
        `,
      }),
    });

    return { sent: true };
  } catch (error) {
    console.error('[RESEND EMAIL ERROR]:', sanitizeLog(error?.message || error));
    return { sent: false };
  }
}

export async function POST(request) {
  try {
    const ip = getClientIp(request);

    if (isRateLimited(ip)) {
      return jsonResponse(
        {
          error:
            'Too many requests from this address. Please wait an hour or email hello@pixelmutiny.com directly.',
        },
        429
      );
    }

    const parsedBody = await readSafeJsonBody(request, { maxBytes: 32768 });
    if (parsedBody.error) {
      return jsonResponse({ error: parsedBody.error }, parsedBody.status);
    }

    const body = pickAllowedFields(parsedBody.data, ALLOWED_KEYS);
    if (!body) {
      return jsonResponse({ error: 'Invalid request payload.' }, 400);
    }

    // Honeypot check: quietly succeed for bots without storing spam
    if (typeof body.website_hp === 'string' && body.website_hp.trim().length > 0) {
      return jsonResponse({ success: true, message: 'Message received.' });
    }

    const name = (typeof body.name === 'string' ? body.name : '').trim();
    const email = (typeof body.email === 'string' ? body.email : '').trim();
    const phone = (typeof body.phone === 'string' ? body.phone : '').trim();
    const rawCompanyUrl = (typeof body.companyUrl === 'string' ? body.companyUrl : '').trim();
    const brief = (typeof body.brief === 'string' ? body.brief : '').trim();
    const services = Array.isArray(body.services) ? body.services : [];
    const budget = (typeof body.budget === 'string' ? body.budget : 'Not specified').trim().slice(0, 100);
    const timeline = (typeof body.timeline === 'string' ? body.timeline : 'Flexible').trim().slice(0, 100);
    const currency = body.currency === 'USD' ? 'USD' : 'INR';
    const estimatedTotal = (typeof body.estimatedTotal === 'string' ? body.estimatedTotal : 'Custom scope')
      .trim()
      .slice(0, 100);

    if (!name || name.length < 2 || name.length > 100) {
      return jsonResponse({ error: 'Please enter your full name (2 to 100 characters).' }, 400);
    }

    if (!isValidEmail(email)) {
      return jsonResponse({ error: 'Please enter a valid work email address.' }, 400);
    }

    if (phone.length > 50) {
      return jsonResponse({ error: 'Phone number is too long (maximum 50 characters).' }, 400);
    }

    let companyUrl = '';
    if (rawCompanyUrl) {
      const normalizedUrl = safeUrl(rawCompanyUrl);
      if (!normalizedUrl) {
        return jsonResponse({ error: 'Please enter a valid http(s) website URL.' }, 400);
      }
      companyUrl = normalizedUrl;
    }

    if (brief.length > 10000) {
      return jsonResponse({ error: 'Project brief is too long (maximum 10,000 characters).' }, 400);
    }

    const cleanServices = services
      .slice(0, 20)
      .map((s) => (typeof s === 'string' ? sanitizeHeader(s, 100) : ''))
      .filter(Boolean);

    const leadRecord = {
      id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
      createdAt: new Date().toISOString(),
      name: sanitizeHeader(name, 100),
      email,
      phone: sanitizeHeader(phone, 50),
      companyUrl,
      brief,
      services: cleanServices,
      budget: sanitizeHeader(budget, 100),
      timeline: sanitizeHeader(timeline, 100),
      currency,
      estimatedTotal: sanitizeHeader(estimatedTotal, 100),
    };

    await saveLeadToDatabase(leadRecord);
    await sendResendEmails(leadRecord);

    return jsonResponse({
      success: true,
      message: "Got it. We'll reply within 1 business day.",
      lead: {
        id: leadRecord.id,
        name: leadRecord.name,
        services: leadRecord.services,
        timeline: leadRecord.timeline,
        budget: leadRecord.budget,
      },
    });
  } catch (error) {
    console.error('[CONTACT API ROUTE ERROR]:', sanitizeLog(error?.message || error));
    return jsonResponse(
      { error: 'Unable to submit your inquiry right now. Please email hello@pixelmutiny.com directly.' },
      500
    );
  }
}
