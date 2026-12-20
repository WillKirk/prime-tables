//calculates the upper bound for the nth prime number
export const upperBoundForNthPrime = (N) => {
    // the below formula needs n >= 6, so return 13 (the 6th prime) to cover the first 5; extras are dropped later
    if (N < 6) {
        return 13;
    }

    // using result from Rosser and Schoenfield 1962 for N >= 6
    // n(logn + loglogn) produces an upper bound on the nth prime number
    const upperBound = N * (Math.log(N) + Math.log(Math.log(N)));

    return Math.ceil(upperBound);
};
