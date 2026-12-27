// LeetCode 10 · Regular Expression Matching (Hard)
// https://leetcode.com/problems/regular-expression-matching/
//
// 1. IN PLAIN WORDS
//   "." matches any letter. "x*" matches zero or more of x. Does the pattern match the WHOLE text?
//
// 2. EXAMPLES
//   "aab", "c*a*b"  -> true
//   "ab", ".*"      -> true
//   "aa", "a"       -> false
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 10

// Move 2: the dumbest thing that works
function brute(text, pattern) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(text, pattern) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
