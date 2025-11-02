import path from "node:path";
import { writeFile } from "node:fs/promises";

const filePath = path.join(import.meta.dirname, "files", "fresh.txt");
const text = "I am fresh and young";
const errorMessage = "FS operation failed";

const create = async () => {
  try {
    await writeFile(filePath, text, { flag: "wx" });
  } catch {
    throw new Error(errorMessage);
  }
};

await create();
