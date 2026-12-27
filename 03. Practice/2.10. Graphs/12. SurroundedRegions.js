// LeetCode 130 · Surrounded Regions (Medium)
// https://leetcode.com/problems/surrounded-regions/
//
// 1. IN PLAIN WORDS
//   Change every "O" region that is fully surrounded by "X" into "X". A region touching the edge of the
//   board stays.
//
// 2. EXAMPLES
//   ["XXX", "XOX", "XXX"]  -> all X
//   ["XOX", "XOX", "XXX"]  -> unchanged, because it touches the top edge
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each region, flood it and check whether it touches the edge, then flood again to change it.
//
// 4. THE PROPERTY
//   Turn the question around. Regions that SURVIVE are easy to find: start from the edge and mark them.
//   Everything that isn't marked is surrounded.

// ---------------------------------------------------------------
// WAY 1 · Check region by region
// time: O(cells)   space: O(cells)
// ---------------------------------------------------------------
function surroundedRegions(board) {
  const visited = new Set();

  for (let startRow = 0; startRow < board.length; startRow++) {
    for (let startCol = 0; startCol < board[0].length; startCol++) {
      const startKey = `${startRow},${startCol}`;

      if (board[startRow][startCol] !== "O" || visited.has(startKey)) {
        continue;
      }

      visited.add(startKey);
      const region = [[startRow, startCol]];
      let touchesEdge = false;

      for (const [row, col] of region) {
        for (const [nextRow, nextCol] of [[row + 1, col], [row - 1, col], [row, col + 1], [row, col - 1]]) {
          const isOutside =
            nextRow < 0 || nextCol < 0 || nextRow >= board.length || nextCol >= board[0].length;

          if (isOutside) {
            touchesEdge = true;
            continue;
          }

          const key = `${nextRow},${nextCol}`;

          if (board[nextRow][nextCol] === "O" && !visited.has(key)) {
            visited.add(key);
            region.push([nextRow, nextCol]);
          }
        }
      }

      if (!touchesEdge) {
        for (const [row, col] of region) {
          board[row][col] = "X";
        }
      }
    }
  }
}

// ---------------------------------------------------------------
// WAY 2 · Save from the edge (write this one)
// time: O(cells)   space: O(cells) call stack
// ---------------------------------------------------------------
function surrounded(board) {
  const rows = board.length;
  const cols = board[0].length;

  function save(row, col) {
    const isOutside = row < 0 || col < 0 || row >= rows || col >= cols;

    if (isOutside || board[row][col] !== "O") {
      return;
    }

    board[row][col] = "S"; // safe
    save(row + 1, col);
    save(row - 1, col);
    save(row, col + 1);
    save(row, col - 1);
  }

  // Step 1: everything connected to an edge is safe
  for (let row = 0; row < rows; row++) {
    save(row, 0);
    save(row, cols - 1);
  }

  for (let col = 0; col < cols; col++) {
    save(0, col);
    save(rows - 1, col);
  }
  //> theBoardNow: board.map((row) => row.join("")).join(" ")

  // Step 2: a remaining O is surrounded. S goes back to O
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (board[row][col] === "O") {
        board[row][col] = "X";
      }

      if (board[row][col] === "S") {
        board[row][col] = "O";
      }
    }
  }
  //> theBoardNow: board.map((row) => row.join("")).join(" ")
}

// DRY RUN of surrounded   (your own input: npm run dry 130 ...)
//   input: [["X","O","X","X"],["X","O","X","X"],["X","X","O","X"],["X","X","X","X"]]
//
//   theBoardNow
//   -------------------
//   XSXX XSXX XXOX XXXX
//   XOXX XOXX XXXX XXXX
//
//   answer: [[X, O, X, X], [X, O, X, X], [X, X, X, X], [X, X, X, X]]

// COMPARE
//   way                      time       space                 right when
//   Check region by region   O(cells)   O(cells)              seeing it directly
//   Save from the edge       O(cells)   O(cells) call stack   the default answer
//
// REMEMBER
//   Hard to find X? Find everything that is NOT X.

module.exports = { surroundedRegions, surrounded };
