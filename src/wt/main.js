import path from "node:path";
import { cpus } from "node:os";
import { Worker } from "worker_threads";

const workerPath = path.join(import.meta.dirname, "worker.js");
const startNumber = 10;

const runWorker = (n) => {
  return new Promise((resolve) => {
    const worker = new Worker(workerPath, { workerData: n });

    worker.on("message", (result) => resolve(result));
    worker.on("error", () => resolve({ status: "error", data: null }));
  });
};

const performCalculations = async () => {
  const coresNumber = cpus().length;
  const workerPromises = Array.from({ length: coresNumber }, (_, i) =>
    runWorker(startNumber + i)
  );

  const results = await Promise.all(workerPromises);
  console.log(results);
};

await performCalculations();
