import { test } from "node:test";
import assert from "node:assert/strict";
import { planFeast, demoInput } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo turkey for 10", () => {
  const r = planFeast(demoInput());
  assert.equal(r.recommended_kg, 4.5);
  assert.equal(r.cook_min, 220);
  assert.equal(r.rest_min, 30);
  assert.equal(r.total_oven_min, 250);
  assert.equal(r.oven_start, "14:50");
  assert.equal(r.servings_from_main, 12);
  assert.equal(r.leftover_servings, 2);
  assert.equal(r.sides_total_g, 4800);
  assert.equal(r.safe_temp_c, 74);
  assert.deepEqual(r.warnings, ["leftover_safety", "reheat"]);
});

test("small main and oven crowd warn", () => {
  const r = planFeast({ guests: 12, main: "salmon", weight_kg: 1.5, sides: 9, serve_hour: 20 });
  assert.ok(r.warnings.includes("small_main"));
  assert.ok(r.warnings.includes("oven_crowd"));
  assert.equal(r.recommended_kg, 2.4);
});

test("lots of leftovers warn and start wraps midnight", () => {
  const r = planFeast({ guests: 4, main: "turkey", weight_kg: 8, sides: 2, serve_hour: 2 });
  assert.ok(r.warnings.includes("lots_leftovers"));
  assert.equal(r.cook_min, 320);
  assert.equal(r.oven_start, "20:10"); // 02:00 minus 350 min
});

test("validation", () => {
  assert.throws(() => planFeast({ guests: 10, main: "goose", weight_kg: 5, sides: 4, serve_hour: 19 }));
  assert.throws(() => planFeast({ guests: 0, main: "turkey", weight_kg: 5, sides: 4, serve_hour: 19 }));
  assert.throws(() => planFeast({ guests: 10, main: "turkey", weight_kg: 0, sides: 4, serve_hour: 19 }));
  assert.throws(() => planFeast({ guests: 10, main: "turkey", weight_kg: 5, sides: 99, serve_hour: 19 }));
  assert.throws(() => planFeast({ guests: 10, main: "turkey", weight_kg: 5, sides: 4, serve_hour: 25 }));
});

test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("<svg"));
});
