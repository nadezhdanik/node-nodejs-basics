import { createReadStream, createWriteStream } from "node:fs";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";

const filePath = path.join(import.meta.dirname, "files", "fileToCompress.txt");
const archivePath = path.join(import.meta.dirname, "files", "archive.gz");

const compress = async () => {
  try {
    await pipeline(
      createReadStream(filePath),
      createGzip(),
      createWriteStream(archivePath)
    );
  } catch (err) {
    console.error(err.message);
  }
};

await compress();
