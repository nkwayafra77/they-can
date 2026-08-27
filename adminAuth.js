import crypto from "crypto";

function computeSessionToken(secret) {
  return crypto.createHmac("sha256", secret).update("wecan-admin-session").digest("hex");
}

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function passwordMatches(password) {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret || !password) return false;
  const a = Buffer.from(password);
  const b = Buffer.from(secret);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function sessionTokenForCurrentPassword() {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) return null;
  return computeSessionToken(secret);
}

export function isValidSessionToken(token) {
  const expected = sessionTokenForCurrentPassword();
  if (!expected || !token) return false;
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
