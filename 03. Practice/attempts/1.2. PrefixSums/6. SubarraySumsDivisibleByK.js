// LeetCode 974 · Subarray Sums Divisible by K (Medium, optional)
// https://leetcode.com/problems/subarray-sums-divisible-by-k/
//
// 1. IN PLAIN WORDS
//   How many contiguous stretches have a sum that k divides exactly?
//   Traps: 0 is divisible by k. Numbers can be negative, and JS gives -2 % 5 = -2.
//
// 2. EXAMPLES
//   [4, 5, 0, -2, -3, 1], 5  -> 7
//   [5], 9                   -> 0
//   [5, 0], 5                -> 3   [5], [0], [5, 0]
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 974

// Move 2: the dumbest thing that works
function brute(nums, k) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(nums, k) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
