// LeetCode 91 · Decode Ways (Medium)
// https://leetcode.com/problems/decode-ways/
//
// 1. IN PLAIN WORDS
//   A = 1, B = 2, ... Z = 26. In how many ways can the digits be read as letters?
//
// 2. EXAMPLES
//   "226"  -> 3   BZ, VF, BBF
//   "06"   -> 0   no letter starts with 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Reading one or two digits at each place doubles the work, and the same rest comes back often.
//
// 4. THE PROPERTY
//   The last letter used one digit or two. ways(i) = ways(i - 1) if the last digit isn't 0, plus
//   ways(i - 2) if the last two digits are 10 to 26.

// ---------------------------------------------------------------
// WAY 1 · Recursion
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function decodeBrute(digits, index = 0) {
  if (index === digits.length) {
    return 1; // read everything: one valid way
  }

  if (digits[index] === "0") {
    return 0;
  }

  let ways = decodeBrute(digits, index + 1);
  const pair = Number(digits.slice(index, index + 2));

  if (index + 1 < digits.length && pair <= 26) {
    ways += decodeBrute(digits, index + 2);
  }

  return ways;
}

// ---------------------------------------------------------------
// WAY 2 · Two variables (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function numDecodings(digits) {
  let twoBack = 0; // ways for the text without the last two digits
  let oneBack = 1; // ways for the text without the last digit. Empty text: 1

  for (let i = 0; i < digits.length; i++) {
    let ways = 0;

    // The last letter is one digit
    if (digits[i] !== "0") {
      ways += oneBack;
    }

    // The last letter is two digits
    if (i > 0) {
      const pair = Number(digits[i - 1] + digits[i]);

      if (pair >= 10 && pair <= 26) {
        ways += twoBack;
      }
    }
    //> read: digits.slice(0, i + 1), ways

    twoBack = oneBack;
    oneBack = ways;
  }

  return oneBack;
}

// DRY RUN of numDecodings   (your own input: npm run dry 91 ...)
//   input: "226"
//
//   read | ways
//   -----|-----
//   2    | 1
//   22   | 2
//   226  | 3
//
//   answer: 3

// COMPARE
//   way             time     space   right when
//   Recursion       O(2^n)   O(n)    say it first
//   Two variables   O(n)     O(1)    the default answer
//
// REMEMBER
//   Climbing Stairs, where some steps are forbidden.

module.exports = { decodeBrute, numDecodings };
