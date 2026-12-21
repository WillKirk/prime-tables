import { test, describe } from "node:test";
import assert from "node:assert";
import { generatePrimesByDivision } from "../src/generate-primes-by-division.js"
import { generatePrimesBySieve } from "../src/generate-primes-by-sieve.js";

const algorithms = [
    { name: 'by division', generatePrimes: generatePrimesByDivision },
    { name: 'sieve', generatePrimes: generatePrimesBySieve }
];

for (const { name, generatePrimes } of algorithms) {
    describe(name, function () {
        test('returns primes up to 10', function () {
            assert.deepStrictEqual(generatePrimes(10), [2, 3, 5, 7]);
        });

        test('returns primes up to 20', function () {
            assert.deepStrictEqual(generatePrimes(20), [2, 3, 5, 7, 11, 13, 17, 19]);
        });

        test('includes the limit when it is prime', function () {
            assert.deepStrictEqual(generatePrimes(23), [2, 3, 5, 7, 11, 13, 17, 19, 23]);
        });

        test('returns just 2 when the limit is 2', function () {
            assert.deepStrictEqual(generatePrimes(2), [2]);
        });

        test('returns no primes when the limit is below 2', function () {
            assert.deepStrictEqual(generatePrimes(1), []);
            assert.deepStrictEqual(generatePrimes(0), []);
        });
    });
}

test('sieve and trial division agree up to 10,000', function () {
    assert.deepStrictEqual(generatePrimesBySieve(10000), generatePrimesByDivision(10000));
});