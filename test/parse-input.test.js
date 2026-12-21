import test from 'node:test';
import assert from 'node:assert';
import { parseInput, MAX_N} from '../src/parse-input.js';

test('accepts a whole number in range', function () {
    assert.strictEqual(parseInput('10'), 10);
});

test('accepts the smallest and largest allowed values', function () {
    assert.strictEqual(parseInput('1'), 1);
    assert.strictEqual(parseInput(String(MAX_N)), MAX_N);
});

const invalidInputs = ['', ' ', '3abc', '3.5', '-5', '1e3', '0x10', 'ten'];

for (const input of invalidInputs) {
    test(`rejects "${input}"`, function () {
        assert.throws(() => parseInput(input), /whole number/);
    });
}

test('rejects 0', function () {
    assert.throws(() => parseInput('0'), /between 1 and/);
});

test('rejects values above the maximum', function () {
    assert.throws(() => parseInput(String(MAX_N + 1)), /between 1 and/);
});