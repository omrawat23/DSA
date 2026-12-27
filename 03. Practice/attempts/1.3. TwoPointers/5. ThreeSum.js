// LeetCode 15 · 3Sum (Medium)
// https://leetcode.com/problems/3sum/
//
// 1. IN PLAIN WORDS
//   Find every set of three numbers that adds up to 0. Return the values.
//   Traps: no repeated triplets, though a value may be used twice if it's in the
//          list twice ([-1, -1, 2]). Any order is fine.
//
// 2. EXAMPLES
//   [-1, 0, 1, 2, -1, -4]  -> [[-1, -1, 2], [-1, 0, 1]]
//   [0, 1, 1]              -> []
//   [0, 0, 0, 0]           -> [[0, 0, 0]]   once, not four times
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 15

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
