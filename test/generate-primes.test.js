import test from "node:test";
import assert from "node:assert";
import { generatePrimes } from "../src/generate-primes.js"

test('return primes up to 10', () => { 
    assert.deepStrictEqual(generatePrimes(10), [2, 3, 5, 7]);
});

test('return primes up to 20', () => {
    assert.deepStrictEqual(generatePrimes(20), [2, 3, 5, 7, 11, 13, 17, 19]);
});

test('return primes up to 23 including 23', () => { 
    assert.deepStrictEqual(generatePrimes(23), [2, 3, 5, 7, 11, 13, 17, 19, 23]);
});

test('return just 2 if input is 2', () => { 
    assert.deepStrictEqual(generatePrimes(2), [2]);
});

test('return no primes when input is below 2', () => { 
    assert.deepStrictEqual(generatePrimes(1), []);
    assert.deepStrictEqual(generatePrimes(0), []);
});