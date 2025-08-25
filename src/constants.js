export const BUCKETS = {
  image: "image",
  docs: "docs",
  audio: "audio",
  video: "video",
  etc: "etc"
};

export const EXT_TABLE = [
  {
    type: BUCKETS.image,
    exts: [".png", ".jpg", ".jpeg", ".gif", ".bmp", ".webp", ".tiff", ".svg"]
  },
  {
    type: BUCKETS.docs,
    exts: [
      ".pdf", ".doc", ".docx", ".odt",
      ".xls", ".xlsx", ".ods",
      ".ppt", ".pptx", ".odp",
      ".txt", ".rtf", ".md"
    ]
  },
  { type: BUCKETS.audio, exts: [".mp3", ".wav", ".aac", ".flac", ".ogg", ".wma", ".m4a"] },
  { type: BUCKETS.video, exts: [".mp4", ".avi", ".mov", ".wmv", ".flv", ".mkv", ".webm"] }
];