// LeetCode 66 · Plus One (Easy)
// https://leetcode.com/problems/plus-one/
//
// 1. IN PLAIN WORDS
//   The digits of a big number are in a list. Add 1.
//
// 2. EXAMPLES
//   [1, 2, 9]  -> [1, 3, 0]
//   [9, 9]     -> [1, 0, 0]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Turning the list into a number loses digits above 2^53.
//
// 4. THE PROPERTY
//   A digit below 9 takes the 1 and we're done. A 9 becomes 0 and passes the 1 on.

// ---------------------------------------------------------------
// WAY 1 · BigInt
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function plusOneBigInt(digits) {
  const number = BigInt(digits.join("")) + 1n;
  return String(number).split("").map(Number);
}

// ---------------------------------------------------------------
// WAY 2 · Carry by hand (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function plusOne(digits) {
  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] < 9) {
      digits[i]++;
      //> i, digits
      return digits; // nothing left to carry
    }

    digits[i] = 0;
    //> i, digits
  }

  // Every digit was a 9
  return [1, ...digits];
}

// DRY RUN of plusOne   (your own input: npm run dry 66 ...)
//   input: [1,2,9]
//
//   i | digits
//   --|----------
//   2 | [1, 2, 0]
//   1 | [1, 3, 0]
//
//   answer: [1, 3, 0]

// COMPARE
//   way             time     space   right when
//   BigInt          O(n^2)   O(n)    a quick check
//   Carry by hand   O(n)     O(1)    the default answer
//
// REMEMBER
//   Stop as soon as nothing is carried.

module.exports = { plusOneBigInt, plusOne };
