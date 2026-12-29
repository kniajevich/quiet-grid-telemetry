import test from "node:test";
import assert from "node:assert/strict";
import { analyzeFrame } from "../core/analyzer.mjs";

test("classifies nominal frame as ok", () => {
  const res = analyzeFrame({ ts: "2026-12-29T00:00:00Z", node_id: "n1", stage: "stage-2", v_rms: 231, emi_dbuv: 48, temp_c: 39 });
  assert.equal(res.status, "ok");
  assert.deepEqual(res.flags, []);
});

test("detects sag and thermal warning", () => {
  const res = analyzeFrame({ ts: "2026-12-29T00:00:00Z", node_id: "n1", stage: "choke", v_rms: 198, temp_c: 70 });
  assert.equal(res.status, "warn");
  assert.ok(res.flags.includes("sag"));
  assert.ok(res.flags.includes("thermal_warn"));
});

test("escalates critical EMI to fault", () => {
  const res = analyzeFrame({ ts: "2026-12-29T00:00:00Z", node_id: "n1", stage: "input", v_rms: 230, emi_dbuv: 91 });
  assert.equal(res.status, "fault");
});
