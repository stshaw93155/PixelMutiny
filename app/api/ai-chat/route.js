import fs from 'fs/promises';
import path from 'path';
import { executeAiConversation } from '../../../lib/ai/neuralBrain.js';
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
  sanitizeIcs,
  sanitizeLog,
} from '../../../lib/security.js';

const isChatRateLimited = createRateLimiter({
  windowMs: 60 * 60 * 1000,
  maxRequests: 30,
  maxKeys: 1000,
});

const isWriteRateLimited = createRateLimiter({
  windowMs: 60 * 60 * 1000,
  maxRequests: 8,
  maxKeys: 1000,
});

const MEETINGS_FILE = path.join(process.cwd(), 'data', 'meetings.json');
const LEADS_FILE = path.join(process.cwd(), 'data', 'leads.json');

const ALLOWED_TOP_KEYS = [
  'action',
  'message',
  'userProfile',
  'history',
  'currency',
  'name',
  'email',
  'phone',
  'companyUrl',
  'date',
  'timeSlot',
  'timezone',
  'topic',
  'notes',
  'brief',
  'services',
  'budget',
  'timeline',
  'estimatedTotal',
];

const ALLOWED_PROFILE_KEYS = ['name', 'email', 'phone', 'projectType', 'company'];

function jsonResponse(payload, status = 200) {
  return Response.json(payload, { status, headers: JSON_SECURITY_HEADERS });
}

async function appendJsonArray(filePath, record) {
  try {
    let existing = [];
    try {
      const data = await fs.readFile(filePath, 'utf-8');
      const parsed = JSON.parse(data);
      existing = Array.isArray(parsed) ? parsed : [];
    } catch {
      existing = [];
    }
    existing.unshift(record);
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('[AI DATA SAVE ERROR]:', sanitizeLog(err?.message || err));
    return false;
  }
}

function generateGoogleCalendarUrl({ title, description, date, timeSlot }) {
  try {
    const safeDate = /^\d{4}-\d{2}-\d{2}$/.test(date)
      ? date
      : new Date().toISOString().split('T')[0];
    const [year, month, day] = safeDate.split('-');
    let hour = 11;
    let minute = 0;
    if (typeof timeSlot === 'string') {
      const match = timeSlot.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i);
      if (match) {
        hour = Math.min(12, Math.max(1, parseInt(match[1], 10)));
        minute = match[2] ? Math.min(59, parseInt(match[2], 10)) : 0;
        const meridian = match[3].toUpperCase();
        if (meridian === 'PM' && hour < 12) hour += 12;
        if (meridian === 'AM' && hour === 12) hour = 0;
      }
    }
    const pad = (n) => String(n).padStart(2, '0');
    const startStr = `${year}${pad(month)}${pad(day)}T${pad(hour)}${pad(minute)}00`;
    let endHour = hour;
    let endMinute = minute + 30;
    if (endMinute >= 60) {
      endMinute -= 60;
      endHour = (endHour + 1) % 24;
    }
    const endStr = `${year}${pad(month)}${pad(day)}T${pad(endHour)}${pad(endMinute)}00`;

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: sanitizeHeader(title, 120) || 'PixelMutiny Discovery Call',
      details: sanitizeHeader(description, 500) || 'Discovery call with PixelMutiny DigiMedia.',
      location: 'Google Meet',
      dates: `${startStr}/${endStr}`,
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  } catch {
    return 'https://calendar.google.com/calendar/render';
  }
}

function generateIcsDataUri({ title, description, date, timeSlot, name, email }) {
  try {
    const safeDate = /^\d{4}-\d{2}-\d{2}$/.test(date)
      ? date
      : new Date().toISOString().split('T')[0];
    const [year, month, day] = safeDate.split('-');
    let hour = 11;
    let minute = 0;
    if (typeof timeSlot === 'string') {
      const match = timeSlot.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i);
      if (match) {
        hour = Math.min(12, Math.max(1, parseInt(match[1], 10)));
        minute = match[2] ? Math.min(59, parseInt(match[2], 10)) : 0;
        const meridian = match[3].toUpperCase();
        if (meridian === 'PM' && hour < 12) hour += 12;
        if (meridian === 'AM' && hour === 12) hour = 0;
      }
    }
    const pad = (n) => String(n).padStart(2, '0');
    const dtStart = `${year}${pad(month)}${pad(day)}T${pad(hour)}${pad(minute)}00`;
    let endHour = hour;
    let endMinute = minute + 30;
    if (endMinute >= 60) {
      endMinute -= 60;
      endHour = (endHour + 1) % 24;
    }
    const dtEnd = `${year}${pad(month)}${pad(day)}T${pad(endHour)}${pad(endMinute)}00`;

    const safeAttendeeName = sanitizeIcs(name, 80);
    const safeAttendeeEmail = isValidEmail(email) ? sanitizeIcs(email, 100) : '';

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//PixelMutiny DigiMedia//Meeting Scheduler//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:REQUEST',
      'BEGIN:VEVENT',
      `UID:pm-meet-${Date.now()}@pixelmutiny.com`,
      `DTSTAMP:${dtStart}Z`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${sanitizeIcs(title, 120) || 'PixelMutiny Discovery Call'}`,
      `DESCRIPTION:${sanitizeIcs(description, 400) || 'Discovery Call with PixelMutiny DigiMedia'}`,
      'LOCATION:Google Meet / Remote',
      'STATUS:CONFIRMED',
      'ORGANIZER;CN=Sumit (PixelMutiny):mailto:hello@pixelmutiny.com',
      safeAttendeeName && safeAttendeeEmail
        ? `ATTENDEE;CN=${safeAttendeeName};ROLE=REQ-PARTICIPANT:mailto:${safeAttendeeEmail}`
        : '',
      'END:VEVENT',
      'END:VCALENDAR',
    ]
      .filter(Boolean)
      .join('\r\n');

    return `data:text/calendar;charset=utf-8,${encodeURIComponent(icsContent)}`;
  } catch {
    return null;
  }
}

export async function POST(request) {
  try {
    const ip = getClientIp(request);

    const parsedBody = await readSafeJsonBody(request, { maxBytes: 49152 });
    if (parsedBody.error) {
      return jsonResponse({ error: parsedBody.error }, parsedBody.status);
    }

    const body = pickAllowedFields(parsedBody.data, ALLOWED_TOP_KEYS);
    if (!body) {
      return jsonResponse({ error: 'Invalid request payload.' }, 400);
    }

    const action = typeof body.action === 'string' ? body.action : 'chat';
    if (!['chat', 'book_meeting', 'send_lead'].includes(action)) {
      return jsonResponse({ error: 'Unsupported action.' }, 400);
    }

    // 1. BOOK MEETING
    if (action === 'book_meeting') {
      if (isWriteRateLimited(ip)) {
        return jsonResponse({ error: 'Too many booking requests. Please try again later.' }, 429);
      }

      const name = sanitizeHeader(typeof body.name === 'string' ? body.name : '', 100);
      const email = (typeof body.email === 'string' ? body.email : '').trim();
      const phone = sanitizeHeader(typeof body.phone === 'string' ? body.phone : '', 50);
      const date = (typeof body.date === 'string' ? body.date : '').trim();
      const timeSlot = sanitizeHeader(typeof body.timeSlot === 'string' ? body.timeSlot : '3:00 PM IST', 40);
      const timezone = sanitizeHeader(typeof body.timezone === 'string' ? body.timezone : 'IST', 40);
      const topic = sanitizeHeader(
        typeof body.topic === 'string' ? body.topic : 'Website & Brand Sprint Discovery',
        140
      );
      const notes = (typeof body.notes === 'string' ? body.notes : '').trim().slice(0, 2000);

      if (!name || name.length < 2) {
        return jsonResponse({ error: 'Please enter your name.' }, 400);
      }
      if (!isValidEmail(email)) {
        return jsonResponse({ error: 'Please enter a valid work email address.' }, 400);
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return jsonResponse({ error: 'Please select a valid meeting date (YYYY-MM-DD).' }, 400);
      }

      const meetingRecord = {
        id: `meet_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
        createdAt: new Date().toISOString(),
        name,
        email,
        phone,
        date,
        timeSlot,
        timezone,
        topic,
        notes,
        status: 'confirmed',
        host: 'Sumit (Founder)',
      };

      await appendJsonArray(MEETINGS_FILE, meetingRecord);

      const summaryTitle = `PixelMutiny Discovery Call: ${name}`;
      const summaryDesc = `Discovery Call — Topic: ${topic} | Notes: ${notes || 'None'}`;

      const googleCalUrl = generateGoogleCalendarUrl({
        title: summaryTitle,
        description: summaryDesc,
        date,
        timeSlot,
      });

      const icsDataUri = generateIcsDataUri({
        title: summaryTitle,
        description: summaryDesc,
        date,
        timeSlot,
        name,
        email,
      });

      const whatsappMsg = encodeURIComponent(
        `Hi Sumit, I scheduled a discovery call for ${date} at ${timeSlot} regarding ${topic}.`
      );
      const whatsappUrl = `https://wa.me/919315580036?text=${whatsappMsg}`;

      return jsonResponse({
        success: true,
        message: `Meeting confirmed for ${date} at ${timeSlot}.`,
        meeting: {
          id: meetingRecord.id,
          date: meetingRecord.date,
          timeSlot: meetingRecord.timeSlot,
          topic: meetingRecord.topic,
          status: meetingRecord.status,
        },
        googleCalUrl,
        icsDataUri,
        whatsappUrl,
      });
    }

    // 2. SEND LEAD
    if (action === 'send_lead') {
      if (isWriteRateLimited(ip)) {
        return jsonResponse({ error: 'Too many submissions. Please try again later.' }, 429);
      }

      const name = sanitizeHeader(typeof body.name === 'string' ? body.name : '', 100);
      const email = (typeof body.email === 'string' ? body.email : '').trim();
      const phone = sanitizeHeader(typeof body.phone === 'string' ? body.phone : '', 50);
      const rawCompanyUrl = (typeof body.companyUrl === 'string' ? body.companyUrl : '').trim();
      const brief = (typeof body.brief === 'string' ? body.brief : '').trim().slice(0, 5000);
      const services = Array.isArray(body.services)
        ? body.services
            .slice(0, 20)
            .map((s) => (typeof s === 'string' ? sanitizeHeader(s, 100) : ''))
            .filter(Boolean)
        : [];
      const budget = sanitizeHeader(typeof body.budget === 'string' ? body.budget : 'Custom scope', 100);
      const timeline = sanitizeHeader(typeof body.timeline === 'string' ? body.timeline : '2 to 4 weeks', 100);
      const currency = body.currency === 'USD' ? 'USD' : 'INR';
      const estimatedTotal = sanitizeHeader(
        typeof body.estimatedTotal === 'string' ? body.estimatedTotal : 'Custom scope',
        100
      );

      if (!name || name.length < 2) {
        return jsonResponse({ error: 'Please enter your full name.' }, 400);
      }
      if (!isValidEmail(email)) {
        return jsonResponse({ error: 'Please enter a valid email address.' }, 400);
      }

      let companyUrl = '';
      if (rawCompanyUrl) {
        const normalizedUrl = safeUrl(rawCompanyUrl);
        if (!normalizedUrl) {
          return jsonResponse({ error: 'Please enter a valid http(s) website URL.' }, 400);
        }
        companyUrl = normalizedUrl;
      }

      const leadRecord = {
        id: `lead_ai_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
        createdAt: new Date().toISOString(),
        source: 'AI Assistant',
        name,
        email,
        phone,
        companyUrl,
        brief: brief || 'Project brief initiated via AI Assistant.',
        services,
        budget,
        timeline,
        currency,
        estimatedTotal,
      };

      await appendJsonArray(LEADS_FILE, leadRecord);

      const apiKey = process.env.RESEND_API_KEY;
      if (apiKey) {
        try {
          const safeName = sanitizeHeader(name, 100);
          const safeServices = sanitizeHeader(services.join(', ') || 'Custom Project', 120);
          await fetch('https://api.resend.com/emails', {
            method: 'POST',
            signal: AbortSignal.timeout(8000),
            headers: {
              Authorization: `Bearer ${apiKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              from: 'PixelMutiny AI <leads@pixelmutiny.com>',
              to: ['hello@pixelmutiny.com'],
              subject: `[AI Lead] ${safeName} - ${safeServices}`,
              html: `
                <h2>New Project Brief via Assistant</h2>
                <p><strong>Name:</strong> ${escapeHtml(name)}</p>
                <p><strong>Email:</strong> ${escapeHtml(email)}</p>
                <p><strong>Phone:</strong> ${escapeHtml(phone || 'N/A')}</p>
                <p><strong>Services:</strong> ${escapeHtml(services.join(', '))}</p>
                <p><strong>Estimated Total:</strong> ${escapeHtml(estimatedTotal)} (${escapeHtml(currency)})</p>
                <p><strong>Budget:</strong> ${escapeHtml(budget)}</p>
                <p><strong>Timeline:</strong> ${escapeHtml(timeline)}</p>
                <p><strong>Brief:</strong> ${escapeHtml(brief)}</p>
              `,
            }),
          });
        } catch (mailErr) {
          console.error('[AI RESEND NOTIFICATION ERROR]:', sanitizeLog(mailErr?.message || mailErr));
        }
      }

      return jsonResponse({
        success: true,
        message: 'Your project brief has been received. We will reply within 1 business day.',
        lead: {
          id: leadRecord.id,
          name: leadRecord.name,
          services: leadRecord.services,
          timeline: leadRecord.timeline,
        },
      });
    }

    // 3. CHAT CONVERSATION
    if (isChatRateLimited(ip)) {
      return jsonResponse({ error: 'Too many chat requests. Please wait before trying again.' }, 429);
    }

    const message = (typeof body.message === 'string' ? body.message : '').slice(0, 2000);
    const currency = body.currency === 'USD' ? 'USD' : 'INR';
    const rawProfile = pickAllowedFields(body.userProfile, ALLOWED_PROFILE_KEYS);
    const userProfile = rawProfile ? { ...rawProfile } : {};
    const history = Array.isArray(body.history)
      ? body.history.slice(-20).map((item) => ({
          role: item?.role === 'assistant' ? 'assistant' : 'user',
          content: typeof item?.content === 'string' ? item.content.slice(0, 1000) : '',
        }))
      : [];

    const aiResponse = await executeAiConversation({
      message,
      userProfile,
      history,
      currency,
    });

    return jsonResponse({
      success: true,
      ...aiResponse,
    });
  } catch (error) {
    console.error('[AI CHAT API ERROR]:', sanitizeLog(error?.message || error));
    return jsonResponse(
      { error: 'An unexpected error occurred. Please try again or email hello@pixelmutiny.com.' },
      500
    );
  }
}
