import { createReadStream, createWriteStream } from "node:fs";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { createGunzip } from "node:zlib";

const archivePath = path.join(import.meta.dirname, "files", "archive.gz");
const filePath = path.join(import.meta.dirname, "files", "fileToCompress.txt");

const decompress = async () => {
  try {
    await pipeline(
      createReadStream(archivePath),
      createGunzip(),
      createWriteStream(filePath)
    );
  } catch (err) {
    console.error(err.message);
  }
};

await decompress();
