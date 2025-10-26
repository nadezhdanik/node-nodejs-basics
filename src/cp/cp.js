import path from "node:path";
import { spawn } from "node:child_process";

const scriptPath = path.join(import.meta.dirname, "files", "script.js");

const spawnChildProcess = async (args) => {
  const child = spawn("node", [scriptPath, ...args], {
    stdio: ["pipe", "pipe", "inherit"],
  });

  process.stdin.pipe(child.stdin);
  child.stdout.pipe(process.stdout);

  await new Promise((resolve) => child.on("exit", resolve));
};

spawnChildProcess(["arg1", "arg2", "arg3"]);
