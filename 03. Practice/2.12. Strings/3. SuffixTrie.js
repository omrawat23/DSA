// Suffix Trie Construction (Medium)
// On your AlgoExpert list: number 40
//
// 1. IN PLAIN WORDS
//   From one text, build a structure whose contains(word) says whether word is a SUFFIX of it.
//
// 2. EXAMPLES
//   "babc": contains("abc") -> true, contains("ab") -> false (inside, but not at the end)
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Comparing word with each of the n suffixes on every question.
//
// 4. THE PROPERTY
//   Many suffixes begin the same way. Store letters in a tree and share the beginnings: then a
//   question just walks down, one step per letter.

// ---------------------------------------------------------------
// WAY 1 · List of suffixes
// time: build O(n^2), contains O(n * m)   space: O(n^2)
// ---------------------------------------------------------------
class SuffixList {
  constructor(text) {
    this.suffixes = [];

    for (let start = 0; start < text.length; start++) {
      this.suffixes.push(text.slice(start));
    }
  }

  contains(word) {
    return this.suffixes.includes(word);
  }
}

// ---------------------------------------------------------------
// WAY 2 · Trie (write this one)
// time: build O(n^2), contains O(m)   space: O(n^2)
// ---------------------------------------------------------------
class SuffixTrie {
  constructor(text) {
    this.root = new Map();

    for (let start = 0; start < text.length; start++) {
      this.add(text, start);
      //> added: text.slice(start), firstLetters: [...this.root.keys()]
    }
  }

  add(text, start) {
    let node = this.root;

    for (let i = start; i < text.length; i++) {
      const letter = text[i];

      if (!node.has(letter)) {
        node.set(letter, new Map());
      }

      node = node.get(letter);
    }

    node.set("*", true); // a suffix ends here
  }

  contains(word) {
    let node = this.root;

    for (const letter of word) {
      if (!node.has(letter)) {
        return false;
      }

      node = node.get(letter);
    }

    return node.has("*");
  }
}

// DRY RUN of SuffixTrie   (your own input: npm run dry suffix-trie ...)
//   input: start with "babc", then contains("abc"), contains("ab"), contains("babc"), contains("c"),
//          contains("x")
//
//   added | firstLetters
//   ------|-------------
//   babc  | [b]
//   abc   | [b, a]
//   bc    | [b, a]
//   c     | [b, a, c]

// COMPARE
//   way                time                              space    right when
//   List of suffixes   build O(n^2), contains O(n * m)   O(n^2)   seeing the idea
//   Trie               build O(n^2), contains O(m)       O(n^2)   many questions about one text
//
// FOLLOW-UPS
//   Any substring instead of a suffix? Skip the "*" check: every path from the root is a substring.
//
// REMEMBER
//   Words with shared beginnings -> trie. Mark where a word ends.

module.exports = { SuffixList, SuffixTrie };
