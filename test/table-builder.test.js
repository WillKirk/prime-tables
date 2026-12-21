import test from 'node:test';
import assert from 'node:assert';
import { tableBuilder } from "../src/table-builder.js";

test('builds the products grid from the brief example', function () {
    assert.deepStrictEqual(tableBuilder([2, 3, 5]), [
        [4, 6, 10],
        [6, 9, 15],
        [10, 15, 25]
    ]);
});

test('builds a 1x1 grid for a single prime', function () {
    assert.deepStrictEqual(tableBuilder([2]), [[4]]);
});

test('returns an empty grid for no primes', function () {
    assert.deepStrictEqual(tableBuilder([]), []);
});