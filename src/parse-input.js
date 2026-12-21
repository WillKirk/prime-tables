//Largest N accepted for speed reasons
export const MAX_N = 1000;

// Turns user input into valid N
export const parseInput = (input) => {
    const isWholeNumber = /^\d+$/.test(input);

    if(!isWholeNumber) {
        throw new Error(`N must be a whole number between 1 and ${MAX_N}, but got "${input}"`);
    }

    const N = Number(input);

    if (N < 1 || N > MAX_N) {
        throw new Error(`N must be between 1 and ${MAX_N}, but got ${N}`);
    }

    return N;
}