import { globby } from "globby";
import path from "node:path";
import { BUCKETS } from "../constants.js";

const toPosix = p => p.split(path.sep).join("/");

export async function scanFiles(folder) {
  const base = folder.replace(/[\\\/]+$/, "");
  const posixBase = toPosix(base);

  const ignore = Object.values(BUCKETS).map(b => `${posixBase}/${b}/**`);

  const pattern = `${posixBase}/*`;
  const files = await globby([pattern], {
    onlyFiles: true,
    gitignore: true,
    ignore
  });

  return files;
}