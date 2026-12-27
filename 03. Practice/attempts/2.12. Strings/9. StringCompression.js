// LeetCode 443 · String Compression (Medium)
// https://leetcode.com/problems/string-compression/
//
// 1. IN PLAIN WORDS
//   Replace each run of equal letters by the letter and its length, in the same array. A run of 1 gets
//   no number, and 12 takes two places: "1", "2". Return the new length.
//
// 2. EXAMPLES
//   ["a", "a", "b", "b", "c", "c", "c"]  -> 6, array starts a 2 b 2 c 3
//   ["a"]                                -> 1
//
// NOTE: Change chars in place and return the new length.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 443

// Move 2: the dumbest thing that works
function brute(chars) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(chars) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
