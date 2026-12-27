// LeetCode 1 · Two Sum (Easy)
// https://leetcode.com/problems/two-sum/
//
// 1. IN PLAIN WORDS
//   Exactly two numbers in the list add up to target. Return their POSITIONS.
//   Traps: positions, not values. You can't use one position twice.
//          Equal values at two positions are fine. Negatives are fine.
//
// 2. EXAMPLES
//   [2, 7, 11, 15], 9  -> [0, 1]   2 + 7
//   [3, 2, 4], 6       -> [1, 2]   not [0, 0], that uses index 0 twice
//   [3, 3], 6          -> [0, 1]   same value, two positions
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 1

// Move 2: the dumbest thing that works
function brute(nums, target) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(nums, target) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
