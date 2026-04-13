import crypto from "crypto";

export function generateHash(input) {
  return crypto.createHash("md5").update(JSON.stringify(input)).digest("hex");
}
