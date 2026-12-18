import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, classIndex, demo } from "../src/core.ts";
import { chartSvg } from "../src/grafico.ts";

test("demo summary", () => {
  const res = demo();
  assert.equal(res.summary.count, 6);
  assert.ok(Math.abs(res.summary.average - 66.67) < 0.01);
  assert.equal(res.summary.top, "Nervous");
  assert.equal(res.summary.lowest, "Immune");
});

test("class thresholds", () => {
  assert.equal(classIndex(75), 0);
  assert.equal(classIndex(55), 1);
  assert.equal(classIndex(55 - 1), 2);
});

test("example file and invalid input", () => {
  const data = JSON.parse(readFileSync("exemplo/exemplo.json", "utf-8"));
  assert.equal(analyze(data).summary.count, 6);
  assert.throws(() => analyze({ items: [] }));
  assert.throws(() => analyze({ items: [{ name: "x" }] }));
});

test("chart deterministic and matches asset", () => {
  assert.equal(chartSvg(), chartSvg());
  assert.equal(readFileSync("assets/grafico.svg", "utf-8"), chartSvg());
});
