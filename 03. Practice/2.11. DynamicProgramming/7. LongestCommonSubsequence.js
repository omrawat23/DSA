// LeetCode 1143 · Longest Common Subsequence (Medium)
// https://leetcode.com/problems/longest-common-subsequence/
// On your AlgoExpert list: number 49
//
// 1. IN PLAIN WORDS
//   The length of the longest sequence of letters found in both strings in the same order.
//   Letters may be skipped.
//
// 2. EXAMPLES
//   "abcde", "ace"  -> 3   ace
//   "abc", "def"    -> 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every subsequence of one string is 2^n.
//
// 4. THE PROPERTY
//   Compare the last letters. Equal: both can be used, 1 + the shorter prefixes. Different: at
//   least one of them is useless, so drop one or the other and keep the better result.

// ---------------------------------------------------------------
// WAY 1 · Recursion
// time: O(2^(n + m))   space: O(n + m)
// ---------------------------------------------------------------
function lcsBrute(a, b) {
  if (a === "" || b === "") {
    return 0;
  }

  const shorterA = a.slice(0, -1);
  const shorterB = b.slice(0, -1);

  if (a[a.length - 1] === b[b.length - 1]) {
    return 1 + lcsBrute(shorterA, shorterB);
  }

  return Math.max(lcsBrute(shorterA, b), lcsBrute(a, shorterB));
}

// ---------------------------------------------------------------
// WAY 2 · 2D table (write this one)
// time: O(n * m)   space: O(n * m)
// ---------------------------------------------------------------
function lcs(a, b) {
  // table[i][j] = answer for the first i letters of a and the first j of b
  const table = [];

  for (let i = 0; i <= a.length; i++) {
    table.push(new Array(b.length + 1).fill(0));
  }

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      if (a[i - 1] === b[j - 1]) {
        table[i][j] = 1 + table[i - 1][j - 1];
      } else {
        const withoutA = table[i - 1][j];
        const withoutB = table[i][j - 1];
        table[i][j] = Math.max(withoutA, withoutB);
      }
    }
    //> letterOfA: a[i - 1], row: table[i]
  }

  return table[a.length][b.length];
}

// DRY RUN of lcs   (your own input: npm run dry 1143 ...)
//   input: "abcde", "ace"
//
//   letterOfA | row
//   ----------|-------------
//   a         | [0, 1, 1, 1]
//   b         | [0, 1, 1, 1]
//   c         | [0, 1, 2, 2]
//   d         | [0, 1, 2, 2]
//   e         | [0, 1, 2, 3]
//
//   answer: 3

// COMPARE
//   way         time           space      right when
//   Recursion   O(2^(n + m))   O(n + m)   say it first
//   2D table    O(n * m)       O(n * m)   the default answer
//
// FOLLOW-UPS
//   AlgoExpert wants the letters. Walk back from the last cell: equal letters -> take it and go
//   diagonally, otherwise move to the larger neighbour.
//
// REMEMBER
//   The same table as edit distance, with "keep the most" in place of "pay the least".

module.exports = { lcsBrute, lcs };
