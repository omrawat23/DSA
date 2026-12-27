// LeetCode 200 · Number of Islands (Medium)
// https://leetcode.com/problems/number-of-islands/
//
// 1. IN PLAIN WORDS
//   A grid of "1" (land) and "0" (water). Land cells that touch up, down, left or right form an
//   island. How many islands are there?
//
// 2. EXAMPLES
//   ["110", "010", "001"]  -> 2
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Exploring from every land cell counts the same island many times.
//
// 4. THE PROPERTY
//   Once an island is found, sink all of it. Then the next land cell we meet must belong to a new one.

// ---------------------------------------------------------------
// WAY 1 · Breadth-first, visited Set
// time: O(cells)   space: O(cells)
// ---------------------------------------------------------------
function islandsBfs(grid) {
  const visited = new Set();
  let count = 0;

  function flood(startRow, startCol) {
    const queue = [[startRow, startCol]];
    visited.add(`${startRow},${startCol}`);

    for (const [row, col] of queue) {
      const neighbours = [[row + 1, col], [row - 1, col], [row, col + 1], [row, col - 1]];

      for (const [nextRow, nextCol] of neighbours) {
        const isInside = nextRow >= 0 && nextCol >= 0 && nextRow < grid.length && nextCol < grid[0].length;
        const key = `${nextRow},${nextCol}`;

        if (isInside && grid[nextRow][nextCol] === "1" && !visited.has(key)) {
          visited.add(key);
          queue.push([nextRow, nextCol]);
        }
      }
    }
  }

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      if (grid[row][col] === "1" && !visited.has(`${row},${col}`)) {
        count++;
        flood(row, col);
      }
    }
  }

  return count;
}

// ---------------------------------------------------------------
// WAY 2 · Sink the island (write this one)
// time: O(cells)   space: O(cells) call stack
// ---------------------------------------------------------------
function numIslands(grid) {
  function sink(row, col) {
    const isOutside = row < 0 || col < 0 || row >= grid.length || col >= grid[0].length;

    if (isOutside || grid[row][col] !== "1") {
      return;
    }

    grid[row][col] = "0"; // visited

    sink(row + 1, col);
    sink(row - 1, col);
    sink(row, col + 1);
    sink(row, col - 1);
  }

  let count = 0;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      if (grid[row][col] === "1") {
        count++;
        //> newIslandAt: [row, col], count
        sink(row, col);
      }
    }
  }

  return count;
}

// DRY RUN of numIslands   (your own input: npm run dry 200 ...)
//   input: [["1","1","0"],["0","1","0"],["0","0","1"]]
//
//   newIslandAt | count
//   ------------|------
//   [0, 0]      | 1
//   [2, 2]      | 2
//
//   answer: 2

// COMPARE
//   way                          time       space                 right when
//   Breadth-first, visited Set   O(cells)   O(cells)              the grid must stay as it is
//   Sink the island              O(cells)   O(cells) call stack   the default answer
//
// REMEMBER
//   Find a new cell, count it, flood the whole region.

module.exports = { islandsBfs, numIslands };
