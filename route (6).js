import { getState, saveMembers, savePayments } from "@/lib/store";
import { FAMILIES } from "@/lib/families";
import { isRequestFromAdmin, unauthorized } from "@/lib/requireAdmin";

export async function POST(req) {
  const body = await req.json();
  const name = (body.name || "").trim();
  const phone = (body.phone || "").trim();
  const familyId = body.familyId || "";

  if (!name) {
    return Response.json({ error: "Enter your name first" }, { status: 400 });
  }
  if (!FAMILIES.some((f) => f.id === familyId)) {
    return Response.json({ error: "Choose a family to join" }, { status: 400 });
  }

  const state = await getState();
  const member = {
    id: crypto.randomUUID(),
    name,
    phone,
    familyId,
    joined: new Date().toISOString().slice(0, 10),
  };
  const members = [...state.members, member];
  await saveMembers(members);
  return Response.json(member);
}

export async function DELETE(req) {
  if (!isRequestFromAdmin()) return unauthorized();

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return Response.json({ error: "Missing id" }, { status: 400 });

  const state = await getState();
  const members = state.members.filter((m) => m.id !== id);
  const payments = state.payments.filter((p) => p.memberId !== id);
  await saveMembers(members);
  await savePayments(payments);
  return Response.json({ ok: true });
}
