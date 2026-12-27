// LeetCode 1283 · Smallest Divisor Given a Threshold (Medium)
// https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/
//
// 1. IN PLAIN WORDS
//   Divide every number by d, round each result up, and add them. Find the smallest d for
//   which the total is at most threshold.
//
// 2. EXAMPLES
//   [1, 2, 5, 9], 6           -> 5   1 + 1 + 1 + 2 = 5
//   [44, 22, 33, 11, 1], 5    -> 44
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 1283

// Move 2: the dumbest thing that works
function brute(nums, threshold) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(nums, threshold) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
