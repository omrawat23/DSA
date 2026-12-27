// LeetCode 992 · Subarrays with K Different Integers (Hard, optional)
// https://leetcode.com/problems/subarrays-with-k-different-integers/
//
// 1. IN PLAIN WORDS
//   How many contiguous stretches contain EXACTLY k different numbers?
//   Traps: count them, don't find the longest. Repeats inside are fine.
//
// 2. EXAMPLES
//   [1, 2, 1, 2, 3], 2  -> 7   [1,2] [2,1] [1,2] [2,3] [1,2,1] [2,1,2] [1,2,1,2]
//   [1, 2, 1, 3, 4], 3  -> 3   [1,2,1,3] [2,1,3] [1,3,4]
//   [1, 1], 2           -> 0
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 992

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
