import { createReadStream } from "node:fs";
import path from "node:path";
import { pipeline } from "node:stream/promises";

const filePath = path.join(import.meta.dirname, "files", "fileToRead.txt");

const read = async () => {
  try {
    await pipeline(createReadStream(filePath), process.stdout, { end: false });
    process.stdout.write("\n");
  } catch (err) {
    console.error(err.message);
  }
};

await read();
