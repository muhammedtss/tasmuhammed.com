import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

export async function isAdmin() {
  return verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value);
}

/**
 * Every server action is a public POST endpoint, so admin-only actions must check
 * the session themselves; the proxy only guards page navigation.
 */
export async function requireAdmin() {
  if (!(await isAdmin())) throw new Error("Unauthorized");
}
