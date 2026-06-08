import crypto from "crypto";

// Single shared admin login. The password lives only in an env var (never in
// the DB). A successful login mints a small HMAC-signed token stored in an
// httpOnly cookie. Uses Node's built-in crypto (runs in the Node runtime only).

export const SESSION_COOKIE = "mfk_admin";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days (seconds)

function secret(): string {
  const s = process.env.AUTH_SECRET;
  if (!s) throw new Error("AUTH_SECRET is not set");
  return s;
}

function b64url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function sign(body: string): string {
  return b64url(crypto.createHmac("sha256", secret()).update(body).digest());
}

export function checkPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD ?? "";
  if (!expected || input.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(input), Buffer.from(expected));
}

export async function createSessionToken(): Promise<string> {
  const payload = { role: "admin", exp: Date.now() + MAX_AGE * 1000 };
  const body = b64url(JSON.stringify(payload));
  return `${body}.${sign(body)}`;
}

export async function verifyToken(token: string | undefined): Promise<boolean> {
  if (!token || !token.includes(".")) return false;
  try {
    const [body, sig] = token.split(".");
    const expected = sign(body);
    if (
      sig.length !== expected.length ||
      !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))
    ) {
      return false;
    }
    const payload = JSON.parse(Buffer.from(body, "base64").toString());
    return payload.role === "admin" && typeof payload.exp === "number" && payload.exp > Date.now();
  } catch {
    return false;
  }
}

export { MAX_AGE };
