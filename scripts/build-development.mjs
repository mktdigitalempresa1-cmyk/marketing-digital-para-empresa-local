import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { developmentBuildArgs } from "./development-build-args.mjs";

// This is a local build command, never bundled into the Worker application.
const require = createRequire(import.meta.url);
const viteCli = fileURLToPath(new URL("bin/vite.js", `file://${require.resolve("vite/package.json")}`));
const configFile = fileURLToPath(new URL("../vite.config.ts", import.meta.url));
const result = spawnSync(process.execPath, [
  viteCli,
  ...developmentBuildArgs(process.argv.slice(2), configFile),
], { stdio: "inherit" });

if (result.error) console.error(result.error.message);
process.exit(result.status ?? 1);