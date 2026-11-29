import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

// Use in server layouts/pages. Redirects if the role is wrong.
export async function requireRole(role, here) {
  const session = await getSession();
  if (!session) redirect(`/signin?redirect=${encodeURIComponent(here || "/")}`);
  const r = session.user.role || "traveller";
  if (role && r !== role) redirect(r === "admin" ? "/admin" : "/dashboard");
  return session;
}

// only allow local paths after sign in
export function safeRedirect(path) {
  return typeof path === "string" && path.startsWith("/") && !path.startsWith("//") ? path : "/";
}
