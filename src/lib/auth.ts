import { createServerFn } from "@tanstack/react-start";

/**
 * Server function to check if the current request has a valid session cookie
 */
export const checkSessionFn = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const { getCookie } = await import("@tanstack/react-start/server");
    const { COOKIE_NAME, verifySessionToken } = await import("./auth-crypto");
    const cookie = getCookie(COOKIE_NAME);
    const isAuthenticated = verifySessionToken(cookie);
    return { authenticated: isAuthenticated };
  } catch {
    return { authenticated: false };
  }
});

/**
 * Server function to verify password and issue an HTTP-only secure session cookie
 */
export const loginServerFn = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    if (typeof input === "object" && input !== null && "password" in input) {
      return { password: String((input as { password: unknown }).password) };
    }
    throw new Error("Invalid password payload");
  })
  .handler(async ({ data }) => {
    const { getCookie, setCookie, getRequestIP } = await import("@tanstack/react-start/server");
    const {
      COOKIE_NAME,
      SESSION_MAX_AGE_SECONDS,
      checkRateLimit,
      recordAttempt,
      timingSafePasswordCheck,
      createSessionToken,
    } = await import("./auth-crypto");

    let clientIp = "unknown-client";
    try {
      clientIp = getRequestIP() || "unknown-client";
    } catch {
      // Fallback if IP detection not available
    }

    const rateCheck = checkRateLimit(clientIp);
    if (!rateCheck.allowed) {
      return {
        success: false,
        error: `Too many attempts. Please try again in ${rateCheck.waitMinutes || 15} minutes ♡`,
      };
    }

    const serverPassword = process.env["birthday_site_password"];
    if (!serverPassword) {
      console.error(
        "[Auth] Environment variable 'birthday_site_password' is not set on the server."
      );
      return {
        success: false,
        error: "Server configuration error: password variable not found on server.",
      };
    }

    const isValid = timingSafePasswordCheck(data.password, serverPassword);
    recordAttempt(clientIp, isValid);

    if (!isValid) {
      return {
        success: false,
        error: "Oops! That's not the right secret. Try again ♡",
      };
    }

    // Generate secure cryptographically signed session token
    const token = createSessionToken();
    const isProd = process.env["NODE_ENV"] === "production" || Boolean(process.env["VERCEL"]);

    setCookie(COOKIE_NAME, token, {
      httpOnly: true,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MAX_AGE_SECONDS,
    });

    return {
      success: true,
    };
  });

/**
 * Server function to log out and clear the session cookie
 */
export const logoutServerFn = createServerFn({ method: "POST" }).handler(async () => {
  try {
    const { deleteCookie } = await import("@tanstack/react-start/server");
    const { COOKIE_NAME } = await import("./auth-crypto");
    deleteCookie(COOKIE_NAME, {
      path: "/",
    });
    return { success: true };
  } catch {
    return { success: true };
  }
});
