import { Redis } from "@upstash/redis";

// Works with Vercel's "Redis" (Upstash) Marketplace integration, which sets
// either KV_REST_API_URL/KV_REST_API_TOKEN or UPSTASH_REDIS_REST_URL/TOKEN
// depending on how it was connected.
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const hasKV = Boolean(url && token);
const kv = hasKV ? new Redis({ url, token }) : null;

export const DEFAULT_SETTINGS = {
  appName: "We Can",
  contributionAmount: 5000,
  currency: "RWF",
  cycle: "monthly", // "monthly" | "weekly"
};

// In-memory fallback so `npm run dev` works before KV is connected.
// This does NOT persist across serverless invocations in production —
// connect Vercel KV for real, shared, persistent storage.
const memory = {
  settings: null,
  members: [],
  payments: [],
};

export async function getState() {
  if (hasKV) {
    const [settings, members, payments] = await Promise.all([
      kv.get("wecan:settings"),
      kv.get("wecan:members"),
      kv.get("wecan:payments"),
    ]);
    return {
      settings: settings || DEFAULT_SETTINGS,
      members: members || [],
      payments: payments || [],
      usingKV: true,
    };
  }
  return {
    settings: memory.settings || DEFAULT_SETTINGS,
    members: memory.members,
    payments: memory.payments,
    usingKV: false,
  };
}

export async function saveSettings(settings) {
  if (hasKV) await kv.set("wecan:settings", settings);
  else memory.settings = settings;
}

export async function saveMembers(members) {
  if (hasKV) await kv.set("wecan:members", members);
  else memory.members = members;
}

export async function savePayments(payments) {
  if (hasKV) await kv.set("wecan:payments", payments);
  else memory.payments = payments;
}
