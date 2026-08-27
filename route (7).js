import { getState } from "@/lib/store";

export async function GET() {
  const state = await getState();
  return Response.json(state);
}
