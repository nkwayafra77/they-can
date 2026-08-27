import { getState, saveSettings, DEFAULT_SETTINGS } from "@/lib/store";
import { isRequestFromAdmin, unauthorized } from "@/lib/requireAdmin";

export async function POST(req) {
  if (!isRequestFromAdmin()) return unauthorized();

  const body = await req.json();
  const state = await getState();
  const next = {
    appName: (body.appName ?? state.settings.appName ?? DEFAULT_SETTINGS.appName).toString().trim() || DEFAULT_SETTINGS.appName,
    contributionAmount: Number(body.contributionAmount ?? state.settings.contributionAmount) || 0,
    currency: (body.currency ?? state.settings.currency ?? DEFAULT_SETTINGS.currency).toString().trim() || DEFAULT_SETTINGS.currency,
    cycle: body.cycle === "weekly" ? "weekly" : "monthly",
  };
  await saveSettings(next);
  return Response.json(next);
}
