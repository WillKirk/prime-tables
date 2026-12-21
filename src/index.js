import { parseInput } from "./parse-input.js";
import { firstPrimes } from "./first-primes.js";
import { tableBuilder } from "./table-builder.js";
import { formatTable } from "./format-table.js";

const input = process.argv[2];

if (input === undefined) {
    console.error('Usage: node src/index.js <N>');
    console.error('Example: node src/index.js 10');
    process.exitCode = 1;
} else {
    try {
        const N = parseInput(input);
        const primes = firstPrimes(N);
        const products = tableBuilder(primes);
        console.log(formatTable(primes, products));
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}