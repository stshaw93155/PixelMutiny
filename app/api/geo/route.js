import { NextResponse } from 'next/server';
import { JSON_SECURITY_HEADERS } from '../../../lib/security.js';

export async function GET(request) {
  try {
    const headers = request.headers;
    const rawCountry =
      headers.get('cf-ipcountry') ||
      headers.get('x-vercel-ip-country') ||
      headers.get('x-country-code') ||
      headers.get('geoip-country-code') ||
      '';

    const candidate = rawCountry.trim().toUpperCase();
    const normalizedCountry = /^[A-Z]{2}$/.test(candidate) ? candidate : null;

    let currency = 'USD';
    if (normalizedCountry === 'IN') {
      currency = 'INR';
    } else if (normalizedCountry === 'PK') {
      currency = 'PK_USD';
    }

    return NextResponse.json(
      {
        country: normalizedCountry,
        currency: normalizedCountry ? currency : null,
      },
      { headers: JSON_SECURITY_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { country: null, currency: null },
      { headers: JSON_SECURITY_HEADERS }
    );
  }
}
