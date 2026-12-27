// LeetCode 76 · Minimum Window Substring (Hard)
// https://leetcode.com/problems/minimum-window-substring/
//
// 1. IN PLAIN WORDS
//   Find the shortest contiguous piece of s that contains every letter of t,
//   repeats included. None -> "".
//   Traps: t = "AA" needs two As. Extra letters are fine. Return the text.
//
// 2. EXAMPLES
//   "ADOBECODEBANC", "ABC"  -> "BANC"
//   "a", "a"                -> "a"
//   "a", "aa"               -> ""   only one a
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 76

// Move 2: the dumbest thing that works
function brute(s, t) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(s, t) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
