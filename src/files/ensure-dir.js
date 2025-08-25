import fse from "fs-extra";

export async function ensureDirExists(dirpath) {
  const exists = await fse.pathExists(dirpath);
  if (exists) {
    const stats = await fse.stat(dirpath);
    if (!stats.isDirectory()) {
      throw new Error(`O caminho ja existe mas nao e um diretorio: ${dirpath}`);
    }
    return;
  }

  await fse.mkdir(dirpath, {recursive: true});
}