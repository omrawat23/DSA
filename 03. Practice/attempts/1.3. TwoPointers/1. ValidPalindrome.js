// LeetCode 125 · Valid Palindrome (Easy)
// https://leetcode.com/problems/valid-palindrome/
//
// 1. IN PLAIN WORDS
//   Ignore case and everything that isn't a letter or digit.
//   Does the rest read the same backwards?
//   Traps: digits count ("0P" is false). Nothing left after cleaning -> true.
//
// 2. EXAMPLES
//   "A man, a plan, a canal: Panama"  -> true
//   "race a car"                      -> false   raceacar
//   " "                               -> true    empty reads the same both ways
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 125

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
