// LeetCode 128 · Longest Consecutive Sequence (Medium)
// https://leetcode.com/problems/longest-consecutive-sequence/
//
// 1. IN PLAIN WORDS
//   Using the values in the list, how long is the longest run like 4, 5, 6, 7?
//   Traps: the values can be scattered anywhere. Repeats count once. Empty -> 0.
//
// 2. EXAMPLES
//   [100, 4, 200, 1, 3, 2]  -> 4   1, 2, 3, 4
//   [1, 2, 0, 1]            -> 3   0, 1, 2 (the second 1 adds nothing)
//   []                      -> 0
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 128

// Move 2: the dumbest thing that works
function brute(nums) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(nums) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
