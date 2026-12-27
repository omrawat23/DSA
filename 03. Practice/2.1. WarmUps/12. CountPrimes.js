// LeetCode 204 · Count Primes (Sieve of Eratosthenes) (Medium)
// https://leetcode.com/problems/count-primes/
//
// 1. IN PLAIN WORDS
//   How many prime numbers are smaller than n? A prime has exactly two divisors: 1 and itself.
//
// 2. EXAMPLES
//   10  -> 4   2, 3, 5, 7
//   2   -> 0   nothing below 2 is prime
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Testing each number on its own by trying divisors repeats the same divisions.
//
// 4. THE PROPERTY
//   Turn it around. Don't ask "who divides me?". Let each prime cross out its own multiples.
//   Whatever is never crossed out is prime.
//
// FROM YOUR NOTION
//   linked on your Basics of DSA page.

// ---------------------------------------------------------------
// WAY 1 · Try every divisor
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function countPrimesBrute(n) {
  let count = 0;

  for (let number = 2; number < n; number++) {
    let isPrime = true;

    for (let divisor = 2; divisor < number; divisor++) {
      if (number % divisor === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) {
      count++;
    }
  }

  return count;
}

// ---------------------------------------------------------------
// WAY 2 · Divisors up to the square root
// time: O(n * sqrt(n))   space: O(1)
// ---------------------------------------------------------------
// Divisors come in pairs, a * b. One of the two is never bigger than the square root.
function countPrimesRoot(n) {
  let count = 0;

  for (let number = 2; number < n; number++) {
    let isPrime = true;

    for (let divisor = 2; divisor * divisor <= number; divisor++) {
      if (number % divisor === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) {
      count++;
    }
  }

  return count;
}

// ---------------------------------------------------------------
// WAY 3 · Sieve (write this one)
// time: O(n log log n)   space: O(n)
// ---------------------------------------------------------------
function countPrimes(n) {
  const crossedOut = new Array(n).fill(false);
  let count = 0;

  for (let number = 2; number < n; number++) {
    if (crossedOut[number]) {
      continue; // a smaller prime divides it
    }

    count++;

    // Start at number * number: smaller multiples were crossed out by smaller primes
    for (let multiple = number * number; multiple < n; multiple += number) {
      crossedOut[multiple] = true;
    }
    //> prime: number, count, crossedOut: crossedOut.map((x, i) => (x ? i : null)).filter((i) => i !== null)
  }

  return count;
}

// DRY RUN of countPrimes   (your own input: npm run dry 204 ...)
//   input: 20
//
//   prime | count | crossedOut
//   ------|-------|-------------------------------------
//   2     | 1     | [4, 6, 8, 10, 12, 14, 16, 18]
//   3     | 2     | [4, 6, 8, 9, 10, 12, 14, 15, 16, 18]
//   5     | 3     | [4, 6, 8, 9, 10, 12, 14, 15, 16, 18]
//   7     | 4     | [4, 6, 8, 9, 10, 12, 14, 15, 16, 18]
//   11    | 5     | [4, 6, 8, 9, 10, 12, 14, 15, 16, 18]
//   13    | 6     | [4, 6, 8, 9, 10, 12, 14, 15, 16, 18]
//   17    | 7     | [4, 6, 8, 9, 10, 12, 14, 15, 16, 18]
//   19    | 8     | [4, 6, 8, 9, 10, 12, 14, 15, 16, 18]
//
//   answer: 8

// COMPARE
//   way                              time             space   right when
//   Try every divisor                O(n^2)           O(1)    say it first
//   Divisors up to the square root   O(n * sqrt(n))   O(1)    testing a single number
//   Sieve                            O(n log log n)   O(n)    the default answer
//
// REMEMBER
//   Checking many items one by one? See if each found item can rule out others.

module.exports = { countPrimesBrute, countPrimesRoot, countPrimes };
