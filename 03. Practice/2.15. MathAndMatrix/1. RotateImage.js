// LeetCode 48 · Rotate Image (Medium)
// https://leetcode.com/problems/rotate-image/
//
// 1. IN PLAIN WORDS
//   Turn an n x n grid by 90 degrees clockwise, in place.
//
// 2. EXAMPLES
//   [[1, 2, 3], [4, 5, 6], [7, 8, 9]]  -> [[7, 4, 1], [8, 5, 2], [9, 6, 3]]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   A second grid makes it easy: cell (row, col) goes to (col, n - 1 - row). But it costs n^2 memory.
//
// 4. THE PROPERTY
//   That move is two simple ones in a row: mirror along the diagonal (row, col) -> (col, row), then
//   mirror left to right. Both work with swaps.

// ---------------------------------------------------------------
// WAY 1 · Second grid
// time: O(n^2)   space: O(n^2)
// ---------------------------------------------------------------
function rotateCopy(matrix) {
  const n = matrix.length;
  const copy = matrix.map((row) => [...row]);

  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      matrix[col][n - 1 - row] = copy[row][col];
    }
  }
}

// ---------------------------------------------------------------
// WAY 2 · Diagonal, then mirror (write this one)
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function rotate(matrix) {
  const n = matrix.length;

  // Step 1: mirror along the diagonal. Only above it, or every pair is swapped back
  for (let row = 0; row < n; row++) {
    for (let col = row + 1; col < n; col++) {
      const temp = matrix[row][col];
      matrix[row][col] = matrix[col][row];
      matrix[col][row] = temp;
    }
  }
  //> step: "diagonal", matrix

  // Step 2: mirror each row
  for (const row of matrix) {
    row.reverse();
  }
  //> step: "mirror", matrix
}

// DRY RUN of rotate   (your own input: npm run dry 48 ...)
//   input: [[1,2,3],[4,5,6],[7,8,9]]
//
//   step     | matrix
//   ---------|----------------------------------
//   diagonal | [[1, 4, 7], [2, 5, 8], [3, 6, 9]]
//   mirror   | [[7, 4, 1], [8, 5, 2], [9, 6, 3]]
//
//   answer: [[7, 4, 1], [8, 5, 2], [9, 6, 3]]

// COMPARE
//   way                     time     space    right when
//   Second grid             O(n^2)   O(n^2)   say it first
//   Diagonal, then mirror   O(n^2)   O(1)     the default answer
//
// FOLLOW-UPS
//   Counter-clockwise? Mirror the rows first, then the diagonal.
//
// REMEMBER
//   Clockwise = diagonal, then reverse the rows.

module.exports = { rotateCopy, rotate };
