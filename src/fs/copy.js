import path from "node:path";
import { cp } from "node:fs/promises";

const srcFolder = path.join(import.meta.dirname, "files");
const destFolder = path.join(import.meta.dirname, "files_copy");
const errorMessage = "FS operation failed";

const copy = async () => {
  try {
    await cp(srcFolder, destFolder, {
      recursive: true,
      force: false,
      errorOnExist: true,
    });
  } catch {
    throw new Error(errorMessage);
  }
};

await copy();
