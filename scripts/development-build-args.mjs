/** Generated preview configs must not replace the app's TanStack config. */
export function developmentBuildArgs(args, configFile) {
  const forwarded = [];
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--config" || arg === "-c") {
      index += 1;
    } else if (!arg.startsWith("--config=")) {
      forwarded.push(arg);
    }
  }
  return ["build", "--mode", "development", ...forwarded, "--config", configFile];
}