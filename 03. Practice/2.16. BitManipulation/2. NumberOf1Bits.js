// LeetCode 191 · Number of 1 Bits (Easy)
// https://leetcode.com/problems/number-of-1-bits/
//
// 1. IN PLAIN WORDS
//   How many 1s does the number have in binary?
//
// 2. EXAMPLES
//   11  -> 3   1011
//   128 -> 1   10000000
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Checking all 32 bits, even if only one is set.
//
// 4. THE PROPERTY
//   n & (n - 1) removes the lowest 1. Example: 1100 & 1011 = 1000. So loop once per 1.

// ---------------------------------------------------------------
// WAY 1 · Look at each bit
// time: O(32)   space: O(1)
// ---------------------------------------------------------------
function hammingLoop(n) {
  let count = 0;

  for (let bit = 0; bit < 32; bit++) {
    const lastBit = (n >>> bit) & 1; // move the bit to the end, then cut off the rest
    count += lastBit;
  }

  return count;
}

// ---------------------------------------------------------------
// WAY 2 · Remove the lowest 1 (write this one)
// time: O(number of 1s)   space: O(1)
// ---------------------------------------------------------------
function hammingWeight(n) {
  let count = 0;

  while (n !== 0) {
    //> n, binary: n.toString(2), without: (n & (n - 1)).toString(2)
    n = n & (n - 1);
    count++;
  }

  return count;
}

// DRY RUN of hammingWeight   (your own input: npm run dry 191 ...)
//   input: 11
//
//   n  | binary | without
//   ---|--------|--------
//   11 | 1011   | 1010
//   10 | 1010   | 1000
//   8  | 1000   | 0
//
//   answer: 3

// COMPARE
//   way                   time              space   right when
//   Look at each bit      O(32)             O(1)    easiest to see
//   Remove the lowest 1   O(number of 1s)   O(1)    the default answer
//
// FOLLOW-UPS
//   Is n a power of two? n > 0 and (n & (n - 1)) === 0.
//
// REMEMBER
//   n & (n - 1) drops the lowest 1.

module.exports = { hammingLoop, hammingWeight };
