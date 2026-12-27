// LeetCode 304 · Range Sum Query 2D - Immutable (Medium, optional)
// https://leetcode.com/problems/range-sum-query-2d-immutable/
//
// 1. IN PLAIN WORDS
//   You get a grid once. Then many questions: "sum of this rectangle?"
//   A rectangle is given by its top-left (row1, col1) and bottom-right (row2, col2).
//   Traps: both corners are included. The grid never changes.
//
// 2. EXAMPLES   grid = [[3, 0, 1],
//                       [5, 6, 3],
//                       [1, 2, 0]]
//   sumRegion(0, 0, 1, 1)  -> 14   3 + 0 + 5 + 6
//   sumRegion(1, 1, 2, 2)  -> 11   6 + 3 + 2 + 0
//   sumRegion(2, 0, 2, 0)  -> 1    a single cell
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 304

// Move 2: the dumbest thing that works
class Brute {
  constructor(matrix) {
    // "TODO" delete the throw line below when you start
    throw new Error("TODO");
  }

  sumRegion(row1, col1, row2, col2) {
  }
}

// Move 5: the fast one, built from the property
class Best {
  constructor(matrix) {
    // "TODO" delete the throw line below when you start
    throw new Error("TODO");
  }

  sumRegion(row1, col1, row2, col2) {
  }
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { Brute, Best };
