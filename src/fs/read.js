import path from "node:path";
import { readFile } from "node:fs/promises";

const filePath = path.join(import.meta.dirname, "files", "fileToRead.txt");
const errorMessage = "FS operation failed";

const read = async () => {
  try {
    const data = await readFile(filePath, { encoding: "utf-8" });
    console.log(data);
  } catch {
    throw new Error(errorMessage);
  }
};

await read();
