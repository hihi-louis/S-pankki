// Start step used by Railway (railway.json). The same repo feeds two kinds of service:
//  - the backend (has DATABASE_URL): serves the API and the main UI
//  - the second UI (API_PROXY_TARGET set, no DATABASE_URL): serves frontend2 and forwards /api to that address
// With neither variable it starts the backend, as before.
import { spawn } from "node:child_process";

const secondUi = Boolean(process.env.API_PROXY_TARGET) && !process.env.DATABASE_URL;
const args = secondUi
  ? ["run", "preview", "--workspace=frontend2", "--", "--port", process.env.PORT ?? "4173", "--host"]
  : ["run", "start", "--workspace=backend"];
console.log(secondUi ? `[start] second UI (frontend2), /api goes to ${process.env.API_PROXY_TARGET}` : "[start] backend");

const child = spawn("npm", args, { stdio: "inherit" });
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => child.kill(sig));
child.on("exit", (code) => process.exit(code ?? 0));
