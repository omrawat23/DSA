// LeetCode 371 · Sum of Two Integers (Medium)
// https://leetcode.com/problems/sum-of-two-integers/
//
// 1. IN PLAIN WORDS
//   Add two whole numbers without + or -.
//
// 2. EXAMPLES
//   1, 2   -> 3
//   2, 3   -> 5
//   -1, 1  -> 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Counting up one by one needs a + 1 anyway.
//
// 4. THE PROPERTY
//   Adding in binary has two parts. XOR adds each column WITHOUT carrying. AND finds the columns that
//   carry, and << 1 moves the carries to the next column. Repeat until nothing is carried.

// ---------------------------------------------------------------
// WAY 1 · Column by column
// time: O(32)   space: O(1)
// ---------------------------------------------------------------
function addColumns(a, b) {
  let result = 0;
  let carry = 0;

  for (let bit = 0; bit < 32; bit++) {
    const x = (a >> bit) & 1;
    const y = (b >> bit) & 1;

    const sum = x ^ y ^ carry; // 1 if an odd number of them is 1
    carry = (x & y) | (x & carry) | (y & carry); // 1 if at least two are 1
    result = result | (sum << bit);
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · All columns at once (write this one)
// time: O(32)   space: O(1)
// ---------------------------------------------------------------
function getSum(a, b) {
  while (b !== 0) {
    const carry = (a & b) << 1;
    //> a, b, withoutCarry: a ^ b, carry
    a = a ^ b;
    b = carry;
  }

  return a;
}

// DRY RUN of getSum   (your own input: npm run dry 371 ...)
//   input: 1, 2
//
//   a | b | withoutCarry | carry
//   --|---|--------------|------
//   1 | 2 | 3            | 0
//
//   answer: 3

// COMPARE
//   way                   time    space   right when
//   Column by column      O(32)   O(1)    adding on paper
//   All columns at once   O(32)   O(1)    the default answer
//
// REMEMBER
//   ^ is adding without carry, & << 1 is the carry.

module.exports = { addColumns, getSum };
