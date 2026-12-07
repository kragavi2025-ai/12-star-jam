import { NextRequest, NextResponse } from 'next/server';

interface EnquiryPayload {
  parentName?: string;
  studentName?: string;
  mobile?: string;
  email?: string;
  childAge?: string;
  program?: string;
  message?: string;
}

const recentSubmissions = new Map<string, number>();
const DEDUP_WINDOW_MS = 30_000;

function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as EnquiryPayload;

    const parentName = (body.parentName || '').trim();
    const studentName = (body.studentName || '').trim();
    const mobile = normalizeIndianMobile(body.mobile || '');
    const email = (body.email || '').trim();
    const childAge = (body.childAge || '').trim();
    const program = (body.program || 'Play School (Montessori Education)').trim();
    const message = (body.message || '').trim();

    if (!parentName) {
      return NextResponse.json({ error: 'Parent Name is required.' }, { status: 400 });
    }
    if (!studentName) {
      return NextResponse.json({ error: 'Student Name is required.' }, { status: 400 });
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return NextResponse.json(
        { error: 'Please enter a valid 10-digit Indian mobile number.' },
        { status: 400 }
      );
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    // Prevent rapid duplicate submissions within 30 seconds
    const now = Date.now();
    for (const [key, ts] of recentSubmissions.entries()) {
      if (now - ts > DEDUP_WINDOW_MS) {
        recentSubmissions.delete(key);
      }
    }
    const dedupKey = `${studentName.toLowerCase()}|${mobile}|${program.toLowerCase()}`;
    const prevTs = recentSubmissions.get(dedupKey);
    if (prevTs && now - prevTs < DEDUP_WINDOW_MS) {
      return NextResponse.json(
        { error: 'This enquiry was already submitted. Please wait a moment before submitting again.' },
        { status: 409 }
      );
    }

    const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
    if (!scriptUrl) {
      return NextResponse.json(
        {
          error:
            'Google Sheets integration is not configured. Add GOOGLE_APPS_SCRIPT_URL to .env.local (local) and Vercel Environment Variables.',
        },
        { status: 503 }
      );
    }

    const scriptSecret = process.env.GOOGLE_APPS_SCRIPT_SECRET?.trim() || '';

    const gsResponse = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      redirect: 'follow',
      body: JSON.stringify({
        secret: scriptSecret,
        parentName,
        studentName,
        mobile,
        email,
        childAge,
        program,
        message,
        submittedAt: new Date().toISOString(),
      }),
    });

    const rawText = await gsResponse.text();
    let parsed: { ok?: boolean; error?: string } | null = null;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }

    if (!gsResponse.ok || (parsed && parsed.ok === false)) {
      return NextResponse.json(
        { error: parsed?.error || 'Failed to save enquiry to Google Sheets.' },
        { status: 502 }
      );
    }

    recentSubmissions.set(dedupKey, now);
    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const errMsg =
      err instanceof Error ? err.message : 'Unexpected error while submitting enquiry.';
    return NextResponse.json({ error: errMsg }, { status: 500 });
  }
}
