// LeetCode 74 · Search a 2D Matrix (Medium)
// https://leetcode.com/problems/search-a-2d-matrix/
//
// 1. IN PLAIN WORDS
//   Each row is sorted, and each row starts with a bigger number than the row above ends with.
//   Is target in the grid?
//
// 2. EXAMPLES
//   [[1, 3, 5], [7, 9, 11]], 9  -> true
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Checking every cell ignores the order.
//
// 4. THE PROPERTY
//   Glue the rows together and you get ONE sorted list. Position p is row p / cols, column p % cols.

// ---------------------------------------------------------------
// WAY 1 · Every cell
// time: O(rows * cols)   space: O(1)
// ---------------------------------------------------------------
function matrixBrute(matrix, target) {
  for (const row of matrix) {
    if (row.includes(target)) {
      return true;
    }
  }

  return false;
}

// ---------------------------------------------------------------
// WAY 2 · One binary search (write this one)
// time: O(log(rows * cols))   space: O(1)
// ---------------------------------------------------------------
function searchMatrixOnce(matrix, target) {
  const cols = matrix[0].length;
  let low = 0;
  let high = matrix.length * cols - 1;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);

    // Turn the position back into a cell
    const row = Math.floor(middle / cols);
    const col = middle % cols;
    const value = matrix[row][col];
    //> low, high, cell: [row, col], value

    if (value === target) {
      return true;
    }

    if (value < target) {
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }

  return false;
}

// DRY RUN of searchMatrixOnce   (your own input: npm run dry 74 ...)
//   input: [[1,3,5],[7,9,11]], 9
//
//   low | high | cell   | value
//   ----|------|--------|------
//   0   | 5    | [0, 2] | 5
//   3   | 5    | [1, 1] | 9
//
//   answer: true

// COMPARE
//   way                 time                  space   right when
//   Every cell          O(rows * cols)        O(1)    unsorted grids
//   One binary search   O(log(rows * cols))   O(1)    the default answer
//
// FOLLOW-UPS
//   Only rows and columns sorted (LC 240)? The glue trick fails. Use the staircase.
//
// REMEMBER
//   position -> row = floor(p / cols), col = p % cols.

module.exports = { matrixBrute, searchMatrixOnce };
