// LeetCode 36 · Valid Sudoku (Medium)
// https://leetcode.com/problems/valid-sudoku/
//
// 1. IN PLAIN WORDS
//   A 9x9 board is partly filled. Does any digit repeat in a row, a column,
//   or a 3x3 box? You are NOT asked whether it can be solved.
//   Traps: "." is empty and may repeat. Cells are strings, not numbers.
//
// 2. EXAMPLES
//   two 5s in one row      -> false
//   two 8s in one 3x3 box  -> false   even if their rows and columns differ
//   an empty board         -> true
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 36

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
