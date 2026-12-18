import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";

test("page i18n parity, selector, localStorage", () => {
  const raw = PAGINA.split("var I18N=")[1].split(";\nvar FIELDS")[0];
  const i18n = JSON.parse(raw) as Record<string, Record<string, string>>;
  assert.deepEqual(Object.keys(i18n).sort(), ["en", "es", "pt"]);
  const keys = Object.keys(i18n.en).sort();
  assert.deepEqual(Object.keys(i18n.pt).sort(), keys);
  assert.deepEqual(Object.keys(i18n.es).sort(), keys);
  assert.ok(PAGINA.includes("localStorage"));
  for (const lab of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"'])
    assert.ok(PAGINA.includes(lab), lab);
});

test("readmes link each other", () => {
  for (const name of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + name, import.meta.url), "utf-8");
    for (const other of ["README.md", "README.pt-BR.md", "README.es.md"])
      assert.ok(text.includes(other), name + " -> " + other);
  }
});
