// LeetCode 329 · Longest Increasing Path in a Matrix (Hard)
// https://leetcode.com/problems/longest-increasing-path-in-a-matrix/
//
// 1. IN PLAIN WORDS
//   Move up, down, left or right, always to a bigger number. How many cells does the longest path have?
//
// 2. EXAMPLES
//   [[9, 9, 4], [6, 6, 8], [2, 1, 1]]  -> 4   1, 2, 6, 9
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Exploring from every cell walks the same tails again and again.
//
// 4. THE PROPERTY
//   The longest path FROM a cell never changes, so store it. And since numbers must rise, you can never
//   come back: no visited Set is needed.

// ---------------------------------------------------------------
// WAY 1 · Explore from every cell
// time: exponential at worst   space: O(cells)
// ---------------------------------------------------------------
function increasingBrute(matrix) {
  function longestFrom(row, col) {
    let best = 0;

    for (const [nextRow, nextCol] of [[row + 1, col], [row - 1, col], [row, col + 1], [row, col - 1]]) {
      const isInside = nextRow >= 0 && nextCol >= 0 && nextRow < matrix.length && nextCol < matrix[0].length;

      if (isInside && matrix[nextRow][nextCol] > matrix[row][col]) {
        best = Math.max(best, longestFrom(nextRow, nextCol));
      }
    }

    return 1 + best;
  }

  let best = 0;

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[0].length; col++) {
      best = Math.max(best, longestFrom(row, col));
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Remember each cell (write this one)
// time: O(cells)   space: O(cells)
// ---------------------------------------------------------------
function longestIncreasingPath(matrix) {
  const known = matrix.map((row) => new Array(row.length).fill(0)); // 0 = not solved yet

  function longestFrom(row, col) {
    if (known[row][col] !== 0) {
      return known[row][col];
    }

    let best = 0;

    for (const [nextRow, nextCol] of [[row + 1, col], [row - 1, col], [row, col + 1], [row, col - 1]]) {
      const isInside = nextRow >= 0 && nextCol >= 0 && nextRow < matrix.length && nextCol < matrix[0].length;

      if (isInside && matrix[nextRow][nextCol] > matrix[row][col]) {
        best = Math.max(best, longestFrom(nextRow, nextCol));
      }
    }

    known[row][col] = 1 + best;
    //> solved: [row, col], value: matrix[row][col], longestFromHere: 1 + best

    return known[row][col];
  }

  let best = 0;

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[0].length; col++) {
      best = Math.max(best, longestFrom(row, col));
    }
  }

  return best;
}

// DRY RUN of longestIncreasingPath   (your own input: npm run dry 329 ...)
//   input: [[9,9,4],[6,6,8],[2,1,1]]
//
//   solved | value | longestFromHere
//   -------|-------|----------------
//   [0, 0] | 9     | 1
//   [0, 1] | 9     | 1
//   [1, 2] | 8     | 1
//   [0, 2] | 4     | 2
//   [1, 0] | 6     | 2
//   [1, 1] | 6     | 2
//   [2, 0] | 2     | 3
//   [2, 1] | 1     | 4
//   [2, 2] | 1     | 2
//
//   answer: 4

// COMPARE
//   way                       time                   space      right when
//   Explore from every cell   exponential at worst   O(cells)   say it first
//   Remember each cell        O(cells)               O(cells)   the default answer
//
// REMEMBER
//   DFS + memory. It works because the arrows (small to big) have no cycles.

module.exports = { increasingBrute, longestIncreasingPath };
