// LeetCode 695 · Max Area of Island (Medium)
// https://leetcode.com/problems/max-area-of-island/
//
// 1. IN PLAIN WORDS
//   The same grid with 1 and 0. How many cells does the largest island have?
//
// 2. EXAMPLES
//   [[1, 1, 0], [0, 1, 0], [0, 0, 1]]  -> 3
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Measuring from every land cell measures one island many times.
//
// 4. THE PROPERTY
//   Number of Islands, but the flood also returns how many cells it covered.

// ---------------------------------------------------------------
// WAY 1 · Fresh visited grid for every start
// time: O(cells^2)   space: O(cells)
// ---------------------------------------------------------------
function maxAreaBrute(grid) {
  function measure(row, col, visited) {
    const isOutside = row < 0 || col < 0 || row >= grid.length || col >= grid[0].length;
    const key = `${row},${col}`;

    if (isOutside || grid[row][col] === 0 || visited.has(key)) {
      return 0;
    }

    visited.add(key);

    return (
      1 +
      measure(row + 1, col, visited) +
      measure(row - 1, col, visited) +
      measure(row, col + 1, visited) +
      measure(row, col - 1, visited)
    );
  }

  let best = 0;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      best = Math.max(best, measure(row, col, new Set()));
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Sink and count (write this one)
// time: O(cells)   space: O(cells)
// ---------------------------------------------------------------
function maxAreaOfIsland(grid) {
  function sink(row, col) {
    const isOutside = row < 0 || col < 0 || row >= grid.length || col >= grid[0].length;

    if (isOutside || grid[row][col] === 0) {
      return 0;
    }

    grid[row][col] = 0;

    // Me, plus whatever my four neighbours find
    return 1 + sink(row + 1, col) + sink(row - 1, col) + sink(row, col + 1) + sink(row, col - 1);
  }

  let best = 0;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      const area = sink(row, col);
      best = Math.max(best, area);
      //> cell: [row, col], area, best
    }
  }

  return best;
}

// DRY RUN of maxAreaOfIsland   (your own input: npm run dry 695 ...)
//   input: [[1,1,0],[0,1,0],[0,0,1]]
//
//   cell   | area | best
//   -------|------|-----
//   [0, 0] | 3    | 3
//   [0, 1] | 0    | 3
//   [0, 2] | 0    | 3
//   [1, 0] | 0    | 3
//   [1, 1] | 0    | 3
//   [1, 2] | 0    | 3
//   [2, 0] | 0    | 3
//   [2, 1] | 0    | 3
//   [2, 2] | 1    | 3
//
//   answer: 3

// COMPARE
//   way                                  time         space      right when
//   Fresh visited grid for every start   O(cells^2)   O(cells)   say it first
//   Sink and count                       O(cells)     O(cells)   the default answer
//
// FOLLOW-UPS
//   River Sizes returns all the sizes.
//
// REMEMBER
//   Let the flood return a number.

module.exports = { maxAreaBrute, maxAreaOfIsland };
