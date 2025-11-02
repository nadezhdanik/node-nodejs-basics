import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import path from "node:path";

const filePath = path.join(
  import.meta.dirname,
  "files",
  "fileToCalculateHashFor.txt"
);

const calculateHash = async () => {
  try {
    const hash = createHash("sha256").setEncoding("hex");
    await pipeline(createReadStream(filePath), hash);
    console.log(hash.read());
  } catch (err) {
    console.error(err.message);
  }
};

await calculateHash();
