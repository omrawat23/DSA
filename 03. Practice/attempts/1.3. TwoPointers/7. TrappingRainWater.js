// LeetCode 42 · Trapping Rain Water (Hard)
// https://leetcode.com/problems/trapping-rain-water/
//
// 1. IN PLAIN WORDS
//   Each number is a bar one unit wide. After rain, how much water stays on top?
//   Traps: total water, not the biggest pool. Water runs off both outer edges.
//
// 2. EXAMPLES
//   [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]  -> 6
//   [4, 2, 0, 3, 2, 5]                    -> 9
//   [1, 2, 3]                             -> 0   a staircase holds nothing
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 42

// Move 2: the dumbest thing that works
function brute(height) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(height) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
