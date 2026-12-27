// LeetCode 130 · Surrounded Regions (Medium)
// https://leetcode.com/problems/surrounded-regions/
//
// 1. IN PLAIN WORDS
//   Change every "O" region that is fully surrounded by "X" into "X". A region touching the edge of the
//   board stays.
//
// 2. EXAMPLES
//   ["XXX", "XOX", "XXX"]  -> all X
//   ["XOX", "XOX", "XXX"]  -> unchanged, because it touches the top edge
//
// NOTE: Change board in place. Return nothing.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 130

// Move 2: the dumbest thing that works
function brute(board) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(board) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
