import { generatePrimesByDivision } from "./generate-primes-by-division.js"
import { upperBoundForNthPrime } from "./upper-bound.js"

// for given number N, return N primes after calculating the upper bound and reducing the resulting array to the specified number
export const firstPrimes = (N) => {
    const upperBound = upperBoundForNthPrime(N);
    const primeArray = generatePrimesByDivision(upperBound);

    return primeArray.slice(0, N);
}
