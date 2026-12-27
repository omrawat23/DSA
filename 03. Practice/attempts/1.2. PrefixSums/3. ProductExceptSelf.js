// LeetCode 238 · Product of Array Except Self (Medium)
// https://leetcode.com/problems/product-of-array-except-self/
//
// 1. IN PLAIN WORDS
//   For each position, multiply everything EXCEPT the number at that position.
//   Traps: "except self" is about the position, so other equal values still count.
//          LeetCode bans division and wants O(n).
//
// 2. EXAMPLES
//   [1, 2, 3, 4]       -> [24, 12, 8, 6]
//   [-1, 1, 0, -3, 3]  -> [0, 0, 9, 0, 0]   only the zero's own slot avoids the zero
//   [0, 0]             -> [0, 0]
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 238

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
