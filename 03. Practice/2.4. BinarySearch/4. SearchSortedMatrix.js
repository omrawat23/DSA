// LeetCode 240 · Search in Sorted Matrix (Medium)
// https://leetcode.com/problems/search-a-2d-matrix-ii/
// On your AlgoExpert list: number 35
//
// 1. IN PLAIN WORDS
//   Rows rise from left to right, columns rise from top to bottom. Is target in the grid?
//
// 2. EXAMPLES
//   [[1, 4, 7], [2, 5, 8], [3, 6, 9]], 6  -> true
//   the same grid, 10                     -> false
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Checking all the cells ignores the order.
//
// 4. THE PROPERTY
//   Stand in the top-right corner. Everything to the left is smaller, everything below is
//   bigger. So one comparison rules out a whole column or a whole row.

// ---------------------------------------------------------------
// WAY 1 · Every cell
// time: O(rows * cols)   space: O(1)
// ---------------------------------------------------------------
function searchMatrixBrute(matrix, target) {
  for (const row of matrix) {
    for (const value of row) {
      if (value === target) {
        return true;
      }
    }
  }

  return false;
}

// ---------------------------------------------------------------
// WAY 2 · Binary search each row
// time: O(rows * log cols)   space: O(1)
// ---------------------------------------------------------------
function searchMatrixRows(matrix, target) {
  for (const row of matrix) {
    let low = 0;
    let high = row.length - 1;

    while (low <= high) {
      const middle = Math.floor((low + high) / 2);

      if (row[middle] === target) {
        return true;
      }

      if (row[middle] < target) {
        low = middle + 1;
      } else {
        high = middle - 1;
      }
    }
  }

  return false;
}

// ---------------------------------------------------------------
// WAY 3 · Staircase from the corner (write this one)
// time: O(rows + cols)   space: O(1)
// ---------------------------------------------------------------
function searchMatrix(matrix, target) {
  let row = 0;
  let col = matrix[0].length - 1;

  while (row < matrix.length && col >= 0) {
    const value = matrix[row][col];
    //> row, col, value

    if (value === target) {
      return true;
    }

    if (value > target) {
      col--; // the rest of this column is even bigger
    } else {
      row++; // the rest of this row is even smaller
    }
  }

  return false;
}

// DRY RUN of searchMatrix   (your own input: npm run dry 240 ...)
//   input: [[1,4,7],[2,5,8],[3,6,9]], 6
//
//   row | col | value
//   ----|-----|------
//   0   | 2   | 7
//   0   | 1   | 4
//   1   | 1   | 5
//   2   | 1   | 6
//
//   answer: true

// COMPARE
//   way                         time                 space   right when
//   Every cell                  O(rows * cols)       O(1)    the grid isn't sorted
//   Binary search each row      O(rows * log cols)   O(1)    few rows, long rows
//   Staircase from the corner   O(rows + cols)       O(1)    the default answer
//
// REMEMBER
//   Start where the two directions disagree: top-right or bottom-left.

module.exports = { searchMatrixBrute, searchMatrixRows, searchMatrix };
