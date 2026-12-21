// builds multiplication table for a given array of primes
export const tableBuilder = (primes) => {
    const table = primes.map((rowPrime) => {
        return primes.map((columnPrime) => {
            return rowPrime * columnPrime;
        })
    })

    return table;
}
