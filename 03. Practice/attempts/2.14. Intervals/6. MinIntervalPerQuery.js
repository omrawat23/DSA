// LeetCode 1851 · Minimum Interval to Include Each Query (Hard)
// https://leetcode.com/problems/minimum-interval-to-include-each-query/
//
// 1. IN PLAIN WORDS
//   For each query, return the size (end - start + 1) of the smallest interval that contains it, or -1.
//
// 2. EXAMPLES
//   [[1, 4], [2, 4], [3, 6], [4, 4]], [2, 3, 4, 5]  -> [3, 3, 1, 4]
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 1851

// Move 2: the dumbest thing that works
function brute(intervals, queries) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(intervals, queries) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
