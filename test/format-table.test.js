import test from 'node:test';
import assert from 'node:assert';
import { formatTable } from '../src/format-table.js';
import { tableBuilder } from '../src/table-builder.js';

test('formats the brief example with aligned columns', function () {
    const primes = [2, 3, 5];
    const expected = [
        '      2  3  5',
        '   ┌─────────',
        ' 2 │  4  6 10',
        ' 3 │  6  9 15',
        ' 5 │ 10 15 25'
    ].join('\n');

    assert.strictEqual(formatTable(primes, tableBuilder(primes)), expected);
});

test('every line has the same length, even with 3-digit products', function () {
    const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
    const lines = formatTable(primes, tableBuilder(primes)).split('\n');
    const lengths = lines.map((line) => line.length);

    assert.ok(lengths.every((length) => length === lengths[0]));
});

test('returns an empty string for no primes', function () {
    assert.strictEqual(formatTable([], []), '');
});