import path from "node:path";
import { rename as fsRename } from "node:fs/promises";

const oldPath = path.join(import.meta.dirname, "files", "wrongFilename.txt");
const newPath = path.join(import.meta.dirname, "files", "properFilename.md");
const errorMessage = "FS operation failed";

const rename = async () => {
  try {
    await fsRename(oldPath, newPath);
  } catch {
    throw new Error(errorMessage);
  }
};

await rename();
