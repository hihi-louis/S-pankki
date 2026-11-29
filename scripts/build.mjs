// Build step used by Railway (railway.json). Every service builds the main frontend (the backend serves it).
// A service that only serves the second UI (API_PROXY_TARGET set) builds frontend2 as well.
import { spawnSync } from "node:child_process";

const run = (workspace) => {
  const r = spawnSync("npm", ["run", "build", `--workspace=${workspace}`], { stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
};

run("frontend");
if (process.env.API_PROXY_TARGET) run("frontend2");
