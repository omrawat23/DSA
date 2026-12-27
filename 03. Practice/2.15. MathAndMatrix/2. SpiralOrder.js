// LeetCode 54 · Spiral Matrix (Medium)
// https://leetcode.com/problems/spiral-matrix/
//
// 1. IN PLAIN WORDS
//   Read a grid in a spiral: right, down, left, up, then inward.
//
// 2. EXAMPLES
//   [[1, 2, 3], [4, 5, 6], [7, 8, 9]]  -> [1, 2, 3, 6, 9, 8, 7, 4, 5]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Peeling off the first row and turning the rest rebuilds the grid each time.
//
// 4. THE PROPERTY
//   Four walls that move inward. The new trap in a rectangle: after going right and down, the last row or
//   column may be used up already.

// ---------------------------------------------------------------
// WAY 1 · Take the top row, turn the rest
// time: O(rows * cells)   space: O(cells)
// ---------------------------------------------------------------
function spiralPeel(matrix) {
  let rest = matrix;
  const result = [];

  while (rest.length > 0) {
    const [top, ...others] = rest;
    result.push(...top);

    // Turn counter-clockwise: the last column becomes the first row
    const turned = [];

    for (let col = top.length - 1; col >= 0 && others.length > 0; col--) {
      turned.push(others.map((row) => row[col]));
    }

    rest = turned;
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Four walls (write this one)
// time: O(cells)   space: O(1) extra
// ---------------------------------------------------------------
function spiralOrder(matrix) {
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;
  const result = [];

  while (top <= bottom && left <= right) {
    for (let col = left; col <= right; col++) {
      result.push(matrix[top][col]);
    }
    top++;

    for (let row = top; row <= bottom; row++) {
      result.push(matrix[row][right]);
    }
    right--;

    // Is there still a bottom row? With one row left, it was read going right
    if (top <= bottom) {
      for (let col = right; col >= left; col--) {
        result.push(matrix[bottom][col]);
      }
      bottom--;
    }

    // Is there still a left column?
    if (left <= right) {
      for (let row = bottom; row >= top; row--) {
        result.push(matrix[row][left]);
      }
      left++;
    }
    //> top, bottom, left, right, result
  }

  return result;
}

// DRY RUN of spiralOrder   (your own input: npm run dry 54 ...)
//   input: [[1,2,3],[4,5,6],[7,8,9]]
//
//   top | bottom | left | right | result
//   ----|--------|------|-------|----------------------------
//   1   | 1      | 1    | 1     | [1, 2, 3, 6, 9, 8, 7, 4]
//   2   | 1      | 1    | 0     | [1, 2, 3, 6, 9, 8, 7, 4, 5]
//
//   answer: [1, 2, 3, 6, 9, 8, 7, 4, 5]

// COMPARE
//   way                               time              space        right when
//   Take the top row, turn the rest   O(rows * cells)   O(cells)     very short code
//   Four walls                        O(cells)          O(1) extra   the default answer
//
// FOLLOW-UPS
//   Filling a square spiral (LC 59)? See Spiral Matrix (n x n).
//
// REMEMBER
//   Move each wall after using it, and check again before going back.

module.exports = { spiralPeel, spiralOrder };
