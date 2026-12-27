// LeetCode 62 · Unique Paths (Medium)
// https://leetcode.com/problems/unique-paths/
//
// 1. IN PLAIN WORDS
//   A robot goes from the top left to the bottom right of a grid, only right or down. How many ways?
//
// 2. EXAMPLES
//   3 rows, 7 columns  -> 28
//   3, 2               -> 3
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Both moves at each cell: the same cell is solved once for every way of reaching it.
//
// 4. THE PROPERTY
//   You enter a cell from above or from the left: ways = above + left.

// ---------------------------------------------------------------
// WAY 1 · Recursion
// time: O(2^(rows + cols))   space: O(rows + cols)
// ---------------------------------------------------------------
function uniquePathsBrute(rows, cols) {
  if (rows === 1 || cols === 1) {
    return 1; // only one straight line
  }

  return uniquePathsBrute(rows - 1, cols) + uniquePathsBrute(rows, cols - 1);
}

// ---------------------------------------------------------------
// WAY 2 · One row (write this one)
// time: O(rows * cols)   space: O(cols)
// ---------------------------------------------------------------
function uniquePaths(rows, cols) {
  // The first row: only one way to each cell
  const ways = new Array(cols).fill(1);

  for (let row = 1; row < rows; row++) {
    for (let col = 1; col < cols; col++) {
      // ways[col] still holds the value from above, ways[col - 1] is the new left one
      ways[col] = ways[col] + ways[col - 1];
    }
    //> row, ways
  }

  return ways[cols - 1];
}

// DRY RUN of uniquePaths   (your own input: npm run dry 62 ...)
//   input: 3, 7
//
//   row | ways
//   ----|--------------------------
//   1   | [1, 2, 3, 4, 5, 6, 7]
//   2   | [1, 3, 6, 10, 15, 21, 28]
//
//   answer: 28

// ---------------------------------------------------------------
// WAY 3 · Choose the downs
// time: O(rows + cols)   space: O(1)
// ---------------------------------------------------------------
// Every path has the same moves in a different order: choose which moves go down.
function uniquePathsMath(rows, cols) {
  const moves = rows - 1 + (cols - 1);
  const downs = rows - 1;
  let result = 1;

  for (let i = 1; i <= downs; i++) {
    result = (result * (moves - downs + i)) / i; // always a whole number after each step
  }

  return result;
}

// COMPARE
//   way                time                 space            right when
//   Recursion          O(2^(rows + cols))   O(rows + cols)   say it first
//   One row            O(rows * cols)       O(cols)          the default answer
//   Choose the downs   O(rows + cols)       O(1)             you know combinations
//
// REMEMBER
//   Grid DP: what can lead into this cell?

module.exports = { uniquePathsBrute, uniquePaths, uniquePathsMath };
