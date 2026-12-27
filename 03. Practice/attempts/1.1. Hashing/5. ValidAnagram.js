// LeetCode 242 · Valid Anagram (Easy)
// https://leetcode.com/problems/valid-anagram/
//
// 1. IN PLAIN WORDS
//   Can you rearrange s to get exactly t, using every letter once?
//   Traps: same letters isn't enough, the COUNTS must match ("aacc" vs "ccac").
//
// 2. EXAMPLES
//   "anagram", "nagaram"  -> true
//   "rat", "car"          -> false   t vs c
//   "a", "ab"             -> false   different lengths can't match
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 242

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
