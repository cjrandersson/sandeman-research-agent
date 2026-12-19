import { readFile } from "node:fs/promises";
import { evaluate, render } from "../src/pilot.mjs";

const args = process.argv.slice(2);
const usage = "Användning: node bin/sandeman.mjs <pilot.json>";
if (args.length === 1 && args[0] === "--help") {
  console.log(usage);
} else if (args.length !== 1 || args[0].startsWith("-")) {
  console.error(usage);
  process.exitCode = 2;
} else {
  try {
    process.stdout.write(render(evaluate(JSON.parse(await readFile(args[0], "utf8")))));
  } catch (error) {
    console.error("Sändeman: " + error.message);
    process.exitCode = 1;
  }
}
