// LeetCode 209 · Minimum Size Subarray Sum (Medium)
// https://leetcode.com/problems/minimum-size-subarray-sum/
//
// 1. IN PLAIN WORDS
//   All numbers are positive. Find the length of the SHORTEST contiguous stretch
//   whose sum is at least target. None -> 0.
//   Traps: "at least", not "exactly". Target is the first argument.
//
// 2. EXAMPLES
//   7, [2, 3, 1, 2, 4, 3]  -> 2   4 + 3
//   4, [1, 4, 4]           -> 1
//   11, [1, 1, 1, 1]       -> 0   the whole array isn't enough
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 209

// Move 2: the dumbest thing that works
function brute(target, nums) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(target, nums) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
