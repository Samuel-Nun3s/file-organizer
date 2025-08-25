import fse from "fs-extra";
import path from "node:path";
import { ensureDirExists } from "./ensure-dir.js";

export async function moveFile(srcPath, destFolder) {
  const srcAbs = path.resolve(process.cwd(), srcPath);
  const destDirAbs = path.resolve(process.cwd(), destFolder);

  await ensureDirExists(destDirAbs);

  const destFileAbs = path.join(destDirAbs, path.basename(srcAbs));

  if (srcAbs === destFileAbs) {
    console.log("Arquivo ja esta no destino! ", path.relative(process.cwd(), destFileAbs));
    return;
  }

  const finalDest = await uniquePath(destFileAbs);

  await fse.move(srcAbs, finalDest, { overwrite: false });
  console.log("Movido: ", path.relative(process.cwd(), finalDest));
}

async function uniquePath(targetPath) {
  if (!(await fse.pathExists(targetPath))) return targetPath;

  const dir = path.dirname(targetPath);
  const ext = path.extname(targetPath);
  const name = path.basename(targetPath, ext);

  let i = 1;
  let candidate;
  do {
    candidate = path.join(dir, `${name} (${i})${ext}`);
    i++;
  } while (await fse.pathExists(candidate));

  return candidate;
}