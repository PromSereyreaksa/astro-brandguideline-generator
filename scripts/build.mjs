import { spawnSync } from "node:child_process";
import path from "node:path";

function parseArgs(argv) {
  const result = {
    template: undefined,
    input: undefined,
    astroArgs: []
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--template") {
      result.template = argv[index + 1] ?? result.template;
      index += 1;
      continue;
    }

    if (arg === "--input") {
      result.input = argv[index + 1] ?? result.input;
      index += 1;
      continue;
    }

    result.astroArgs.push(arg);
  }

  return result;
}

const { template, input, astroArgs } = parseArgs(process.argv.slice(2));

if (!input) {
  console.error("Missing required --input <file> argument.");
  process.exit(1);
}

const astroCli = path.resolve("node_modules/astro/bin/astro.mjs");

const child = spawnSync(process.execPath, [astroCli, "build", ...astroArgs], {
  stdio: "inherit",
  env: {
    ...process.env,
    ...(template ? { BRAND_GUIDE_TEMPLATE: template } : {}),
    BRAND_GUIDE_INPUT: input
  }
});

if (child.error) {
  throw child.error;
}

process.exit(child.status ?? 1);
