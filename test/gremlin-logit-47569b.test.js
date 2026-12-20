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

test("logit returns finite values with correct signs inside both boundaries", () => {
    const lower = logit(Number.EPSILON);
    const upper = logit(1 - Number.EPSILON);

    assert.ok(Number.isFinite(lower));
    assert.ok(Number.isFinite(upper));
    assert.ok(lower < 0);
    assert.ok(upper > 0);
});
