import { test } from "node:test";
import assert from "node:assert/strict";
import { developmentBuildArgs } from "../scripts/development-build-args.mjs";

const config = "/project/vite.config.ts";

test("development builds always select the root TanStack configuration", () => {
  assert.deepEqual(developmentBuildArgs([], config), [
    "build", "--mode", "development", "--config", config,
  ]);
});

test("generated Cloud preview config cannot override the app configuration", () => {
  for (const args of [
    ["--config", ".lovable/preview-supabase.config.ts"],
    ["--config=.lovable/preview-supabase.config.ts"],
    ["-c", ".lovable/preview-supabase.config.ts"],
  ]) {
    assert.deepEqual(developmentBuildArgs([...args, "--logLevel", "info"], config), [
      "build", "--mode", "development", "--logLevel", "info", "--config", config,
    ]);
  }
});