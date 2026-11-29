// Server-side helpers (used in server components and the proxy route)
const API = () => process.env.API_URL;

export async function getApiToken(userId) {
  const res = await fetch(`${API()}/api/token`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-internal-secret": process.env.INTERNAL_SECRET },
    body: JSON.stringify({ userId }),
    cache: "no-store",
  });
  if (!res.ok) return null;
  return (await res.json()).token;
}

// Public GET (no sign in needed)
export async function apiGet(path) {
  try {
    const res = await fetch(`${API()}/api${path}`, {
      headers: { "x-internal-secret": process.env.INTERNAL_SECRET },
      cache: "no-store",
    });
    const data = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch {
    return { ok: false, status: 503, data: { message: "The server is waking up. Please try again in a moment." } };
  }
}
