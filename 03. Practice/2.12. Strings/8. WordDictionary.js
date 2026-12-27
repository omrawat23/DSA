// LeetCode 211 · Design Add and Search Words (Medium)
// https://leetcode.com/problems/design-add-and-search-words-data-structure/
//
// 1. IN PLAIN WORDS
//   addWord(word), and search(pattern), where "." stands for any single letter.
//
// 2. EXAMPLES
//   addWord("bad"): search("b.d") -> true, search("b..") -> true, search("ba") -> false
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Comparing the pattern with every stored word.
//
// 4. THE PROPERTY
//   A trie follows one path per letter. At a "." we don't know the letter, so try every child:
//   a small backtracking search inside the trie.

// ---------------------------------------------------------------
// WAY 1 · Compare with every word
// time: O(words * m)   space: O(letters)
// ---------------------------------------------------------------
// m = length of the pattern.
class WordListSearch {
  constructor() {
    this.words = [];
  }

  addWord(word) {
    this.words.push(word);
  }

  search(pattern) {
    return this.words.some((word) => {
      if (word.length !== pattern.length) {
        return false;
      }

      for (let i = 0; i < word.length; i++) {
        if (pattern[i] !== "." && pattern[i] !== word[i]) {
          return false;
        }
      }

      return true;
    });
  }
}

// ---------------------------------------------------------------
// WAY 2 · Trie + try all at a dot (write this one)
// time: O(m) without dots   space: O(letters)
// ---------------------------------------------------------------
class WordDictionary {
  constructor() {
    this.root = { children: new Map(), isWord: false };
  }

  addWord(word) {
    let node = this.root;

    for (const letter of word) {
      if (!node.children.has(letter)) {
        node.children.set(letter, { children: new Map(), isWord: false });
      }

      node = node.children.get(letter);
    }

    node.isWord = true;
  }

  search(pattern) {
    function matches(node, index) {
      if (index === pattern.length) {
        return node.isWord;
      }

      const letter = pattern[index];
      //> pattern, index, letter, choices: [...node.children.keys()]

      // Any letter will do: one good branch is enough
      if (letter === ".") {
        for (const child of node.children.values()) {
          if (matches(child, index + 1)) {
            return true;
          }
        }

        return false;
      }

      if (!node.children.has(letter)) {
        return false;
      }

      return matches(node.children.get(letter), index + 1);
    }

    return matches(this.root, 0);
  }
}

// DRY RUN of WordDictionary   (your own input: npm run dry 211 ...)
//   input: addWord("bad"), search("b.d"), search("b.."), search("ba"), search(".ad"), search("..."),
//          search("....")
//
//   pattern | index | letter | choices
//   --------|-------|--------|--------
//   b.d     | 0     | b      | [b]
//   b.d     | 1     | .      | [a]
//   b.d     | 2     | d      | [d]
//   b..     | 0     | b      | [b]
//   b..     | 1     | .      | [a]
//   b..     | 2     | .      | [d]
//   ba      | 0     | b      | [b]
//   ba      | 1     | a      | [a]
//   .ad     | 0     | .      | [b]
//   .ad     | 1     | a      | [a]
//   .ad     | 2     | d      | [d]
//   ...     | 0     | .      | [b]
//   ...     | 1     | .      | [a]
//   ...     | 2     | .      | [d]
//   ....    | 0     | .      | [b]
//   ....    | 1     | .      | [a]
//   ....    | 2     | .      | [d]
//   ....    | 3     | .      | []

// COMPARE
//   way                       time                space        right when
//   Compare with every word   O(words * m)        O(letters)   a few words
//   Trie + try all at a dot   O(m) without dots   O(letters)   the default answer
//
// REMEMBER
//   Known letter -> one step. Unknown letter -> try them all.

module.exports = { WordListSearch, WordDictionary };
