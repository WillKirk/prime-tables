// generates an array of prime numbers up till N
const generatePrimes = (N) => {
    let primes = [];
    for (let i = 2; i <= N; i++){
        let isPrime = true
        for (let j = 2; j*j <= i; j++){
            if( i % j === 0){
                isPrime = false;
                break
            }
        }
        if (isPrime) {
            primes.push(i);
        }
    }

    return primes;
}
// console.log(generatePrimes(100));

export default { generatePrimes }