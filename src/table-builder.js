import { firstPrimes } from "./first-primes.js";
import { formatTable } from "./format-table.js";

// builds multiplication table for a given array of primes
export const tableBuilder = (primes) => {
    const table = primes.map((rowPrime) => {
        return primes.map((columnPrime) => {
            return rowPrime * columnPrime;
        })
    })

    return table;
}

console.log(formatTable(firstPrimes(1000), tableBuilder(firstPrimes(1000))));