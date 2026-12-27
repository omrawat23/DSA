// LeetCode 36 · Valid Sudoku (Medium)
// https://leetcode.com/problems/valid-sudoku/
//
// 1. IN PLAIN WORDS
//   A 9x9 board is partly filled. Does any digit repeat in a row, a column,
//   or a 3x3 box? You are NOT asked whether it can be solved.
//   Traps: "." is empty and may repeat. Cells are strings, not numbers.
//
// 2. EXAMPLES
//   two 5s in one row      -> false
//   two 8s in one 3x3 box  -> false   even if their rows and columns differ
//   an empty board         -> true
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each digit, look along its row, its column and its box for a twin.
//   The inner loops only answer: "is this digit already in this row/col/box?"
//
// 4. THE PROPERTY
//   That's Contains Duplicate, 27 times: 9 rows + 9 columns + 9 boxes.
//   One memory per group answers it instantly.
//   Which box is a cell in?
//     boxRow = floor(row / 3), boxCol = floor(col / 3)   both 0 to 2
//     box    = boxRow * 3 + boxCol                       0 to 8
//     so row 4, col 7 -> 1 * 3 + 2 = box 5
//
// The board is always 9x9, so every way is O(1) on paper. The costs below
// pretend the board is n x n, which shows the real difference.

// ---------------------------------------------------------------
// WAY 1 · Search for a twin of each digit     O(n^3) time, O(1) space
// ---------------------------------------------------------------
function hasTwin(board, row, col) {
  const digit = board[row][col];

  for (let i = 0; i < 9; i++) {
    // Same row, different column
    if (i !== col && board[row][i] === digit) {
      return true;
    }

    // Same column, different row
    if (i !== row && board[i][col] === digit) {
      return true;
    }
  }

  // Top-left corner of this cell's box
  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;

  for (let r = startRow; r < startRow + 3; r++) {
    for (let c = startCol; c < startCol + 3; c++) {
      const isSelf = r === row && c === col;

      if (!isSelf && board[r][c] === digit) {
        return true;
      }
    }
  }

  return false;
}

function isValidSudokuBrute(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === ".") {
        continue;
      }

      if (hasTwin(board, row, col)) {
        return false;
      }
    }
  }

  return true;
}

// ---------------------------------------------------------------
// WAY 2 · 27 Sets, one pass (write this one)  O(n^2) time, O(n^2) space
// ---------------------------------------------------------------
function isValidSudoku(board) {
  // Step 1: one memory for each row, column and box
  const rows = [];
  const cols = [];
  const boxes = [];

  for (let i = 0; i < 9; i++) {
    rows.push(new Set());
    cols.push(new Set());
    boxes.push(new Set());
  }

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const digit = board[row][col];

      // Step 2: empty cells break no rule
      if (digit === ".") {
        continue;
      }

      // Step 3: which box am I in?
      const boxRow = Math.floor(row / 3);
      const boxCol = Math.floor(col / 3);
      const box = boxRow * 3 + boxCol;
      //> row, col, digit, box, rowSet: rows[row], colSet: cols[col], boxSet: boxes[box]

      // Step 4: seen in any of my three groups?
      if (rows[row].has(digit)) {
        return false;
      }

      if (cols[col].has(digit)) {
        return false;
      }

      if (boxes[box].has(digit)) {
        return false;
      }

      // Step 5: store it in all three
      rows[row].add(digit);
      cols[col].add(digit);
      boxes[box].add(digit);
    }
  }

  return true;
}

// DRY RUN of isValidSudoku   (your own input: npm run dry 36 ...)
//   input: an 8 at (0, 0) and another at (1, 1), same box
//
//   row | col | digit | box | rowSet | colSet | boxSet
//   ----|-----|-------|-----|--------|--------|-------
//   0   | 0   | 8     | 0   | {}     | {}     | {}
//   1   | 1   | 8     | 0   | {}     | {}     | {8}
//
//   answer: false

// ---------------------------------------------------------------
// WAY 3 · One Set of labels                   O(n^2) time, O(n^2) space
// ---------------------------------------------------------------
// Put the group's name inside the key, and one Set can do the job of 27.
function isValidSudokuLabels(board) {
  const seen = new Set();

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const digit = board[row][col];

      if (digit === ".") {
        continue;
      }

      const boxRow = Math.floor(row / 3);
      const boxCol = Math.floor(col / 3);

      const rowKey = `${digit} in row ${row}`;
      const colKey = `${digit} in col ${col}`;
      const boxKey = `${digit} in box ${boxRow}-${boxCol}`;

      if (seen.has(rowKey) || seen.has(colKey) || seen.has(boxKey)) {
        return false;
      }

      seen.add(rowKey);
      seen.add(colKey);
      seen.add(boxKey);
    }
  }

  return true;
}

// ---------------------------------------------------------------
// WAY 4 · Bitmasks instead of Sets              O(n^2) time, O(n) space
// ---------------------------------------------------------------
// One number can hold nine yes/no answers: bit 5 on means "5 was seen".
//   1 << 5       a number with only bit 5 on
//   mask & bit   not 0 if that bit is already on
//   mask | bit   the mask with that bit turned on
function isValidSudokuBits(board) {
  const rows = new Array(9).fill(0);
  const cols = new Array(9).fill(0);
  const boxes = new Array(9).fill(0);

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === ".") {
        continue;
      }

      const digit = Number(board[row][col]);
      const bit = 1 << digit;
      const box = Math.floor(row / 3) * 3 + Math.floor(col / 3);

      // Everything seen in my row, column or box, combined
      const seen = rows[row] | cols[col] | boxes[box];

      if ((seen & bit) !== 0) {
        return false;
      }

      rows[row] = rows[row] | bit;
      cols[col] = cols[col] | bit;
      boxes[box] = boxes[box] | bit;
    }
  }

  return true;
}

// COMPARE (n x n board)
//   way            time     space    right when
//   find twins     O(n^3)   O(1)     you want no extra memory
//   27 Sets        O(n^2)   O(n^2)   clearest; the default answer
//   label Set      O(n^2)   O(n^2)   shortest to write
//   bitmasks       O(n^2)   O(n)     speed matters, such as inside a solver
//
// FOLLOW-UPS
//   Solve the board (LC 37)?  Same three memories, plus backtracking.
//   JS trap: new Array(9).fill(new Set()) shares ONE Set. fill(0) is safe because 0 is a value.
//
// REMEMBER
//   Several rules at once = one "seen" memory per rule, checked in the same pass.
//   brute force -> searching three groups -> "seen it here?" -> a Set per group

module.exports = {
  isValidSudokuBrute,
  isValidSudoku,
  isValidSudokuLabels,
  isValidSudokuBits,
};
