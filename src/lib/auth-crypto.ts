import crypto from "node:crypto";

export const COOKIE_NAME = "bdy_auth";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days
export const RATE_LIMIT_MAX_ATTEMPTS = 5;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
export const RATE_LIMIT_LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

interface RateLimitRecord {
  attempts: number;
  firstAttempt: number;
  blockedUntil?: number;
}

const rateLimitStore = new Map<string, RateLimitRecord>();

export function getSigningKey(): Buffer {
  const secret = process.env["birthday_site_password"] || "bdy_dev_secret_fallback_key";
  return crypto.createHash("sha256").update(secret + "::bdy_token_salt_v1").digest();
}

/**
 * Creates a cryptographically signed HMAC-SHA256 session token with expiration
 */
export function createSessionToken(): string {
  const payload = {
    auth: true,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS,
  };
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto.createHmac("sha256", getSigningKey()).update(data).digest("base64url");
  return `${data}.${signature}`;
}

/**
 * Validates the HMAC-SHA256 signature and expiration timestamp in constant time
 */
export function verifySessionToken(token?: string | null): boolean {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [data, signature] = parts;
  if (!data || !signature) return false;

  const expectedSignature = crypto.createHmac("sha256", getSigningKey()).update(data).digest("base64url");
  const sigBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expectedSignature);

  if (sigBuffer.length !== expectedBuffer.length) return false;
  if (!crypto.timingSafeEqual(sigBuffer, expectedBuffer)) return false;

  try {
    const payload = JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as {
      auth?: boolean;
      exp?: number;
    };
    if (!payload.auth || typeof payload.exp !== "number") return false;
    if (payload.exp < Math.floor(Date.now() / 1000)) return false;
    return true;
  } catch {
    return false;
  }
}

export function timingSafePasswordCheck(candidate: string, target: string): boolean {
  const candBuf = Buffer.from(candidate, "utf8");
  const targetBuf = Buffer.from(target, "utf8");
  if (candBuf.length !== targetBuf.length) {
    crypto.timingSafeEqual(candBuf, candBuf);
    return false;
  }
  return crypto.timingSafeEqual(candBuf, targetBuf);
}

export function checkRateLimit(key: string): { allowed: boolean; waitMinutes?: number } {
  const now = Date.now();
  const record = rateLimitStore.get(key);

  if (record?.blockedUntil && record.blockedUntil > now) {
    const remainingMinutes = Math.ceil((record.blockedUntil - now) / 60000);
    return { allowed: false, waitMinutes: remainingMinutes };
  }

  return { allowed: true };
}

export function recordAttempt(key: string, success: boolean): void {
  const now = Date.now();
  const record = rateLimitStore.get(key) || { attempts: 0, firstAttempt: now };

  if (now - record.firstAttempt > RATE_LIMIT_WINDOW_MS) {
    record.attempts = 0;
    record.firstAttempt = now;
    delete record.blockedUntil;
  }

  if (success) {
    rateLimitStore.delete(key);
    return;
  }

  record.attempts += 1;
  if (record.attempts >= RATE_LIMIT_MAX_ATTEMPTS) {
    record.blockedUntil = now + RATE_LIMIT_LOCKOUT_MS;
  }
  rateLimitStore.set(key, record);
}
