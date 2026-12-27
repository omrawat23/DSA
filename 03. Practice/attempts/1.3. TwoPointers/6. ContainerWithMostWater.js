// LeetCode 11 · Container With Most Water (Medium)
// https://leetcode.com/problems/container-with-most-water/
//
// 1. IN PLAIN WORDS
//   Each number is a wall. Pick two walls to hold the most water.
//     water = distance between them * the SHORTER wall
//   Traps: walls in between don't matter. Width is right - left, with no + 1.
//
// 2. EXAMPLES
//   [1, 8, 6, 2, 5, 4, 8, 3, 7]  -> 49   walls 8 and 7, 7 apart: 7 * 7
//   [1, 1]                       -> 1
//   [4, 3, 2, 1, 4]              -> 16   the two 4s, 4 apart
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 11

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
