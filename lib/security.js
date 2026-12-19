/**
 * Shared security utilities for API routes, rendering, and headers.
 */

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export const JSON_SECURITY_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
  'X-Content-Type-Options': 'nosniff',
};

/** Escape HTML special chars for safe email/HTML interpolation. */
export function escapeHtml(str) {
  if (!str || typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/** Strip CR/LF and ASCII control characters to prevent HTTP/email header injection. */
export function sanitizeHeader(str, maxLen = 200) {
  if (!str || typeof str !== 'string') return '';
  return str.replace(/[\x00-\x1f\x7f]+/g, ' ').trim().slice(0, maxLen);
}

/** Sanitize strings before writing to server logs (prevents log injection). */
export function sanitizeLog(str, maxLen = 300) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/[\x00-\x1f\x7f]+/g, ' ').trim().slice(0, maxLen);
}

/** Escape/strip CR/LF/control chars and ICS delimiters to prevent calendar injection. */
export function sanitizeIcs(str, maxLen = 500) {
  if (!str || typeof str !== 'string') return '';
  return str
    .replace(/[\r\n]+/g, ' ')
    .replace(/[\x00-\x1f\x7f]/g, '')
    .replace(/([\\;,])/g, '\\$1')
    .trim()
    .slice(0, maxLen);
}

/** Validate email format safely (bounded length, no catastrophic backtracking). */
export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  const trimmed = email.trim();
  if (trimmed.length < 5 || trimmed.length > 100) return false;
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed);
}

/** Allow-list only http:, https:, mailto:, or relative paths starting with '/'. */
export function safeUrl(raw, { allowMailto = false, allowRelative = false } = {}) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 500) return null;

  if (allowRelative && trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const allowed = allowMailto
      ? ['http:', 'https:', 'mailto:']
      : ['http:', 'https:'];
    if (!allowed.includes(parsed.protocol)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Shallow-copy only allow-listed own keys from a plain JSON object,
 * blocking __proto__, constructor, and prototype keys.
 */
export function pickAllowedFields(input, allowedKeys) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return null;
  }
  const clean = Object.create(null);
  for (const key of allowedKeys) {
    if (FORBIDDEN_KEYS.has(key)) continue;
    if (Object.prototype.hasOwnProperty.call(input, key)) {
      clean[key] = input[key];
    }
  }
  return clean;
}

/** Recursively check parsed JSON object depth/forbidden keys to mitigate prototype pollution. */
export function hasForbiddenKeys(value, depth = 0) {
  if (depth > 6 || !value || typeof value !== 'object') return false;
  for (const key of Object.keys(value)) {
    if (FORBIDDEN_KEYS.has(key)) return true;
    if (hasForbiddenKeys(value[key], depth + 1)) return true;
  }
  return false;
}

/**
 * Safe JSON-LD serializer preventing `</script>` breakout XSS.
 */
export function safeJsonLd(data) {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/** Extract a bounded client IP identifier from forwarding headers. */
export function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  const raw = (forwarded ? forwarded.split(',')[0] : realIp) || '127.0.0.1';
  return sanitizeLog(raw.trim(), 64) || '127.0.0.1';
}

/**
 * Simple bounded in-memory sliding-window rate limiter (per-process).
 * Note: For multi-instance production scaling, back this with Redis/Upstash.
 */
export function createRateLimiter({ windowMs = 60 * 60 * 1000, maxRequests = 5, maxKeys = 1000 } = {}) {
  const store = new Map();

  return function isRateLimited(key) {
    const now = Date.now();

    if (store.size > maxKeys) {
      for (const [k, times] of store.entries()) {
        if (!times.some((t) => now - t < windowMs)) {
          store.delete(k);
        }
      }
      // Hard cap safeguard against memory exhaustion
      if (store.size > maxKeys) {
        const oldestKey = store.keys().next().value;
        if (oldestKey !== undefined) store.delete(oldestKey);
      }
    }

    const timestamps = store.get(key) || [];
    const valid = timestamps.filter((t) => now - t < windowMs);
    if (valid.length >= maxRequests) {
      store.set(key, valid);
      return true;
    }

    valid.push(now);
    store.set(key, valid);
    return false;
  };
}

/**
 * Parse a JSON POST body safely with content-type and byte-size enforcement.
 */
export async function readSafeJsonBody(request, { maxBytes = 32768 } = {}) {
  const contentType = (request.headers.get('content-type') || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    return { error: 'Unsupported Media Type. Expected application/json.', status: 415 };
  }

  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const declared = Number(contentLengthHeader);
    if (Number.isFinite(declared) && declared > maxBytes) {
      return { error: 'Request payload too large.', status: 413 };
    }
  }

  let rawText;
  try {
    rawText = await request.text();
  } catch {
    return { error: 'Unable to read request body.', status: 400 };
  }

  if (Buffer.byteLength(rawText, 'utf8') > maxBytes) {
    return { error: 'Request payload too large.', status: 413 };
  }

  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { error: 'Invalid JSON payload.', status: 400 };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { error: 'Invalid JSON object.', status: 400 };
  }

  if (hasForbiddenKeys(parsed)) {
    return { error: 'Forbidden keys in request payload.', status: 400 };
  }

  return { data: parsed };
}
