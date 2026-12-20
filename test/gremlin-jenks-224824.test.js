import assert from "node:assert/strict";
import { test } from "node:test";
import subject from "../src/jenks.js";

test("src/jenks.js · regression 1", () => {
    assert.deepStrictEqual(subject(...[[100, 1, 2, 3], 2]), [1, 100, 100]);
});

test("src/jenks.js · regression 2", () => {
    assert.deepStrictEqual(subject(...[[3, 1, 2], 1]), [1, 3]);
});
