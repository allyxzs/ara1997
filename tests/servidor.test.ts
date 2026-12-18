import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and POST /api/feast", async () => {
  const server = criarServidor(0);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const health = await (await fetch("http://127.0.0.1:" + port + "/api/health")).json() as
      { ok: boolean; agente: string; porta: number };
    assert.deepEqual(health, { ok: true, agente: "ara1997", porta: port });
    const demo = await (await fetch("http://127.0.0.1:" + port + "/api/demo")).json() as
      { main: string };
    assert.equal(demo.main, "turkey");
    const res = await fetch("http://127.0.0.1:" + port + "/api/feast", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ guests: 10, main: "turkey", weight_kg: 5.5, sides: 4, serve_hour: 19 }),
    });
    const body = await res.json() as { cook_min: number };
    assert.equal(body.cook_min, 220);
  } finally {
    server.close();
  }
});
