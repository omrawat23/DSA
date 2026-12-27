// LeetCode 51 · N-Queens (Hard)
// https://leetcode.com/problems/n-queens/
//
// 1. IN PLAIN WORDS
//   Place n queens on an n x n board so that none attacks another (same row, column or diagonal). List
//   every board, with "Q" for a queen and "." for an empty cell.
//
// 2. EXAMPLES
//   4  -> [".Q..", "...Q", "Q...", "..Q."] and ["..Q.", "Q...", "...Q", ".Q.."]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Checking the new queen against all earlier queens, again and again.
//
// 4. THE PROPERTY
//   One queen per row. "Is this column or diagonal taken?" is a lookup. On one diagonal row + col is
//   the same for all cells, on the other row - col is.

// ---------------------------------------------------------------
// Helpers (used by several ways)
// ---------------------------------------------------------------
// columns[row] = where the queen of that row stands
function draw(columns) {
  const n = columns.length;
  return columns.map((col) => ".".repeat(col) + "Q" + ".".repeat(n - col - 1));
}

// ---------------------------------------------------------------
// WAY 1 · Compare with every earlier queen
// time: O(n * n!)   space: O(n)
// ---------------------------------------------------------------
function queensBrute(n) {
  const result = [];
  const columns = [];

  function isSafe(row, col) {
    for (let other = 0; other < row; other++) {
      const sameColumn = columns[other] === col;
      const sameDiagonal = Math.abs(columns[other] - col) === row - other;

      if (sameColumn || sameDiagonal) {
        return false;
      }
    }

    return true;
  }

  function place(row) {
    if (row === n) {
      result.push(draw(columns));
      return;
    }

    for (let col = 0; col < n; col++) {
      if (isSafe(row, col)) {
        columns.push(col);
        place(row + 1);
        columns.pop();
      }
    }
  }

  place(0);

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Three Sets (write this one)
// time: O(n!)   space: O(n)
// ---------------------------------------------------------------
function solveNQueens(n) {
  const result = [];
  const columns = [];
  const takenColumns = new Set();
  const takenSums = new Set(); // row + col
  const takenGaps = new Set(); // row - col

  function place(row) {
    if (row === n) {
      result.push(draw(columns));
      //> found: columns
      return;
    }

    for (let col = 0; col < n; col++) {
      if (takenColumns.has(col) || takenSums.has(row + col) || takenGaps.has(row - col)) {
        continue;
      }

      // Choose
      columns.push(col);
      takenColumns.add(col);
      takenSums.add(row + col);
      takenGaps.add(row - col);

      // Explore
      place(row + 1);

      // Undo
      columns.pop();
      takenColumns.delete(col);
      takenSums.delete(row + col);
      takenGaps.delete(row - col);
    }
  }

  place(0);

  return result;
}

// DRY RUN of solveNQueens   (your own input: npm run dry 51 ...)
//   input: 4
//
//   found
//   ------------
//   [1, 3, 0, 2]
//   [2, 0, 3, 1]
//
//   answer: [[.Q.., ...Q, Q..., ..Q.], [..Q., Q..., ...Q, .Q..]]

// COMPARE
//   way                                time        space   right when
//   Compare with every earlier queen   O(n * n!)   O(n)    say it first
//   Three Sets                         O(n!)       O(n)    the default answer
//
// REMEMBER
//   Diagonals have names: row + col and row - col.

module.exports = { queensBrute, solveNQueens };
