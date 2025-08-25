import path from "node:path";
import { scanFiles } from "./files/scan.js";
import { moveFile } from "./files/move.js";
import { classifyByExtension } from "./classify.js";
import { BUCKETS } from "./constants.js";

async function main() {
  const folder = process.argv[2];

  if (!folder) {
    console.error("Uso: npm start -- <pasta>");
    process.exit(1);
  }

  const base = folder.replace(/[\\\/]+$/, "");
  const files = await scanFiles(base);

  if (files.length === 0) {
    console.log("Pasta vazia ou sem arquivos elegiveis");
  }

  for (const file of files) {
    const type = classifyByExtension(file);
    const bucket = type in BUCKETS ? type : BUCKETS.etc;
    const dest = path.join(base, bucket);
    await moveFile(file, dest);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});