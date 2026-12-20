import { randomBytes, scryptSync } from "node:crypto";
import fs from "node:fs";
const pw = process.env.INITIAL_PASSWORD;
if (!pw || pw.length < 10)
  throw Error("Set INITIAL_PASSWORD in .env.local (10+ characters)");
fs.mkdirSync(".local", { recursive: true });
for (const user of ["tiendd", "duclv"]) {
  const file = ".local/" + user + ".json";
  if (fs.existsSync(file)) {
    console.log(user, "unchanged");
    continue;
  }
  const salt = randomBytes(16).toString("hex");
  fs.writeFileSync(
    file,
    JSON.stringify({ salt, hash: scryptSync(pw, salt, 64).toString("hex") }),
    { flag: "wx", mode: 0o600 },
  );
  console.log(user, "created locally");
}
