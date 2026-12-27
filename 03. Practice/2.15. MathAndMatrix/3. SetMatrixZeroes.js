// LeetCode 73 · Set Matrix Zeroes (Medium)
// https://leetcode.com/problems/set-matrix-zeroes/
//
// 1. IN PLAIN WORDS
//   If a cell is 0, set its whole row and column to 0. In place.
//
// 2. EXAMPLES
//   [[1, 1, 1], [1, 0, 1], [1, 1, 1]]  -> [[1, 0, 1], [0, 0, 0], [1, 0, 1]]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Setting zeros at once is wrong: new zeros would look like old ones. A copy costs a whole grid.
//
// 4. THE PROPERTY
//   One yes/no per row and per column is enough. And there's room for that inside the grid: its first
//   row and first column can hold the marks.

// ---------------------------------------------------------------
// WAY 1 · Remember rows and columns
// time: O(cells)   space: O(rows + cols)
// ---------------------------------------------------------------
function setZeroesSets(matrix) {
  const zeroRows = new Set();
  const zeroCols = new Set();

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[0].length; col++) {
      if (matrix[row][col] === 0) {
        zeroRows.add(row);
        zeroCols.add(col);
      }
    }
  }

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[0].length; col++) {
      if (zeroRows.has(row) || zeroCols.has(col)) {
        matrix[row][col] = 0;
      }
    }
  }
}

// ---------------------------------------------------------------
// WAY 2 · Marks in the first row and column (write this one)
// time: O(cells)   space: O(1)
// ---------------------------------------------------------------
function setZeroes(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;

  // Step 1: the first row and column will hold marks, so save their own fate first
  const firstRowHasZero = matrix[0].includes(0);
  const firstColHasZero = matrix.some((row) => row[0] === 0);

  // Step 2: mark
  for (let row = 1; row < rows; row++) {
    for (let col = 1; col < cols; col++) {
      if (matrix[row][col] === 0) {
        matrix[row][0] = 0;
        matrix[0][col] = 0;
      }
    }
  }
  //> step: "marked", matrix

  // Step 3: use the marks for the inner cells
  for (let row = 1; row < rows; row++) {
    for (let col = 1; col < cols; col++) {
      if (matrix[row][0] === 0 || matrix[0][col] === 0) {
        matrix[row][col] = 0;
      }
    }
  }

  // Step 4: the marked lines themselves come last
  if (firstRowHasZero) {
    matrix[0].fill(0);
  }

  if (firstColHasZero) {
    for (const row of matrix) {
      row[0] = 0;
    }
  }
  //> step: "done", matrix
}

// DRY RUN of setZeroes   (your own input: npm run dry 73 ...)
//   input: [[1,1,1],[1,0,1],[1,1,1]]
//
//   step   | matrix
//   -------|----------------------------------
//   marked | [[1, 0, 1], [0, 0, 1], [1, 1, 1]]
//   done   | [[1, 0, 1], [0, 0, 0], [1, 0, 1]]
//
//   answer: [[1, 0, 1], [0, 0, 0], [1, 0, 1]]

// COMPARE
//   way                                 time       space            right when
//   Remember rows and columns           O(cells)   O(rows + cols)   clearest
//   Marks in the first row and column   O(cells)   O(1)             the default answer
//
// REMEMBER
//   No memory allowed? Use a part of the input as your notebook, and handle that part last.

module.exports = { setZeroesSets, setZeroes };
