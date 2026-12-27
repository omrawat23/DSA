// LeetCode 79 · Word Search (Medium)
// https://leetcode.com/problems/word-search/
//
// 1. IN PLAIN WORDS
//   Can the word be spelled by moving up, down, left or right, using each cell at most once?
//
// 2. EXAMPLES
//   ["ABCE", "SFCS", "ADEE"], "ABCCED"  -> true
//   the same board, "ABCB"              -> false   B would be used twice
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Copying a Set of visited cells for every step.
//
// 4. THE PROPERTY
//   Only one path is active at a time. So mark cells on the board itself, and undo the mark on the
//   way back.

// ---------------------------------------------------------------
// WAY 1 · Copy the visited cells
// time: O(cells * 3^L * L)   space: O(L^2)
// ---------------------------------------------------------------
// L = length of the word.
function wordSearchCopy(board, word) {
  function explore(row, col, index, visited) {
    const key = `${row},${col}`;
    const isOutside = row < 0 || col < 0 || row >= board.length || col >= board[0].length;

    if (isOutside || visited.has(key) || board[row][col] !== word[index]) {
      return false;
    }

    if (index === word.length - 1) {
      return true;
    }

    const longer = new Set(visited);
    longer.add(key);

    return (
      explore(row + 1, col, index + 1, longer) ||
      explore(row - 1, col, index + 1, longer) ||
      explore(row, col + 1, index + 1, longer) ||
      explore(row, col - 1, index + 1, longer)
    );
  }

  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[0].length; col++) {
      if (explore(row, col, 0, new Set())) {
        return true;
      }
    }
  }

  return false;
}

// ---------------------------------------------------------------
// WAY 2 · Mark and undo (write this one)
// time: O(cells * 3^L)   space: O(L)
// ---------------------------------------------------------------
function wordSearch(board, word) {
  function explore(row, col, index) {
    if (index === word.length) {
      return true; // every letter was found
    }

    const isOutside = row < 0 || col < 0 || row >= board.length || col >= board[0].length;

    if (isOutside || board[row][col] !== word[index]) {
      return false;
    }
    //> cell: [row, col], letter: word[index], index

    // Choose
    board[row][col] = "#";

    // Explore
    const found =
      explore(row + 1, col, index + 1) ||
      explore(row - 1, col, index + 1) ||
      explore(row, col + 1, index + 1) ||
      explore(row, col - 1, index + 1);

    // Undo
    board[row][col] = word[index];

    return found;
  }

  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[0].length; col++) {
      if (explore(row, col, 0)) {
        return true;
      }
    }
  }

  return false;
}

// DRY RUN of wordSearch   (your own input: npm run dry 79 ...)
//   input: [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCCED"
//
//   cell   | letter | index
//   -------|--------|------
//   [0, 0] | A      | 0
//   [0, 1] | B      | 1
//   [0, 2] | C      | 2
//   [1, 2] | C      | 3
//   [2, 2] | E      | 4
//   [2, 1] | D      | 5
//
//   answer: true

// COMPARE
//   way                      time                 space    right when
//   Copy the visited cells   O(cells * 3^L * L)   O(L^2)   no undo needed
//   Mark and undo            O(cells * 3^L)       O(L)     the default answer
//
// FOLLOW-UPS
//   Many words (LC 212)? See Boggle Board: a trie shares the work.
//
// REMEMBER
//   Mark, explore, unmark.

module.exports = { wordSearchCopy, wordSearch };
