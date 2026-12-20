import test from 'node:test';
import assert from 'node:assert';
import { generatePrimes } from '../src/generate-primes.js'

test('return primes up to 10', () => { 
    assert.deepStrictEqual(generatePrimes(10), [2,3,5,7]);
});