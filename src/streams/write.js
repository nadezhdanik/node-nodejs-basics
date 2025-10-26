import { createWriteStream } from "node:fs";
import path from "node:path";
import { pipeline } from "node:stream/promises";

const filePath = path.join(import.meta.dirname, "files", "fileToWrite.txt");

const write = async () => {
  try {
    await pipeline(process.stdin, createWriteStream(filePath));
  } catch (err) {
    console.error(err.message);
  }
};

await write();
