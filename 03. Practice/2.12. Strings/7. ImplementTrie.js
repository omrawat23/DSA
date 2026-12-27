// LeetCode 208 · Implement Trie (Prefix Tree) (Medium)
// https://leetcode.com/problems/implement-trie-prefix-tree/
//
// 1. IN PLAIN WORDS
//   insert(word), search(word) for whole words, startsWith(prefix) for beginnings.
//
// 2. EXAMPLES
//   insert("apple"): search("app") -> false, startsWith("app") -> true
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Keeping a list and checking the beginning of every word on each question.
//
// 4. THE PROPERTY
//   Words with the same beginning share a path in a tree of letters. A question then costs one step per
//   letter, however many words are stored.

// ---------------------------------------------------------------
// WAY 1 · List of words
// time: O(words * m)   space: O(letters)
// ---------------------------------------------------------------
// m = length of the word you ask about.
class WordList {
  constructor() {
    this.words = [];
  }

  insert(word) {
    this.words.push(word);
  }

  search(word) {
    return this.words.includes(word);
  }

  startsWith(prefix) {
    return this.words.some((word) => word.startsWith(prefix));
  }
}

// ---------------------------------------------------------------
// WAY 2 · Tree of letters (write this one)
// time: O(m)   space: O(letters)
// ---------------------------------------------------------------
class Trie {
  constructor() {
    this.root = { children: new Map(), isWord: false };
  }

  insert(word) {
    let node = this.root;

    for (const letter of word) {
      if (!node.children.has(letter)) {
        node.children.set(letter, { children: new Map(), isWord: false });
      }

      node = node.children.get(letter);
    }

    node.isWord = true; // a path alone doesn't mean a word ends here
  }

  // The node at the end of this path, or null
  walk(text) {
    let node = this.root;

    for (const letter of text) {
      if (!node.children.has(letter)) {
        return null;
      }

      node = node.children.get(letter);
    }
    //> path: text, wordEndsHere: node.isWord, continuesWith: [...node.children.keys()]

    return node;
  }

  search(word) {
    const node = this.walk(word);
    return node !== null && node.isWord;
  }

  startsWith(prefix) {
    return this.walk(prefix) !== null;
  }
}

// DRY RUN of Trie   (your own input: npm run dry 208 ...)
//   input: insert("apple"), search("apple"), search("app"), startsWith("app"), insert("app"),
//          search("app")
//
//   path  | wordEndsHere | continuesWith
//   ------|--------------|--------------
//   apple | true         | []
//   app   | false        | [l]
//   app   | false        | [l]
//   app   | true         | [l]

// COMPARE
//   way               time           space        right when
//   List of words     O(words * m)   O(letters)   a handful of words
//   Tree of letters   O(m)           O(letters)   the default answer
//
// REMEMBER
//   The path is the word. A flag says where a word ends.

module.exports = { WordList, Trie };
