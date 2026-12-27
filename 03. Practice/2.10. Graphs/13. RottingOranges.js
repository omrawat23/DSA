// LeetCode 994 · Rotting Oranges (Medium)
// https://leetcode.com/problems/rotting-oranges/
//
// 1. IN PLAIN WORDS
//   0 is empty, 1 a fresh orange, 2 a rotten one. Each minute, fresh oranges next to a rotten one rot.
//   After how many minutes is none fresh? -1 if that never happens.
//
// 2. EXAMPLES
//   [[2, 1, 1], [1, 1, 0], [0, 1, 1]]  -> 4
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Scanning the whole grid once per minute.
//
// 4. THE PROPERTY
//   Only oranges that rotted in the LAST minute can infect new ones. That's BFS, with all the rotten
//   oranges in the queue at the start.

// ---------------------------------------------------------------
// WAY 1 · Scan every minute
// time: O(cells^2)   space: O(cells)
// ---------------------------------------------------------------
function orangesBrute(grid) {
  let minutes = 0;

  while (true) {
    const rotting = [];
    let fresh = 0;

    for (let row = 0; row < grid.length; row++) {
      for (let col = 0; col < grid[0].length; col++) {
        if (grid[row][col] !== 1) {
          continue;
        }

        fresh++;
        const neighbours = [grid[row][col - 1], grid[row][col + 1]];

        if (row > 0) {
          neighbours.push(grid[row - 1][col]);
        }

        if (row < grid.length - 1) {
          neighbours.push(grid[row + 1][col]);
        }

        if (neighbours.includes(2)) {
          rotting.push([row, col]);
        }
      }
    }

    if (fresh === 0) {
      return minutes;
    }

    if (rotting.length === 0) {
      return -1;
    }

    // Change them only now, or one minute would spread too far
    for (const [row, col] of rotting) {
      grid[row][col] = 2;
    }

    minutes++;
  }
}

// ---------------------------------------------------------------
// WAY 2 · BFS from all rotten ones (write this one)
// time: O(cells)   space: O(cells)
// ---------------------------------------------------------------
function orangesRotting(grid) {
  // Step 1: all sources together, and count the fresh ones
  let level = [];
  let fresh = 0;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      if (grid[row][col] === 2) {
        level.push([row, col]);
      }

      if (grid[row][col] === 1) {
        fresh++;
      }
    }
  }

  // Step 2: one level = one minute
  let minutes = 0;

  while (fresh > 0 && level.length > 0) {
    const nextLevel = [];

    for (const [row, col] of level) {
      for (const [nextRow, nextCol] of [[row + 1, col], [row - 1, col], [row, col + 1], [row, col - 1]]) {
        const isOutside = nextRow < 0 || nextCol < 0 || nextRow >= grid.length || nextCol >= grid[0].length;

        if (isOutside || grid[nextRow][nextCol] !== 1) {
          continue;
        }

        grid[nextRow][nextCol] = 2;
        fresh--;
        nextLevel.push([nextRow, nextCol]);
      }
    }

    minutes++;
    level = nextLevel;
    //> minutes, justRotted: nextLevel, fresh
  }

  // Step 3: some may be out of reach
  if (fresh > 0) {
    return -1;
  }

  return minutes;
}

// DRY RUN of orangesRotting   (your own input: npm run dry 994 ...)
//   input: [[2,1,1],[1,1,0],[0,1,1]]
//
//   minutes | justRotted       | fresh
//   --------|------------------|------
//   1       | [[1, 0], [0, 1]] | 4
//   2       | [[1, 1], [0, 2]] | 2
//   3       | [[2, 1]]         | 1
//   4       | [[2, 2]]         | 0
//
//   answer: 4

// COMPARE
//   way                        time         space      right when
//   Scan every minute          O(cells^2)   O(cells)   say it first
//   BFS from all rotten ones   O(cells)     O(cells)   the default answer
//
// REMEMBER
//   Something spreads from several places at once -> put them all in the queue first.

module.exports = { orangesBrute, orangesRotting };
