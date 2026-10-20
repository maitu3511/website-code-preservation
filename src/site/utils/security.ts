/**
 * Enterprise Application Security & Anti-Hacking Utilities
 * Protects against XSS, script injection, bot attacks, and parameter tampering.
 */

// Strip HTML tags and script/protocol injection vectors
export function sanitizeInput(input: string, maxLength: number = 1000): string {
  if (!input || typeof input !== 'string') return '';

  // 1. Enforce length limit to prevent buffer / DOS payload attacks
  let cleaned = input.slice(0, maxLength);

  // 2. Remove script tags and contents
  cleaned = cleaned.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

  // 3. Remove inline event handlers (onerror=, onclick=, onload=, etc.)
  cleaned = cleaned.replace(/\bon\w+\s*=\s*["'][^"']*["']/gi, '');
  cleaned = cleaned.replace(/\bon\w+\s*=\s*[^\s>]+/gi, '');

  // 4. Disarm javascript: or data: URI schemes in user input
  cleaned = cleaned.replace(/javascript\s*:/gi, '');
  cleaned = cleaned.replace(/vbscript\s*:/gi, '');
  cleaned = cleaned.replace(/data\s*:\s*text\/html/gi, '');

  // 5. Escape dangerous angle brackets
  cleaned = cleaned
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return cleaned.trim();
}

// Strictly validate email format
export function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  // RFC 5322 standard compliant regex
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return emailRegex.test(email);
}

// Strictly validate telephone format
export function isValidPhone(phone: string): boolean {
  if (!phone) return true; // Phone might be optional
  // Allow digits, spaces, plus, hyphens, parentheses (min 7 digits, max 20 characters)
  const phoneRegex = /^[\d\s+\-()]{7,20}$/;
  return phoneRegex.test(phone.trim());
}

// Anti-Bot Honeypot validation
export function isHoneypotTriggered(honeypotValue?: string): boolean {
  // If the hidden honeypot field contains any value, it was filled by an automated scraper bot
  return Boolean(honeypotValue && honeypotValue.trim().length > 0);
}

// Client-Side Anti-Spam Rate Limiter (Protects submission endpoints)
const submissionTimestamps: number[] = [];

export function isRateLimited(maxSubmissionsPerMinute: number = 5): boolean {
  const now = Date.now();
  const oneMinuteAgo = now - 60000;

  // Filter timestamps within the last 60 seconds
  const recentSubmissions = submissionTimestamps.filter((t) => t > oneMinuteAgo);
  
  if (recentSubmissions.length >= maxSubmissionsPerMinute) {
    return true; // Rate limited
  }

  submissionTimestamps.push(now);
  return false;
}

// Anti-Brute-Force Protection for Administrative Login
interface LoginAttemptRecord {
  attempts: number;
  lockedUntil?: number;
}

const ADMIN_ATTEMPT_KEY = 'smd_sec_admin_attempts';
const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 10 * 60 * 1000; // 10 minutes lockout

export function checkAdminLockout(): { isLocked: boolean; remainingMinutes?: number } {
  try {
    const raw = localStorage.getItem(ADMIN_ATTEMPT_KEY);
    if (!raw) return { isLocked: false };
    const record: LoginAttemptRecord = JSON.parse(raw);
    if (record.lockedUntil && Date.now() < record.lockedUntil) {
      const remainingMinutes = Math.ceil((record.lockedUntil - Date.now()) / 60000);
      return { isLocked: true, remainingMinutes };
    }
    // Expired lockout
    if (record.lockedUntil && Date.now() >= record.lockedUntil) {
      localStorage.removeItem(ADMIN_ATTEMPT_KEY);
      return { isLocked: false };
    }
    return { isLocked: false };
  } catch {
    return { isLocked: false };
  }
}

export function recordFailedAdminAttempt(): { isNowLocked: boolean; remainingAttempts: number } {
  try {
    const raw = localStorage.getItem(ADMIN_ATTEMPT_KEY);
    const record: LoginAttemptRecord = raw ? JSON.parse(raw) : { attempts: 0 };
    record.attempts = (record.attempts || 0) + 1;

    if (record.attempts >= MAX_ATTEMPTS) {
      record.lockedUntil = Date.now() + LOCKOUT_DURATION_MS;
      localStorage.setItem(ADMIN_ATTEMPT_KEY, JSON.stringify(record));
      return { isNowLocked: true, remainingAttempts: 0 };
    }

    localStorage.setItem(ADMIN_ATTEMPT_KEY, JSON.stringify(record));
    return { isNowLocked: false, remainingAttempts: MAX_ATTEMPTS - record.attempts };
  } catch {
    return { isNowLocked: false, remainingAttempts: 3 };
  }
}

export function clearAdminAttempts(): void {
  try {
    localStorage.removeItem(ADMIN_ATTEMPT_KEY);
  } catch {
    // Ignore storage issues
  }
}
