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
// 3. WHY THE FIRST IDEA IS SLOW
//   Adding up the rectangle every time, or rebuilding a 2D prefix grid after every change.
//
// 4. THE PROPERTY
//   A Fenwick tree works in each direction on its own. Put one inside the other: jump over the rows,
//   and for each row jump over the columns. The rectangle is then four corner sums, as in LC 304.

// ---------------------------------------------------------------
// WAY 1 · Plain grid
// time: update O(1), sum O(cells)   space: O(cells)
// ---------------------------------------------------------------
class PlainGridSum {
  constructor(matrix) {
    this.matrix = matrix.map((row) => [...row]);
  }

  update(row, col, value) {
    this.matrix[row][col] = value;
  }

  sumRegion(row1, col1, row2, col2) {
    let sum = 0;

    for (let row = row1; row <= row2; row++) {
      for (let col = col1; col <= col2; col++) {
        sum += this.matrix[row][col];
      }
    }

    return sum;
  }
}

// ---------------------------------------------------------------
// WAY 2 · Fenwick tree in 2D (write this one)
// time: both O(log rows * log cols)   space: O(cells)
// ---------------------------------------------------------------
class FenwickTree2D {
  constructor(matrix) {
    this.rows = matrix.length;
    this.cols = matrix[0].length;
    this.matrix = [];
    this.tree = [];

    for (let row = 0; row < this.rows; row++) {
      this.matrix.push(new Array(this.cols).fill(0));
    }

    // One extra row and column, because Fenwick positions start at 1
    for (let row = 0; row <= this.rows; row++) {
      this.tree.push(new Array(this.cols + 1).fill(0));
    }

    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        this.update(row, col, matrix[row][col]);
      }
    }
  }

  update(row, col, value) {
    const change = value - this.matrix[row][col];
    this.matrix[row][col] = value;

    for (let r = row + 1; r <= this.rows; r += r & -r) {
      for (let c = col + 1; c <= this.cols; c += c & -c) {
        this.tree[r][c] += change;
      }
    }
  }

  // Sum of the first "rows" rows and first "cols" columns
  corner(rows, cols) {
    let sum = 0;

    for (let r = rows; r > 0; r -= r & -r) {
      for (let c = cols; c > 0; c -= c & -c) {
        sum += this.tree[r][c];
      }
    }

    return sum;
  }

  sumRegion(row1, col1, row2, col2) {
    const all = this.corner(row2 + 1, col2 + 1);
    const above = this.corner(row1, col2 + 1);
    const left = this.corner(row2 + 1, col1);
    const both = this.corner(row1, col1); // was subtracted twice
    //> region: [row1, col1, row2, col2], all, above, left, both

    return all - above - left + both;
  }
}

// DRY RUN of FenwickTree2D   (your own input: npm run dry 308 ...)
//   input: start with [[1,2],[3,4]], then sumRegion(0, 0, 1, 1), update(0, 0, 5), sumRegion(0, 0, 1, 1),
//          sumRegion(1, 0, 1, 0)
//
//   region       | all | above | left | both
//   -------------|-----|-------|------|-----
//   [0, 0, 1, 1] | 10  | 0     | 0    | 0
//   [0, 0, 1, 1] | 14  | 0     | 0    | 0
//   [1, 0, 1, 0] | 8   | 5     | 0    | 0

// COMPARE
//   way                  time                          space      right when
//   Plain grid           update O(1), sum O(cells)     O(cells)   few questions
//   Fenwick tree in 2D   both O(log rows * log cols)   O(cells)   the default answer
//
// REMEMBER
//   Two dimensions = one Fenwick loop inside another, plus the four-corner trick.

module.exports = { PlainGridSum, FenwickTree2D };
