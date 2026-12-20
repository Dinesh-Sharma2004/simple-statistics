import assert from "node:assert/strict";
import { test } from "node:test";
import logit from "../src/logit.js";

test("logit rejects probability p = 0 at the lower domain boundary", () => {
    assert.throws(() => logit(0), {
        name: "Error",
        message: "p must be strictly between zero and one"
    });
});

test("logit rejects probability p = 1 at the upper domain boundary", () => {
    assert.throws(() => logit(1), {
        name: "Error",
        message: "p must be strictly between zero and one"
    });
});
