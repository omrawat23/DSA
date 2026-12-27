// LeetCode 1802 · Maximum Value at a Given Index (Medium)
// https://leetcode.com/problems/maximum-value-at-a-given-index-in-a-bounded-array/
//
// 1. IN PLAIN WORDS
//   Build an array of n positive whole numbers. Neighbours differ by at most 1 and the total is
//   at most maxSum. What's the largest value possible at the given index?
//
// 2. EXAMPLES
//   n = 4, index = 2, maxSum = 6   -> 2   1, 2, 2, 1
//   n = 6, index = 1, maxSum = 10  -> 3   2, 3, 2, 1, 1, 1
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 1802

// Move 2: the dumbest thing that works
function brute(n, index, maxSum) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(n, index, maxSum) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
