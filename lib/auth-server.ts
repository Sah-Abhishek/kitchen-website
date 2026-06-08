import { cookies } from "next/headers";
import { SESSION_COOKIE, verifyToken } from "./auth";

/** Server-side auth check for Server Actions / pages (not middleware). */
export async function isAuthed(): Promise<boolean> {
  const token = cookies().get(SESSION_COOKIE)?.value;
  return verifyToken(token);
}
