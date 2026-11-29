import { auth } from "@/lib/auth";
import { getApiToken } from "@/lib/api";

// The browser calls /api/proxy/... (same site, no CORS).
// Here we read the Better Auth session, get a JWT for it, and call the Express API
// with the JWT in a cookie. Express checks the JWT and the role again.
async function handler(req, { params }) {
  const { path } = await params;
  const url = new URL(req.url);
  const headers = { "x-internal-secret": process.env.INTERNAL_SECRET };

  const session = await auth.api.getSession({ headers: req.headers });
  if (session) {
    const token = await getApiToken(session.user.id);
    if (token) headers.cookie = `wagga_token=${token}`;
  }

  let body;
  if (!["GET", "HEAD"].includes(req.method)) {
    body = await req.text();
    headers["content-type"] = "application/json";
  }

  try {
    const res = await fetch(`${process.env.API_URL}/api/${path.join("/")}${url.search}`, {
      method: req.method,
      headers,
      body: body || undefined,
      cache: "no-store",
    });
    const text = await res.text();
    return new Response(text, { status: res.status, headers: { "content-type": "application/json" } });
  } catch {
    return Response.json({ message: "Cannot reach the server. Please try again." }, { status: 503 });
  }
}

export { handler as GET, handler as POST, handler as PUT, handler as PATCH, handler as DELETE };
