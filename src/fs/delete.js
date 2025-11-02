import path from "node:path";
import { unlink } from "node:fs/promises";

const filePath = path.join(import.meta.dirname, "files", "fileToRemove.txt");
const errorMessage = "FS operation failed";

const remove = async () => {
  try {
    await unlink(filePath);
  } catch {
    throw new Error(errorMessage);
  }
};

await remove();
