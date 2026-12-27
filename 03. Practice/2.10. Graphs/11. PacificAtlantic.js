// LeetCode 417 · Pacific Atlantic Water Flow (Medium)
// https://leetcode.com/problems/pacific-atlantic-water-flow/
//
// 1. IN PLAIN WORDS
//   Heights on a grid. Water flows to a neighbour that is not higher. The Pacific touches the top and
//   left edge, the Atlantic the bottom and right edge. From which cells does water reach both?
//
// 2. EXAMPLES
//   [[1, 2], [4, 3]]  -> [0, 1], [1, 0], [1, 1]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   From every cell, exploring all the ways down to both oceans.
//
// 4. THE PROPERTY
//   Go backwards. Start at an ocean and climb: from a cell you can move to a neighbour that is NOT
//   LOWER. Two floods, one per ocean, and the answer is what both reached.

// ---------------------------------------------------------------
// WAY 1 · Flow down from every cell
// time: O(cells^2)   space: O(cells)
// ---------------------------------------------------------------
function oceansBrute(heights) {
  const rows = heights.length;
  const cols = heights[0].length;
  const result = [];

  for (let startRow = 0; startRow < rows; startRow++) {
    for (let startCol = 0; startCol < cols; startCol++) {
      const visited = new Set([`${startRow},${startCol}`]);
      const queue = [[startRow, startCol]];
      let pacific = false;
      let atlantic = false;

      for (const [row, col] of queue) {
        for (const [nextRow, nextCol] of [[row + 1, col], [row - 1, col], [row, col + 1], [row, col - 1]]) {
          if (nextRow < 0 || nextCol < 0) {
            pacific = true;
          } else if (nextRow >= rows || nextCol >= cols) {
            atlantic = true;
          } else if (heights[nextRow][nextCol] <= heights[row][col] && !visited.has(`${nextRow},${nextCol}`)) {
            visited.add(`${nextRow},${nextCol}`);
            queue.push([nextRow, nextCol]);
          }
        }
      }

      if (pacific && atlantic) {
        result.push([startRow, startCol]);
      }
    }
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Climb from each ocean (write this one)
// time: O(cells)   space: O(cells)
// ---------------------------------------------------------------
function pacificAtlantic(heights) {
  const rows = heights.length;
  const cols = heights[0].length;

  function climb(row, col, reached) {
    const key = `${row},${col}`;

    if (reached.has(key)) {
      return;
    }

    reached.add(key);

    for (const [nextRow, nextCol] of [[row + 1, col], [row - 1, col], [row, col + 1], [row, col - 1]]) {
      const isInside = nextRow >= 0 && nextCol >= 0 && nextRow < rows && nextCol < cols;

      // Backwards, so upwards: the neighbour may not be lower
      if (isInside && heights[nextRow][nextCol] >= heights[row][col]) {
        climb(nextRow, nextCol, reached);
      }
    }
  }

  // Step 1: start from every edge cell of each ocean
  const pacific = new Set();
  const atlantic = new Set();

  for (let row = 0; row < rows; row++) {
    climb(row, 0, pacific);
    climb(row, cols - 1, atlantic);
  }

  for (let col = 0; col < cols; col++) {
    climb(0, col, pacific);
    climb(rows - 1, col, atlantic);
  }
  //> pacificCells: pacific.size, atlanticCells: atlantic.size

  // Step 2: cells that both oceans reached
  const result = [];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const key = `${row},${col}`;

      if (pacific.has(key) && atlantic.has(key)) {
        result.push([row, col]);
      }
    }
  }

  return result;
}

// DRY RUN of pacificAtlantic   (your own input: npm run dry 417 ...)
//   input: [[1,2],[4,3]]
//
//   pacificCells | atlanticCells
//   -------------|--------------
//   4            | 3
//
//   answer: [[0, 1], [1, 0], [1, 1]]

// COMPARE
//   way                         time         space      right when
//   Flow down from every cell   O(cells^2)   O(cells)   say it first
//   Climb from each ocean       O(cells)     O(cells)   the default answer
//
// REMEMBER
//   "Which starts reach X?" -> start at X and go backwards.

module.exports = { oceansBrute, pacificAtlantic };
