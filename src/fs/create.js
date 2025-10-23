import path from "node:path";
import { writeFile, access } from "node:fs/promises";

const filePath = path.join(process.cwd(), "src", "fs", "files", "fresh.txt");

const create = async () => {
  try {
    await access(filePath);
    throw new Error();
  } catch (err) {
    if (err.code === "ENOENT") {
      try {
        await writeFile(filePath, "I am fresh and young");
      } catch (err) {
        throw new Error(err.message);
      }
    } else {
      throw new Error("FS operation failed");
    }
  }
};

await create();
