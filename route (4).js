import { cookies } from "next/headers";
import { isAdminConfigured, isValidSessionToken } from "@/lib/adminAuth";

export async function GET() {
  const token = cookies().get("admin_session")?.value;
  return Response.json({
    isAdmin: isValidSessionToken(token),
    configured: isAdminConfigured(),
  });
}
