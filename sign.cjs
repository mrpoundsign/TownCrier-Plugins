const crypto = require("node:crypto");
const fs = require("node:fs");
const payload = fs.readFileSync("entries.json");
JSON.parse(payload);
const key = crypto.createPrivateKey(process.env.CATALOG_SIGNING_KEY);
const publicKey = crypto.createPublicKey(key).export({format: "jwk"});
if (publicKey.x !== fs.readFileSync("public.key", "utf8").trim()) {
  throw new Error("Signing key differs from pinned public key");
}
const signature = crypto.sign(null, payload, key);
fs.writeFileSync("catalog.json", JSON.stringify({
  payload: payload.toString("base64"),
  signature: signature.toString("base64")
}) + "\n");
