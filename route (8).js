import { getState, savePayments } from "@/lib/store";
import { isRequestFromAdmin, unauthorized } from "@/lib/requireAdmin";

export async function POST(req) {
  if (!isRequestFromAdmin()) return unauthorized();

  const body = await req.json();
  const { memberId, amount, period } = body;

  if (!memberId || !(Number(amount) > 0) || !period) {
    return Response.json({ error: "Missing payment details" }, { status: 400 });
  }

  const state = await getState();
  const payment = {
    id: crypto.randomUUID(),
    memberId,
    amount: Number(amount),
    date: new Date().toISOString().slice(0, 10),
    period,
  };
  const payments = [...state.payments, payment];
  await savePayments(payments);
  return Response.json(payment);
}

export async function DELETE(req) {
  if (!isRequestFromAdmin()) return unauthorized();

  const { searchParams } = new URL(req.url);
  const memberId = searchParams.get("memberId");
  const period = searchParams.get("period");
  const id = searchParams.get("id");

  const state = await getState();
  let payments;
  if (id) {
    payments = state.payments.filter((p) => p.id !== id);
  } else if (memberId && period) {
    payments = state.payments.filter(
      (p) => !(p.memberId === memberId && p.period === period)
    );
  } else {
    return Response.json({ error: "Missing filters" }, { status: 400 });
  }
  await savePayments(payments);
  return Response.json({ ok: true });
}
