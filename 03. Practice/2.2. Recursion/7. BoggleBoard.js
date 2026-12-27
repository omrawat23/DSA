// LeetCode 212 · Word Search II (Boggle Board) (Hard)
// https://leetcode.com/problems/word-search-ii/
// On your AlgoExpert list: number 56
//
// 1. IN PLAIN WORDS
//   Which of the words can be spelled on the board by moving between neighbouring cells?
//   A cell can be used once per word. Neighbours are up, down, left and right.
//   (AlgoExpert also allows diagonals: add four more directions.)
//
// 2. EXAMPLES
//   board ["oaan", "etae", "ihkr", "iflv"], words oath, pea, eat, rain  -> oath, eat
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For every word, start a search from every cell. Words that begin the same way
//   repeat the same walk.
//
// 4. THE PROPERTY
//   Shared beginnings should be walked once. A trie stores words by shared prefix, so
//   one search from each cell checks all the words together.

// ---------------------------------------------------------------
// WAY 1 · Search word by word
// time: O(words * cells * 3^L)   space: O(L)
// ---------------------------------------------------------------
// L = length of the longest word.
function canSpell(board, word, row, col, index) {
  if (index === word.length) {
    return true;
  }

  const isOutside = row < 0 || col < 0 || row >= board.length || col >= board[0].length;

  if (isOutside || board[row][col] !== word[index]) {
    return false;
  }

  // Choose: hide this cell so the word can't use it twice
  const letter = board[row][col];
  board[row][col] = "#";

  // Explore
  const found =
    canSpell(board, word, row + 1, col, index + 1) ||
    canSpell(board, word, row - 1, col, index + 1) ||
    canSpell(board, word, row, col + 1, index + 1) ||
    canSpell(board, word, row, col - 1, index + 1);

  // Undo
  board[row][col] = letter;

  return found;
}

function findWordsBrute(board, words) {
  const result = new Set();

  for (const word of words) {
    for (let row = 0; row < board.length; row++) {
      for (let col = 0; col < board[0].length; col++) {
        if (canSpell(board, word, row, col, 0)) {
          result.add(word);
        }
      }
    }
  }

  return [...result];
}

// ---------------------------------------------------------------
// WAY 2 · One search with a trie (write this one)
// time: O(cells * 3^L)   space: O(letters in words)
// ---------------------------------------------------------------
function buildTrie(words) {
  const root = { children: new Map(), word: null };

  for (const word of words) {
    let node = root;

    for (const letter of word) {
      if (!node.children.has(letter)) {
        node.children.set(letter, { children: new Map(), word: null });
      }

      node = node.children.get(letter);
    }

    node.word = word; // a whole word ends here
  }

  return root;
}

function findWords(board, words) {
  const root = buildTrie(words);
  const result = [];

  function explore(row, col, parent) {
    const isOutside = row < 0 || col < 0 || row >= board.length || col >= board[0].length;

    if (isOutside) {
      return;
    }

    // Step 1: does any word continue with this letter? A hidden "#" never does
    const letter = board[row][col];
    const node = parent.children.get(letter);

    if (node === undefined) {
      return; // this one check stops the search for ALL words
    }

    // Step 2: a word ends here. Clear it, so it is reported once
    if (node.word !== null) {
      result.push(node.word);
      //> found: node.word, endsAt: [row, col]
      node.word = null;
    }

    // Step 3: choose, explore, undo
    board[row][col] = "#";
    explore(row + 1, col, node);
    explore(row - 1, col, node);
    explore(row, col + 1, node);
    explore(row, col - 1, node);
    board[row][col] = letter;
  }

  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[0].length; col++) {
      explore(row, col, root);
    }
  }

  return result;
}

// DRY RUN of findWords   (your own input: npm run dry 212 ...)
//   input: [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], ["oath","pea","eat","rain"]
//
//   found | endsAt
//   ------|-------
//   oath  | [2, 1]
//   eat   | [1, 1]
//
//   answer: [oath, eat]

// COMPARE
//   way                      time                     space                 right when
//   Search word by word      O(words * cells * 3^L)   O(L)                  a few words
//   One search with a trie   O(cells * 3^L)           O(letters in words)   the default answer
//
// REMEMBER
//   Many words, shared beginnings -> trie. Paths on a grid -> choose, explore, undo.

module.exports = { findWordsBrute, findWords };
