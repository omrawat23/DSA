// LeetCode 724 · Find Pivot Index (Easy)
// https://leetcode.com/problems/find-pivot-index/
//
// 1. IN PLAIN WORDS
//   Find the first index where the sum of everything on its left equals the
//   sum of everything on its right. No such index -> -1.
//   Traps: the pivot itself is on neither side. An empty side sums to 0.
//          Several pivots? Return the leftmost.
//
// 2. EXAMPLES
//   [1, 7, 3, 6, 5, 6]  -> 3    1 + 7 + 3 = 11 = 5 + 6
//   [1, 2, 3]           -> -1
//   [2, 1, -1]          -> 0    left is empty (0), right is 1 - 1 = 0
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 724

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
