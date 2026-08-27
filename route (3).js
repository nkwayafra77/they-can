import { saveMembers, savePayments } from "@/lib/store";
import { isRequestFromAdmin, unauthorized } from "@/lib/requireAdmin";

export async function POST() {
  if (!isRequestFromAdmin()) return unauthorized();

  await saveMembers([]);
  await savePayments([]);
  return Response.json({ ok: true });
}
