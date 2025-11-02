import { pipeline } from "node:stream/promises";
import { Transform } from "node:stream";

const transformReverse = new Transform({
  transform(chunk, _, callback) {
    const reversed = chunk.toString().split("").reverse().join("");
    callback(null, reversed);
  },
});

const transform = async () => {
  try {
    await pipeline(process.stdin, transformReverse, process.stdout);
  } catch (err) {
    console.error(err.message);
  }
};

await transform();
