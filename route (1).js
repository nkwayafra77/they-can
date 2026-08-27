import { getState } from "@/lib/store";
import { isRequestFromAdmin, unauthorized } from "@/lib/requireAdmin";

export async function GET() {
  if (!isRequestFromAdmin()) return unauthorized();

  const state = await getState();
  return new Response(JSON.stringify(state, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": "attachment; filename=wecan-data-export.json",
    },
  });
}
