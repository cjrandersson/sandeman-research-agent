import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { evaluate, render } from "../src/pilot.mjs";

const example = fileURLToPath(new URL("../examples/pilot.synthetic.json", import.meta.url));
const cli = fileURLToPath(new URL("../bin/sandeman.mjs", import.meta.url));
const fixture = () => JSON.parse(readFileSync(example, "utf8"));

test("sample routes cover weak support, independent support and counterevidence", () => {
  const hypotheses = evaluate(fixture()).hypotheses;
  assert.deepEqual(hypotheses.map(h => h.action), ["FIND_EVIDENCE", "INTERVIEW", "TEST_COUNTEREVIDENCE"]);
  assert.deepEqual(hypotheses.map(h => h.supportingRoots), [1, 2, 1]);
});
test("unknown roots, context and case variants do not inflate support", () => {
  const input = fixture();
  const h = input.hypotheses[0];
  h.evidence[1].root = h.evidence[0].root.toUpperCase();
  h.evidence[2].role = "supports";
  h.evidence.push({ ...h.evidence[0], role: "context", root: "different", url: "https://example.net/context" });
  assert.equal(evaluate(input).hypotheses[0].supportingRoots, 1);
});
test("tracking parameters and fragments cannot make duplicate links independent", () => {
  const input = fixture();
  const h = input.hypotheses[0];
  h.evidence[1].url = "https://example.com/manual?utm_source=another#section";
  h.evidence[1].root = "fake-second-root";
  assert.throws(() => evaluate(input), /samma källänk/);
});
test("document query selectors remain distinct; exact source locator stays visible", () => {
  const input = fixture();
  const h = input.hypotheses[0];
  h.evidence[0].url = "https://example.com/manual?id=1#errors";
  h.evidence[1].url = "https://example.com/manual?id=2";
  h.evidence[1].root = "another";
  const report = evaluate(input);
  assert.equal(report.hypotheses[0].supportingRoots, 2);
  assert.match(render(report), /id=1#errors/);
});
test("counterevidence is prioritized even when there are two supporting roots", () => {
  const input = fixture();
  input.hypotheses[1].evidence.push(input.hypotheses[2].evidence[1]);
  assert.equal(evaluate(input).hypotheses[1].action, "TEST_COUNTEREVIDENCE");
});
test("a known root needs a stated basis and each observation a locator", () => {
  let input = fixture();
  delete input.hypotheses[0].evidence[0].rootBasis;
  assert.throws(() => evaluate(input), /rootBasis/);
  input = fixture();
  delete input.hypotheses[0].evidence[0].locator;
  assert.throws(() => evaluate(input), /locator/);
});
test("rejects duplicate IDs, more than three entries, and unsupported schema version", () => {
  let input = fixture();
  input.hypotheses[1].id = input.hypotheses[0].id;
  assert.throws(() => evaluate(input), /Dubblett/);
  input = fixture();
  input.hypotheses.push(input.hypotheses[0]);
  assert.throws(() => evaluate(input), /0–3/);
  assert.throws(() => evaluate({ ...fixture(), version: 2 }), /version 1/);
});
test("zero hypotheses is a valid result, without invented output", () => {
  const report = evaluate({ ...fixture(), hypotheses: [] });
  assert.match(render(report), /Inga hypoteser/);
  assert.doesNotMatch(render(report), /Nästa fråga:/);
});
test("CLI success is deterministic and synthetic evidence stays visibly marked", () => {
  const run = () => spawnSync(process.execPath, [cli, example], { encoding: "utf8" });
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /SYNTETISKT EXEMPEL/);
  assert.equal(result.stdout, run().stdout);
});
test("CLI has separate usage and failed-input exit codes", () => {
  assert.equal(spawnSync(process.execPath, [cli, "--help"]).status, 0);
  assert.equal(spawnSync(process.execPath, [cli]).status, 2);
  const bad = spawnSync(process.execPath, [cli, example + ".missing"], { encoding: "utf8" });
  assert.equal(bad.status, 1);
  assert.equal(bad.stdout, "");
});
