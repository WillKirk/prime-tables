# Prime Tables

Prints a multiplication table of the first N prime numbers.

## How to run it

Requires Node.js 18 or later. There are no dependencies to install.

```
npm start 10     # print the table for the first 10 primes
npm test         # run the tests
```

You can also run it directly with `node src/index.js 10`.

N must be a whole number from 1 to 1000. For N = 3 the output is:

```
      2  3  5
   ┌─────────
 2 │  4  6 10
 3 │  6  9 15
 5 │ 10 15 25
```

Tables beyond about N = 30 are wider than most terminals and will wrap. To view a larger table, save it to a file and open it in an editor:

```
npm start 100 > table.txt
```

## How it works

The program runs in four steps, each in its own file:

1. **Parse the input** (`parse-input.js`): checks that N is a whole number from 1 to 1000.
2. **Generate the primes** (`first-primes.js`): works out an upper bound for the Nth prime, generates every prime up to that bound, then keeps the first N.
3. **Build the table** (`table-builder.js`): multiplies every prime by every other prime to get an N × N grid of products.
4. **Format the output** (`format-table.js`): adds the header row and column and pads every cell to the same width so the columns line up.

`index.js` connects these steps and is the only file that reads input or prints output.

```
src/
    index.js                        entry point: reads N, prints the table
    parse-input.js                  input validation
    first-primes.js                 first N primes, using any prime algorithm
    upper-bound.js                  upper bound for the Nth prime
    generate-primes-by-sieve.js     Sieve of Eratosthenes (default)
    generate-primes-by-division.js  trial division
    table-builder.js                grid of products
    format-table.js                 console formatting
test/
    one test file per source file
```

## What I'm pleased with

**Pluggable prime algorithms.** Both prime algorithms take a limit and return every prime up to it, so `firstPrimes` accepts either one as a parameter. The sieve is the default. Adding another algorithm means writing one new file and adding one line to the test list, with no changes to existing code.

**One test suite for every algorithm.** The prime tests loop over a list of algorithms and run the same cases against each. The sieve is also checked against trial division for every prime up to 10,000. They work in completely different ways, so they're unlikely to share a bug.

**The upper bound.** The sieve needs a limit, but the brief asks for a number of primes. For N ≥ 6 the Nth prime is always below N(ln N + ln ln N), a result from Rosser and Schoenfeld (1962). For N < 6 the formula doesn't hold, so the bound is 13, the 6th prime. The result is rounded up so the limit always stays strictly above the Nth prime, and any extra primes are trimmed off.

**Performance.** The sieve finds the first 10,000 primes in a few milliseconds, and there's a test that checks the 10,000th prime is 104,729 within a one second timeout.

**Strict input parsing.** `Number` and `parseInt` accept inputs like `'3abc'`, `'1e3'`, `'0x10'` and `''`, or turn them into a different number. The parser only accepts strings made entirely of digits, then checks the range, and every rejected input gets an error message saying what is valid.

## What I'd do with more time

**Handle wide tables better.** Detect the terminal width with `process.stdout.columns` and either warn the user or split the table into sections that fit.

**Other output formats.** Because formatting is separate from the maths, an HTML or CSV formatter could be added without touching the prime or table code. A small web page would also make large tables easier to read, since it can scroll sideways.

**Larger N.** The output, not the sieve, is the limit on N. At N = 1,000 the table is around 9 MB as a single string. Printing it one line at a time instead of building the whole string first would remove that limit. For much larger N, a segmented sieve would keep memory use down.

**Tighter bounds.** Dusart (2010) gives tighter upper bounds for the Nth prime that hold for large N, which would make the sieve's array smaller. The gain is small, so I chose the simpler bound.

**Install as a command.** Add a `bin` entry to `package.json` so the program can be run as `prime-tables 10` from anywhere.

**Linting and formatting.** Add Prettier and ESLint to keep the code style consistent automatically.