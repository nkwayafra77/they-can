import { cookies } from "next/headers";
import { isAdminConfigured, passwordMatches, sessionTokenForCurrentPassword } from "@/lib/adminAuth";

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const password = body.password || "";

  if (!isAdminConfigured()) {
    return Response.json(
      {
        error:
          "No admin password is set up yet. Add an ADMIN_PASSWORD environment variable in your Vercel project settings, then redeploy.",
      },
      { status: 500 }
    );
  }

  if (!passwordMatches(password)) {
    return Response.json({ error: "Incorrect password" }, { status: 401 });
  }

  cookies().set("admin_session", sessionTokenForCurrentPassword(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return Response.json({ ok: true });
}
