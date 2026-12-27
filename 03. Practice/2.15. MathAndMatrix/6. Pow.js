// LeetCode 50 · Pow(x, n) (Medium)
// https://leetcode.com/problems/powx-n/
//
// 1. IN PLAIN WORDS
//   Compute x to the power n. n may be negative.
//
// 2. EXAMPLES
//   2, 10  -> 1024
//   2, -2  -> 0.25
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Multiplying n times. n can be 2 billion.
//
// 4. THE PROPERTY
//   x^10 = x^5 * x^5. Halving the power each time needs only log n steps. An odd power leaves one x over.

// ---------------------------------------------------------------
// WAY 1 · Multiply n times
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function powBrute(x, n) {
  let result = 1;

  for (let i = 0; i < Math.abs(n); i++) {
    result *= x;
  }

  if (n < 0) {
    return 1 / result;
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Halve the power, recursive
// time: O(log n)   space: O(log n)
// ---------------------------------------------------------------
function powHalf(x, n) {
  if (n < 0) {
    return 1 / powHalf(x, -n);
  }

  if (n === 0) {
    return 1;
  }

  const half = powHalf(x, Math.floor(n / 2)); // once! Calling it twice gives O(n) again

  if (n % 2 === 1) {
    return half * half * x;
  }

  return half * half;
}

// ---------------------------------------------------------------
// WAY 3 · Square as you go (write this one)
// time: O(log n)   space: O(1)
// ---------------------------------------------------------------
function myPow(x, n) {
  let power = Math.abs(n);
  let base = x;
  let result = 1;

  while (power > 0) {
    // The last binary digit of power is 1: this square is part of the answer
    if (power % 2 === 1) {
      result *= base;
    }
    //> power, base, result

    base *= base;
    power = Math.floor(power / 2); // not >> 1, which breaks above 31 bits
  }

  if (n < 0) {
    return 1 / result;
  }

  return result;
}

// DRY RUN of myPow   (your own input: npm run dry 50 ...)
//   input: 2, 10
//
//   power | base | result
//   ------|------|-------
//   10    | 2    | 1
//   5     | 4    | 4
//   2     | 16   | 4
//   1     | 256  | 1024
//
//   answer: 1024

// COMPARE
//   way                          time       space      right when
//   Multiply n times             O(n)       O(1)       say it first
//   Halve the power, recursive   O(log n)   O(log n)   easiest to derive
//   Square as you go             O(log n)   O(1)       the default answer
//
// REMEMBER
//   Halving the power: x, x^2, x^4, x^8... Multiply the ones you need.

module.exports = { powBrute, powHalf, myPow };
