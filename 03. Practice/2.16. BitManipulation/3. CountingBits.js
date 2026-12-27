// LeetCode 338 · Counting Bits (Easy)
// https://leetcode.com/problems/counting-bits/
//
// 1. IN PLAIN WORDS
//   For every number from 0 to n, count the 1s in binary.
//
// 2. EXAMPLES
//   5  -> [0, 1, 1, 2, 1, 2]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Counting each number from scratch.
//
// 4. THE PROPERTY
//   i is i / 2 with one bit added at the end: 11 = 1011, and 5 = 101. So bits(i) = bits(half) + last bit,
//   and the half was solved already.

// ---------------------------------------------------------------
// WAY 1 · Count each one
// time: O(n log n)   space: O(1) extra
// ---------------------------------------------------------------
function countBitsBrute(n) {
  const result = [];

  for (let i = 0; i <= n; i++) {
    let count = 0;
    let rest = i;

    while (rest > 0) {
      count += rest % 2;
      rest = Math.floor(rest / 2);
    }

    result.push(count);
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · From the half (write this one)
// time: O(n)   space: O(1) extra
// ---------------------------------------------------------------
function countBits(n) {
  const bits = [0];

  for (let i = 1; i <= n; i++) {
    const half = i >> 1; // drops the last bit
    const lastBit = i & 1;
    bits.push(bits[half] + lastBit);
    //> i, binary: i.toString(2), half, lastBit, bits: bits[i]
  }

  return bits;
}

// DRY RUN of countBits   (your own input: npm run dry 338 ...)
//   input: 8
//
//   i | binary | half | lastBit | bits
//   --|--------|------|---------|-----
//   1 | 1      | 0    | 1       | 1
//   2 | 10     | 1    | 0       | 1
//   3 | 11     | 1    | 1       | 2
//   4 | 100    | 2    | 0       | 1
//   5 | 101    | 2    | 1       | 2
//   6 | 110    | 3    | 0       | 2
//   7 | 111    | 3    | 1       | 3
//   8 | 1000   | 4    | 0       | 1
//
//   answer: [0, 1, 1, 2, 1, 2, 2, 3, 1]

// COMPARE
//   way              time         space        right when
//   Count each one   O(n log n)   O(1) extra   say it first
//   From the half    O(n)         O(1) extra   the default answer
//
// REMEMBER
//   DP with bits: a number is its half plus one more bit.

module.exports = { countBitsBrute, countBits };
