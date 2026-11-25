import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { createSessionToken, verifySessionToken } from "../lib/auth-crypto";

describe("Server-Side Authentication & Session Security", () => {
  const originalEnv = process.env["birthday_site_password"];

  beforeEach(() => {
    process.env["birthday_site_password"] = "test_super_secret_password_123";
  });

  afterEach(() => {
    process.env["birthday_site_password"] = originalEnv;
  });

  it("should create a valid signed session token that verifies successfully", () => {
    const token = createSessionToken();
    expect(typeof token).toBe("string");
    expect(token.includes(".")).toBe(true);

    const isValid = verifySessionToken(token);
    expect(isValid).toBe(true);
  });

  it("should reject invalid, malformed, or empty tokens", () => {
    expect(verifySessionToken(null)).toBe(false);
    expect(verifySessionToken(undefined)).toBe(false);
    expect(verifySessionToken("")).toBe(false);
    expect(verifySessionToken("invalid_random_string")).toBe(false);
    expect(verifySessionToken("not.enough.parts.here")).toBe(false);
  });

  it("should reject tampered tokens with invalid signatures", () => {
    const token = createSessionToken();
    const [data, signature] = token.split(".");

    // Tamper with payload data
    const tamperedData = Buffer.from(
      JSON.stringify({ auth: true, iat: 1000, exp: 9999999999, hacker: true })
    ).toString("base64url");
    const tamperedToken = `${tamperedData}.${signature}`;

    expect(verifySessionToken(tamperedToken)).toBe(false);

    // Tamper with signature
    const badSigToken = `${data}.tampered_signature_bytes`;
    expect(verifySessionToken(badSigToken)).toBe(false);
  });

  it("should reject tokens signed with a different password secret", () => {
    const token = createSessionToken();

    // Change server password secret
    process.env["birthday_site_password"] = "different_password_secret_changed";

    // Token signed with old secret must fail
    expect(verifySessionToken(token)).toBe(false);
  });

  it("should reject expired tokens even if correctly signed", async () => {
    const crypto = await import("node:crypto");
    const expiredPayload = {
      auth: true,
      iat: Math.floor(Date.now() / 1000) - 3600,
      exp: Math.floor(Date.now() / 1000) - 60, // expired 60 seconds ago
    };
    const data = Buffer.from(JSON.stringify(expiredPayload)).toString("base64url");
    const secret = process.env["birthday_site_password"] || "";
    const key = crypto.createHash("sha256").update(secret + "::bdy_token_salt_v1").digest();
    const signature = crypto.createHmac("sha256", key).update(data).digest("base64url");
    const expiredToken = `${data}.${signature}`;

    expect(verifySessionToken(expiredToken)).toBe(false);
  });
});
