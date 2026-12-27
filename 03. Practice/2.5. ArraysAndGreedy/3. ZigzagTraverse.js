// Zigzag Traverse (Hard)
// On your AlgoExpert list: number 45
//
// 1. IN PLAIN WORDS
//   Read a grid along its diagonals. Start at the top left, step DOWN, go up the diagonal,
//   step, go down the next diagonal, and so on.
//
// 2. EXAMPLES
//   [[1, 3, 4], [2, 5, 8], [6, 7, 9]]  -> [1, 2, 3, 4, 5, 6, 7, 8, 9]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Following the path directly means handling all four edges.
//
// 4. THE PROPERTY
//   Cells on one diagonal share the same row + col. Group by that sum, and reverse every
//   other group.

// ---------------------------------------------------------------
// WAY 1 · Group by row + col (write this one)
// time: O(rows * cols)   space: O(rows * cols)
// ---------------------------------------------------------------
function zigzag(grid) {
  const diagonals = []; // diagonals[row + col], filled from top to bottom

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      const sum = row + col;

      if (diagonals[sum] === undefined) {
        diagonals[sum] = [];
      }

      diagonals[sum].push(grid[row][col]);
    }
  }

  const result = [];

  for (let sum = 0; sum < diagonals.length; sum++) {
    const cells = diagonals[sum];

    // Odd diagonals are read from bottom to top
    if (sum % 2 === 1) {
      cells.reverse();
    }
    //> diagonal: sum, cells

    result.push(...cells);
  }

  return result;
}

// DRY RUN of zigzag   (your own input: npm run dry zigzag-traverse ...)
//   input: [[1,3,4],[2,5,8],[6,7,9]]
//
//   diagonal | cells
//   ---------|----------
//   0        | [1]
//   1        | [2, 3]
//   2        | [4, 5, 6]
//   3        | [7, 8]
//   4        | [9]
//
//   answer: [1, 2, 3, 4, 5, 6, 7, 8, 9]

// ---------------------------------------------------------------
// WAY 2 · Walk the path
// time: O(rows * cols)   space: O(1) extra
// ---------------------------------------------------------------
function zigzagWalk(grid) {
  const lastRow = grid.length - 1;
  const lastCol = grid[0].length - 1;
  const result = [];

  let row = 0;
  let col = 0;
  let goingDown = true;

  while (row <= lastRow && col <= lastCol) {
    result.push(grid[row][col]);

    if (goingDown) {
      if (col === 0 || row === lastRow) {
        // Hit an edge: step to the next diagonal and turn around
        goingDown = false;

        if (row === lastRow) {
          col++;
        } else {
          row++;
        }
      } else {
        row++;
        col--;
      }
    } else {
      if (row === 0 || col === lastCol) {
        goingDown = true;

        if (col === lastCol) {
          row++;
        } else {
          col++;
        }
      } else {
        row--;
        col++;
      }
    }
  }

  return result;
}

// COMPARE
//   way                  time             space            right when
//   Group by row + col   O(rows * cols)   O(rows * cols)   clearest, use this first
//   Walk the path        O(rows * cols)   O(1) extra       no extra memory
//
// FOLLOW-UPS
//   LC 498 (Diagonal Traverse) starts by stepping right: reverse the EVEN diagonals instead.
//
// REMEMBER
//   Diagonals: row + col is constant in one direction, row - col in the other.

module.exports = { zigzag, zigzagWalk };
