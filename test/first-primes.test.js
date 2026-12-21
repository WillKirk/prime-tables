import test from "node:test";
import assert from "node:assert";
import { firstPrimes } from "../src/first-primes.js";
import { generatePrimesByDivision } from "../src/generate-primes-by-division.js";

test('2 for N of 1', function () {
    assert.deepStrictEqual(firstPrimes(1), [2]);
});

test('trims extra primes when the bound overshoots (N is 5, upper bound 13)', function () {
    assert.deepStrictEqual(firstPrimes(5), [2, 3, 5, 7, 11]);
});

test('returns the first 10 primes', function () {
    assert.deepStrictEqual(firstPrimes(10), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
});

test('returns exactly 1000 primes, ending at the 1000th prime', function () {
    const primes = firstPrimes(1000);
    assert.strictEqual(primes.length, 1000);
    assert.strictEqual(primes[primes.length - 1], 7919);
});

test('uses the algorithm passed in', function () {
    assert.deepStrictEqual(firstPrimes(10, generatePrimesByDivision), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
});

test('finds the 10,000th prime quickly', { timeout: 1000 }, function () {
    const primes = firstPrimes(10000);
    assert.strictEqual(primes[primes.length - 1], 104729);
});