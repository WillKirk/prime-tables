// test/upper-bound.test.js
import test from 'node:test';
import assert from 'node:assert';
import { upperBoundForNthPrime } from '../src/upper-bound.js';

// Known nth primes, so each bound can be checked against the real value
const knownPrimes = [
    { count: 1, nthPrime: 2 },
    { count: 5, nthPrime: 11 },
    { count: 6, nthPrime: 13 },
    { count: 10, nthPrime: 29 },
    { count: 1000, nthPrime: 7919 }
];

for (const { count, nthPrime } of knownPrimes) {
    test(`bound for count ${count} is at least the ${count}th prime (${nthPrime})`, function () {
        assert.ok(upperBoundForNthPrime(count) >= nthPrime);
    });
}

test('returns a whole number', function () {
    assert.ok(Number.isInteger(upperBoundForNthPrime(10)));
    assert.ok(Number.isInteger(upperBoundForNthPrime(1000)));
});