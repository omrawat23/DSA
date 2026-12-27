// LeetCode 3 · Longest Substring Without Repeating Characters (Medium)
// https://leetcode.com/problems/longest-substring-without-repeating-characters/
//
// 1. IN PLAIN WORDS
//   Length of the longest contiguous piece in which no character appears twice.
//   Traps: contiguous, so no skipping. Length, not text. "" -> 0.
//
// 2. EXAMPLES
//   "abcabcbb"  -> 3   "abc"
//   "bbbbb"     -> 1   "b"
//   "pwwkew"    -> 3   "wke"; "pwke" skips a letter, so it doesn't count
//   "abba"      -> 2   the test that breaks careless code
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 3

// Move 2: the dumbest thing that works
function brute(s) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(s) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
