// LeetCode 308 · Range Sum Query 2D, Mutable (Fenwick Tree 2D) (Hard)
// https://leetcode.com/problems/range-sum-query-2d-mutable/
//
// 1. IN PLAIN WORDS
//   update(row, col, value) changes one cell. sumRegion(row1, col1, row2, col2) returns the sum of a
//   rectangle, borders included.
//
// 2. EXAMPLES
//   [[1, 2], [3, 4]]: sumRegion(0, 0, 1, 1) -> 10, update(0, 0, 5), sumRegion(0, 0, 1, 1) -> 14
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 308

// Move 2: the dumbest thing that works
class Brute {
  constructor(matrix) {
    // "TODO" delete the throw line below when you start
    throw new Error("TODO");
  }

  update(row, col, value) {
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

  update(row, col, value) {
  }

  sumRegion(row1, col1, row2, col2) {
  }
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { Brute, Best };
