import test from "node:test";
import assert from "node:assert/strict";
import { translationCostMicrousd, translationReservationMicrousd } from "../src/lib/translation-cost.ts";

test("calculates and rounds costs in micro-USD", () => {
  assert.equal(translationCostMicrousd(1_000, 1_000), 600);
  assert.equal(translationCostMicrousd(1, 0), 1);
  assert.equal(translationCostMicrousd(0, 1), 1);
  assert.equal(translationCostMicrousd(100_001, 1000), 52_501);
  assert.equal(translationReservationMicrousd(4000), 510_000);
});

test("rejects unknown, unsafe and long-context pricing", () => {
  for (const pair of [[1_000_001, 1], [-1, 1], [1.2, 1], [1, 128_001], [NaN, 1]]) {
    assert.throws(() => translationCostMicrousd(...pair));
  }
  assert.throws(() => translationReservationMicrousd(0));
});
