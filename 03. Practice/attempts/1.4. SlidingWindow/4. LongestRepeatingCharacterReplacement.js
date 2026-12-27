// LeetCode 424 · Longest Repeating Character Replacement (Medium)
// https://leetcode.com/problems/longest-repeating-character-replacement/
//
// 1. IN PLAIN WORDS
//   You may change up to k letters. How long can a contiguous stretch of one
//   repeated letter become?
//   Traps: you don't have to use all k changes. Letters are A-Z.
//
// 2. EXAMPLES
//   "ABAB", 2     -> 4   change both As (or both Bs)
//   "AABABBA", 1  -> 4   "AABA" -> "AAAA"
//   "ABC", 0      -> 1
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 424

// Move 2: the dumbest thing that works
function brute(s, k) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(s, k) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
