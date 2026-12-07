import { spawn } from "node:child_process";

const isWin = process.platform === "win32";

const api = spawn("node", ["server/index.mjs"], {
  stdio: "inherit",
});

const vite = isWin
  ? spawn("cmd.exe", ["/c", "npx", "vite", "--host", "--port", "5173"], {
      stdio: "inherit",
    })
  : spawn("npx", ["vite", "--host", "--port", "5173"], {
      stdio: "inherit",
    });

function shutdown(signal) {
  api.kill(signal);
  vite.kill(signal);
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

api.on("exit", (code) => {
  if (code && code !== 0) {
    vite.kill();
    process.exit(code);
  }
});

vite.on("exit", (code) => {
  api.kill();
  process.exit(code ?? 0);
});
