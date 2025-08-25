import path from 'node:path';
import { EXT_TABLE } from './constants.js';

export function classifyByExtension(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const match = EXT_TABLE.find(t => t.exts.includes(ext));
  return match?.type ?? "etc";
}