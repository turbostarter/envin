/**
 * Script for updating packages/cli/package.json's scripts with the latest configs in packages/cli/example-configs/
 */

import fs from "node:fs";
import path from "node:path";
import { Glob } from "bun";

const packageRoot = path.resolve(__dirname, "../");
const exampleConfigsDir = path.resolve(__dirname, "../example-configs");

const exampleScripts: [name: string, command: string][] = [];

// For each env.config.ts we record an :empty script using packages/cli/example-configs/.env.empty
// and a script for each .env.* we find in the same directory as the env.config.ts file.
const fileBasedConfigGlob = new Glob("*/env.config.ts");
const envFileGlob = new Glob(".env.*");
for await (const configFilePath of fileBasedConfigGlob.scan({
  cwd: exampleConfigsDir,
  absolute: true,
})) {
  const configName = path.basename(path.dirname(configFilePath));
  exampleScripts.push([
    `dev:preview:${configName}:empty`,
    `tsx src/cli/index.ts dev --config=${path.relative(packageRoot, configFilePath)} --env=./example-configs/.env.empty`,
  ]);

  for await (const envFilePath of envFileGlob.scan({
    cwd: path.dirname(configFilePath),
    absolute: true,
    dot: true,
  })) {
    const envFileName = path.basename(envFilePath).replace(".env.", "");
    exampleScripts.push([
      `dev:preview:${configName}:${envFileName}`,
      `tsx src/cli/index.ts dev --config=${path.relative(packageRoot, configFilePath)} --env=${path.relative(packageRoot, envFilePath)}`,
    ]);
  }
}

// For each env.config.*.ts we record a script that does not have an associated .env file
const standaloneConfigGlob = new Glob("*/env.config.*.ts");
for await (const configFilePath of standaloneConfigGlob.scan({
  cwd: exampleConfigsDir,
  absolute: true,
})) {
  const configName = path.basename(path.dirname(configFilePath));
  const configFileName = path
    .basename(configFilePath)
    .replace("env.config.", "")
    .replace(".ts", "");
  exampleScripts.push([
    `dev:preview:${configName}:${configFileName}`,
    `tsx src/cli/index.ts dev --config=${path.relative(packageRoot, configFilePath)}`,
  ]);
}

// Sort the scripts alphabetically by name to keep the package.json organized
exampleScripts.sort((a, b) => a[0].localeCompare(b[0]));

// Update the scripts in packages/cli/package.json with the new example scripts
// This reads the existing scripts, excludes `dev:preview:*` scripts, and then
// splices the new example scripts into the list after the `dev:preview` script.
const cliPackageJsonPath = path.resolve(__dirname, "../package.json");
const cliPackageJson = JSON.parse(fs.readFileSync(cliPackageJsonPath, "utf-8"));
const allScripts = Object.entries(cliPackageJson.scripts).filter(
  ([name]) => !name.startsWith("dev:preview:"),
);
const devPreviewScriptIndex = allScripts.findIndex(
  ([name]) => name === "dev:preview",
);
if (devPreviewScriptIndex === -1) {
  console.error(
    "Could not find dev:preview script in packages/cli/package.json",
  );
  process.exit(1);
}
allScripts.splice(devPreviewScriptIndex + 1, 0, ...exampleScripts);
cliPackageJson.scripts = Object.fromEntries(allScripts);
fs.writeFileSync(
  cliPackageJsonPath,
  `${JSON.stringify(cliPackageJson, null, 2)}\n`,
);
console.log(
  `Updated ${cliPackageJsonPath} with ${exampleScripts.length} example scripts.`,
);
