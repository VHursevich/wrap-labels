import test from "node:test";
import assert from "node:assert/strict";
import { wrap } from "./wrap.mjs";
test("balance", () => {
  assert.deepEqual(wrap("a very long day", 11), ["a very", "long day"]);
  assert.deepEqual(wrap(" ", 10), []);
  assert.deepEqual(wrap("a  bb", 4, s => s.length * 2), ["a", "bb"]);
});
test("overlong word", () => assert.throws(() => wrap("atlas", 4), RangeError));
