// Multi String Search (Hard)
// On your AlgoExpert list: number 71
//
// 1. IN PLAIN WORDS
//   For each small string, say whether it appears inside the big text. Returns a list of true/false.
//
// 2. EXAMPLES
//   "this is a big string", ["this", "yo", "is", "a", "bigger"]  -> [true, false, true, true, false]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Searching the whole text again for every small string.
//
// 4. THE PROPERTY
//   Read the text once per START position and let all the small strings walk along together.
//   A trie of the small strings makes that possible: shared beginnings are checked once.

// ---------------------------------------------------------------
// WAY 1 · Search one by one
// time: O(small strings * n * m)   space: O(1)
// ---------------------------------------------------------------
// m = length of the longest small string.
function multiSearchBrute(text, smalls) {
  const result = [];

  for (const small of smalls) {
    let found = false;

    for (let start = 0; start + small.length <= text.length; start++) {
      if (text.slice(start, start + small.length) === small) {
        found = true;
        break;
      }
    }

    result.push(found);
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Trie of the small strings (write this one)
// time: O(n * m + all small letters)   space: O(all small letters)
// ---------------------------------------------------------------
function multiSearch(text, smalls) {
  // Step 1: a trie of all the small strings
  const root = { children: new Map(), word: null };

  for (const small of smalls) {
    let node = root;

    for (const letter of small) {
      if (!node.children.has(letter)) {
        node.children.set(letter, { children: new Map(), word: null });
      }

      node = node.children.get(letter);
    }

    node.word = small;
  }

  // Step 2: from every start, walk down as long as some small string still fits
  const found = new Set();

  for (let start = 0; start < text.length; start++) {
    let node = root;

    for (let i = start; i < text.length; i++) {
      node = node.children.get(text[i]);

      if (node === undefined) {
        break; // no small string continues like this
      }

      if (node.word !== null) {
        found.add(node.word);
      }
    }
    //> start, letter: text[start], found
  }

  // Step 3: answer in the order they were asked
  const result = [];

  for (const small of smalls) {
    result.push(found.has(small));
  }

  return result;
}

// DRY RUN of multiSearch   (your own input: npm run dry multi-string-search ...)
//   input: "abcab", ["bc","ca","x"]
//
//   start | letter | found
//   ------|--------|---------
//   0     | a      | {}
//   1     | b      | {bc}
//   2     | c      | {bc, ca}
//   3     | a      | {bc, ca}
//   4     | b      | {bc, ca}
//
//   answer: [true, true, false]

// COMPARE
//   way                         time                           space                  right when
//   Search one by one           O(small strings * n * m)       O(1)                   a few small strings
//   Trie of the small strings   O(n * m + all small letters)   O(all small letters)   the default answer
//
// REMEMBER
//   One text, many patterns -> trie of patterns. Many questions about one text -> suffix trie.

module.exports = { multiSearchBrute, multiSearch };
