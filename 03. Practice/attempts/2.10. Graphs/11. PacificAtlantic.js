// LeetCode 417 · Pacific Atlantic Water Flow (Medium)
// https://leetcode.com/problems/pacific-atlantic-water-flow/
//
// 1. IN PLAIN WORDS
//   Heights on a grid. Water flows to a neighbour that is not higher. The Pacific touches the top and
//   left edge, the Atlantic the bottom and right edge. From which cells does water reach both?
//
// 2. EXAMPLES
//   [[1, 2], [4, 3]]  -> [0, 1], [1, 0], [1, 1]
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 417

// Move 2: the dumbest thing that works
function brute(heights) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(heights) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
