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
// 3. WHY THE FIRST IDEA IS SLOW
//   Add up every cell of the rectangle, every time. Same waste as LC 303, now in 2D.
//
// 4. THE PROPERTY
//   Every rectangle can be cut out of rectangles that start at the top-left corner:
//
//     +-----+--------+      wanted = whole
//     |  A  |   B    |             - top strip    (A + B)
//     +-----+--------+             - left strip   (A + C)
//     |  C  | wanted |             + A            (it was removed twice)
//     +-----+--------+

// ---------------------------------------------------------------
// WAY 1 · Add every cell           build O(1), query O(rows * cols)
// ---------------------------------------------------------------
class NumMatrixBrute {
  constructor(matrix) {
    this.matrix = matrix;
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
// WAY 2 · A prefix array per row   build O(rows * cols), query O(rows)
// ---------------------------------------------------------------
// LC 303 used once for each row. Each row of the rectangle is one subtraction.
class NumMatrixRows {
  constructor(matrix) {
    this.rowPrefix = [];

    for (const row of matrix) {
      const prefix = [0];

      for (let col = 0; col < row.length; col++) {
        prefix.push(prefix[col] + row[col]);
      }

      this.rowPrefix.push(prefix);
    }
  }

  sumRegion(row1, col1, row2, col2) {
    let sum = 0;

    for (let row = row1; row <= row2; row++) {
      const prefix = this.rowPrefix[row];
      const rowSum = prefix[col2 + 1] - prefix[col1];
      sum += rowSum;
    }

    return sum;
  }
}

// ---------------------------------------------------------------
// WAY 3 · 2D prefix sums (write this one)
//                                  build O(rows * cols), query O(1)
// ---------------------------------------------------------------
// prefix[r][c] = sum of the first r rows and first c columns.
class NumMatrix {
  constructor(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length;

    // Step 1: one extra row and column of 0s, so edges need no special case
    this.prefix = [];

    for (let r = 0; r <= rows; r++) {
      const emptyRow = new Array(cols + 1).fill(0);
      this.prefix.push(emptyRow);
    }

    // Step 2: fill each cell from three neighbours that are already done
    for (let r = 1; r <= rows; r++) {
      for (let c = 1; c <= cols; c++) {
        const cell = matrix[r - 1][c - 1];
        const above = this.prefix[r - 1][c];
        const toLeft = this.prefix[r][c - 1];
        const corner = this.prefix[r - 1][c - 1]; // inside both above and toLeft

        this.prefix[r][c] = cell + above + toLeft - corner;
        //> r, c, cell, above, toLeft, corner, "prefix[r][c]": this.prefix[r][c]
      }
    }
  }

  sumRegion(row1, col1, row2, col2) {
    // Step 3: cut the wanted part out of the big rectangle
    const whole = this.prefix[row2 + 1][col2 + 1];
    const topStrip = this.prefix[row1][col2 + 1];
    const leftStrip = this.prefix[row2 + 1][col1];
    const corner = this.prefix[row1][col1]; // removed twice, so add it back once

    return whole - topStrip - leftStrip + corner;
  }
}

// DRY RUN of NumMatrix   (your own input: npm run dry 304 ...)
//   input: [[3,0,1],[5,6,3],[1,2,0]]
//
//   r | c | cell | above | toLeft | corner | prefix[r][c]
//   --|---|------|-------|--------|--------|-------------
//   1 | 1 | 3    | 0     | 0      | 0      | 3
//   1 | 2 | 0    | 0     | 3      | 0      | 3
//   1 | 3 | 1    | 0     | 3      | 0      | 4
//   2 | 1 | 5    | 3     | 0      | 0      | 8
//   2 | 2 | 6    | 3     | 8      | 3      | 14
//   2 | 3 | 3    | 4     | 14     | 3      | 18
//   3 | 1 | 1    | 8     | 0      | 0      | 9
//   3 | 2 | 2    | 14    | 9      | 8      | 17
//   3 | 3 | 0    | 18    | 17     | 14     | 21

// COMPARE
//   way            build     query     space     right when
//   add cells      O(1)      O(R*C)    O(1)      a couple of queries
//   row prefixes   O(R*C)    O(R)      O(R*C)    a stepping stone
//   2D prefix      O(R*C)    O(1)      O(R*C)    the default answer
//
// FOLLOW-UPS
//   Cells can change (LC 308)?  2D Fenwick tree.
//   JS trap: new Array(rows).fill(new Array(cols)) makes every row the SAME array.
//
// REMEMBER
//   Build: cell + above + left - corner. Query: whole - top - left + corner.
//   brute force -> re-adding cells -> cut from corner rectangles -> 2D prefix

module.exports = { NumMatrixBrute, NumMatrixRows, NumMatrix };
