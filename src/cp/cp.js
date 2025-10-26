import path from "node:path";
import { fork } from "node:child_process";

const scriptPath = path.join(import.meta.dirname, "files", "script.js");

const spawnChildProcess = async (args) => fork(scriptPath, args);

spawnChildProcess(["arg1", "arg2", "arg3"]);
