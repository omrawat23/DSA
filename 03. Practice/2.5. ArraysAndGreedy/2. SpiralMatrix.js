// LeetCode 59 · Spiral Matrix (n x n) (Medium)
// https://leetcode.com/problems/spiral-matrix-ii/
//
// 1. IN PLAIN WORDS
//   Fill an n x n grid with 1, 2, 3... in a spiral: right, down, left, up, then inward.
//
// 2. EXAMPLES
//   3  -> [[1, 2, 3], [8, 9, 4], [7, 6, 5]]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Nothing repeats: each cell is written once. The difficulty is knowing when to turn.
//
// 4. THE PROPERTY
//   Four walls: top, bottom, left, right. After walking along a wall, move it inward.
//
// FROM YOUR NOTION
//   this is your solution with clearer names for the walls.

// ---------------------------------------------------------------
// WAY 1 · Walk and turn
// time: O(n^2)   space: O(1) extra
// ---------------------------------------------------------------
// Go straight until the next cell is outside or already filled, then turn right.
function spiralWalk(n) {
  const grid = [];

  for (let row = 0; row < n; row++) {
    grid.push(new Array(n).fill(0));
  }

  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]]; // right, down, left, up
  let direction = 0;
  let row = 0;
  let col = 0;

  for (let value = 1; value <= n * n; value++) {
    grid[row][col] = value;

    let nextRow = row + directions[direction][0];
    let nextCol = col + directions[direction][1];

    const isOutside = nextRow < 0 || nextCol < 0 || nextRow >= n || nextCol >= n;

    if (isOutside || grid[nextRow][nextCol] !== 0) {
      direction = (direction + 1) % 4;
      nextRow = row + directions[direction][0];
      nextCol = col + directions[direction][1];
    }

    row = nextRow;
    col = nextCol;
  }

  return grid;
}

// ---------------------------------------------------------------
// WAY 2 · Four walls (write this one)
// time: O(n^2)   space: O(1) extra
// ---------------------------------------------------------------
function spiral(n) {
  const grid = [];

  for (let row = 0; row < n; row++) {
    grid.push(new Array(n).fill(0));
  }

  let top = 0;
  let bottom = n - 1;
  let left = 0;
  let right = n - 1;
  let value = 1;

  while (top <= bottom && left <= right) {
    // Right along the top wall, then the wall moves down
    for (let col = left; col <= right; col++) {
      grid[top][col] = value;
      value++;
    }
    top++;

    // Down along the right wall
    for (let row = top; row <= bottom; row++) {
      grid[row][right] = value;
      value++;
    }
    right--;

    // Left along the bottom wall
    for (let col = right; col >= left; col--) {
      grid[bottom][col] = value;
      value++;
    }
    bottom--;

    // Up along the left wall
    for (let row = bottom; row >= top; row--) {
      grid[row][left] = value;
      value++;
    }
    left++;
    //> top, bottom, left, right, nextValue: value
  }

  return grid;
}

// DRY RUN of spiral   (your own input: npm run dry 59 ...)
//   input: 3
//
//   top | bottom | left | right | nextValue
//   ----|--------|------|-------|----------
//   1   | 1      | 1    | 1     | 9
//   2   | 0      | 2    | 0     | 10
//
//   answer: [[1, 2, 3], [8, 9, 4], [7, 6, 5]]

// COMPARE
//   way             time     space        right when
//   Walk and turn   O(n^2)   O(1) extra   the grid has any shape or obstacles
//   Four walls      O(n^2)   O(1) extra   the default answer
//
// FOLLOW-UPS
//   Reading a rectangle in a spiral (LC 54)? Check top <= bottom and left <= right again
//   before the third and fourth walk, or a single row gets read twice.
//
// REMEMBER
//   Move each wall inward right after you've used it.

module.exports = { spiralWalk, spiral };
