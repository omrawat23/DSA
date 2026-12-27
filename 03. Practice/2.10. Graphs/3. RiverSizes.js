// River Sizes (Medium)
// On your AlgoExpert list: number 29
//
// 1. IN PLAIN WORDS
//   A grid of 0 (land) and 1 (water). Water cells that touch up, down, left or right form a river.
//   List the size of each river, in any order.
//
// 2. EXAMPLES
//   [[1, 0, 1], [1, 0, 0], [0, 1, 1]]  -> [2, 1, 2]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Exploring from every water cell measures the same river once per cell.
//
// 4. THE PROPERTY
//   A grid IS a graph: cells are nodes, neighbours are links. Mark cells as visited, and each
//   river is explored only from the first cell we meet.

// ---------------------------------------------------------------
// WAY 1 · Recursion, sinking the river
// time: O(cells)   space: O(cells)
// ---------------------------------------------------------------
function riverSizesSink(grid) {
  const sizes = [];

  function sink(row, col) {
    const isOutside = row < 0 || col < 0 || row >= grid.length || col >= grid[0].length;

    if (isOutside || grid[row][col] === 0) {
      return 0;
    }

    grid[row][col] = 0; // turned into land = visited

    return 1 + sink(row + 1, col) + sink(row - 1, col) + sink(row, col + 1) + sink(row, col - 1);
  }

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      const size = sink(row, col);

      if (size > 0) {
        sizes.push(size);
      }
    }
  }

  return sizes;
}

// ---------------------------------------------------------------
// WAY 2 · Stack + visited grid (write this one)
// time: O(cells)   space: O(cells)
// ---------------------------------------------------------------
function riverSizes(grid) {
  const visited = [];

  for (const row of grid) {
    visited.push(new Array(row.length).fill(false));
  }

  function isNewWater(row, col) {
    if (row < 0 || col < 0 || row >= grid.length || col >= grid[0].length) {
      return false;
    }

    return grid[row][col] === 1 && !visited[row][col];
  }

  function measure(startRow, startCol) {
    let size = 0;
    const stack = [[startRow, startCol]];
    visited[startRow][startCol] = true;

    while (stack.length > 0) {
      const [row, col] = stack.pop();
      size++;

      const neighbours = [[row + 1, col], [row - 1, col], [row, col + 1], [row, col - 1]];

      for (const [nextRow, nextCol] of neighbours) {
        if (isNewWater(nextRow, nextCol)) {
          visited[nextRow][nextCol] = true;
          stack.push([nextRow, nextCol]);
        }
      }
    }

    return size;
  }

  const sizes = [];

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      if (isNewWater(row, col)) {
        const size = measure(row, col);
        sizes.push(size);
        //> foundAt: [row, col], size, sizes
      }
    }
  }

  return sizes;
}

// DRY RUN of riverSizes   (your own input: npm run dry river-sizes ...)
//   input: [[1,0,1],[1,0,0],[0,1,1]]
//
//   foundAt | size | sizes
//   --------|------|----------
//   [0, 0]  | 2    | [2]
//   [0, 2]  | 1    | [2, 1]
//   [2, 1]  | 2    | [2, 1, 2]
//
//   answer: [2, 1, 2]

// COMPARE
//   way                            time       space      right when
//   Recursion, sinking the river   O(cells)   O(cells)   you may change the grid
//   Stack + visited grid           O(cells)   O(cells)   the grid must stay as it is
//
// FOLLOW-UPS
//   Number of Islands (LC 200)? The same thing: return sizes.length.
//
// REMEMBER
//   Grid = graph. Scan for a new cell, flood its whole region, continue scanning.

module.exports = { riverSizesSink, riverSizes };
