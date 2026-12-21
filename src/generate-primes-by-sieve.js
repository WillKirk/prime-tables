//generate primes up to a given number using the Sieve of Eratosthenes
//start with every number as a possble prime and then cross out multiples of each prime leaving whatever is left
export const generatePrimesBySieve = (limit) => {
    if (limit < 2){
        return [];
    }

    const isPrime = new Array(limit + 1).fill(true);
    isPrime[0] = false;
    isPrime[1] = false;

    for (let p = 2; p * p <= limit; p++){
        if(!isPrime[p]) {
            continue;
        }
        for (let multiple = p * p; multiple <= limit; multiple += p) {
            isPrime[multiple] = false;
        }
    }

    const primes = [];
    for (let i = 2; i <= limit; i++){
        if (isPrime[i]){
            primes.push(i);
        }
    }
    return primes;
}

console.log(generatePrimesBySieve(10));