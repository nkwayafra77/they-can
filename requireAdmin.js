import { cookies } from "next/headers";
import { isValidSessionToken } from "./adminAuth";

export function isRequestFromAdmin() {
  const token = cookies().get("admin_session")?.value;
  return isValidSessionToken(token);
}

export function unauthorized() {
  return Response.json({ error: "Admin login required" }, { status: 401 });
}
