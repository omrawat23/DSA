// LeetCode 17 · Letter Combinations of a Phone Number (Medium)
// https://leetcode.com/problems/letter-combinations-of-a-phone-number/
//
// 1. IN PLAIN WORDS
//   Which letter strings can the digits spell on an old phone keypad? No digits -> [].
//
// 2. EXAMPLES
//   "23"  -> ad, ae, af, bd, be, bf, cd, ce, cf
//
// 3. WHY THE FIRST IDEA IS SLOW
//   There are up to 4^n answers, so no method is fast. Nested loops fail because n isn't fixed.
//
// 4. THE PROPERTY
//   One decision per digit: which of its letters. "A loop inside a loop, n times" is recursion.

// ---------------------------------------------------------------
// Helpers (used by several ways)
// ---------------------------------------------------------------
const LETTERS = {
  2: "abc", 3: "def", 4: "ghi", 5: "jkl", 6: "mno", 7: "pqrs", 8: "tuv", 9: "wxyz",
};

// ---------------------------------------------------------------
// WAY 1 · Grow the list digit by digit
// time: O(n * 4^n)   space: output
// ---------------------------------------------------------------
function lettersGrow(digits) {
  if (digits === "") {
    return [];
  }

  let words = [""];

  for (const digit of digits) {
    const longer = [];

    for (const word of words) {
      for (const letter of LETTERS[digit]) {
        longer.push(word + letter);
      }
    }

    words = longer;
  }

  return words;
}

// ---------------------------------------------------------------
// WAY 2 · Backtracking (write this one)
// time: O(n * 4^n)   space: O(n) + output
// ---------------------------------------------------------------
function letterCombinations(digits) {
  if (digits === "") {
    return [];
  }

  const result = [];

  function build(index, text) {
    if (index === digits.length) {
      result.push(text);
      //> found: text
      return;
    }

    for (const letter of LETTERS[digits[index]]) {
      build(index + 1, text + letter);
    }
  }

  build(0, "");

  return result;
}

// DRY RUN of letterCombinations   (your own input: npm run dry 17 ...)
//   input: "23"
//
//   found
//   -----
//   ad
//   ae
//   af
//   bd
//   be
//   bf
//   cd
//   ce
//   cf
//
//   answer: [ad, ae, af, bd, be, bf, cd, ce, cf]

// COMPARE
//   way                            time         space           right when
//   Grow the list digit by digit   O(n * 4^n)   output          no recursion
//   Backtracking                   O(n * 4^n)   O(n) + output   the default answer
//
// REMEMBER
//   A number of loops that depends on the input -> recursion.

module.exports = { lettersGrow, letterCombinations };
