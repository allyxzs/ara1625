import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";
import { DEMO_INPUT } from "../src/core.ts";

test("health, demo and analyze endpoints", async () => {
  const srv = makeServer();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const addr = srv.address() as { port: number };
  const base = "http://127.0.0.1:" + addr.port;
  try {
    const h = await (await fetch(base + "/api/health")).json();
    assert.deepEqual(h, { ok: true, agente: "ara1625", porta: 16250 });
    const d = await (await fetch(base + "/api/demo")).json();
    assert.equal(d.summary.count, 6);
    const a = await fetch(base + "/api/atlas", { method: "POST", body: JSON.stringify(DEMO_INPUT) });
    assert.equal(a.status, 200);
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes('data-lang="es"'));
  } finally { srv.close(); }
});
