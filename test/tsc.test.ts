import { describe, expect, it } from "bun:test";
import path from "node:path";

import { $ } from "bun";

import { exports } from "../package.json" with { type: "json" };

const tsconfigPaths: string[] = [
  ...new Set(
    Object.entries(exports)
      .filter(([exportPath]) => !exportPath.endsWith("package.json"))
      .map(([, configPath]) => configPath),
  ),
];

describe("tsc --showConfig", async () => {
  for await (const tsconfigPath of tsconfigPaths) {
    it(tsconfigPath, async () => {
      const output = await $`tsc --showConfig --project ${tsconfigPath}`.text();
      const rootDir = path.resolve(tsconfigPath, "..");
      expect(output.replaceAll(rootDir, ".")).toMatchSnapshot();
    });
  }
});

describe("tsc", async () => {
  for await (const tsconfigPath of tsconfigPaths) {
    it(tsconfigPath, async () => {
      await $`tsc --project ${tsconfigPath}`;
    });
  }
});
