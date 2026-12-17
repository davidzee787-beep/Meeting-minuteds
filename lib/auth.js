import { timingSafeEqual } from "node:crypto";

// Returns an error message, or null when the password is right.
export function checkPassword(given) {
  const want = process.env.APP_PASSWORD;
  if (!want) return "The site owner has not set APP_PASSWORD yet.";
  const a = Buffer.from(String(given ?? ""));
  const b = Buffer.from(want);
  if (a.length === b.length && timingSafeEqual(a, b)) return null;
  return "Wrong access password.";
}
