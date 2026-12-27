// LeetCode 127 · Word Ladder (Hard)
// https://leetcode.com/problems/word-ladder/
//
// 1. IN PLAIN WORDS
//   Change one letter at a time, and every step must be a word from the list. How many words are in the
//   shortest chain from begin to end, counting both? 0 if impossible.
//
// 2. EXAMPLES
//   "hit", "cog", [hot, dot, dog, lot, log, cog]  -> 5   hit, hot, dot, dog, cog
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Comparing the current word with every word in the list: O(n) comparisons per step.
//
// 4. THE PROPERTY
//   Fewest steps with equal costs -> BFS. For the neighbours: hide one letter. "hot" and "dot" both fit
//   "*ot", so a Map from pattern to words finds them directly.

// ---------------------------------------------------------------
// WAY 1 · BFS, compare with all words
// time: O(n^2 * L)   space: O(n)
// ---------------------------------------------------------------
// n = number of words, L = length of a word.
function differByOne(a, b) {
  let differences = 0;

  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      differences++;
    }
  }

  return differences === 1;
}

function ladderBrute(begin, end, words) {
  const visited = new Set([begin]);
  let level = [begin];
  let length = 1;

  while (level.length > 0) {
    if (level.includes(end)) {
      return length;
    }

    const nextLevel = [];

    for (const word of level) {
      for (const next of words) {
        if (!visited.has(next) && differByOne(word, next)) {
          visited.add(next);
          nextLevel.push(next);
        }
      }
    }

    level = nextLevel;
    length++;
  }

  return 0;
}

// ---------------------------------------------------------------
// WAY 2 · BFS with patterns (write this one)
// time: O(n * L^2)   space: O(n * L^2)
// ---------------------------------------------------------------
function ladderLength(begin, end, words) {
  // Step 1: "*ot" -> [hot, dot, lot]
  const byPattern = new Map();

  function patternsOf(word) {
    const patterns = [];

    for (let i = 0; i < word.length; i++) {
      patterns.push(word.slice(0, i) + "*" + word.slice(i + 1));
    }

    return patterns;
  }

  for (const word of words) {
    for (const pattern of patternsOf(word)) {
      if (!byPattern.has(pattern)) {
        byPattern.set(pattern, []);
      }

      byPattern.get(pattern).push(word);
    }
  }

  // Step 2: BFS, one level per step of the chain
  const visited = new Set([begin]);
  let level = [begin];
  let length = 1;

  while (level.length > 0) {
    //> length, level
    const nextLevel = [];

    for (const word of level) {
      if (word === end) {
        return length;
      }

      for (const pattern of patternsOf(word)) {
        for (const next of byPattern.get(pattern) || []) {
          if (!visited.has(next)) {
            visited.add(next);
            nextLevel.push(next);
          }
        }

        byPattern.delete(pattern); // everyone in it is visited now, so never read it again
      }
    }

    level = nextLevel;
    length++;
  }

  return 0;
}

// DRY RUN of ladderLength   (your own input: npm run dry 127 ...)
//   input: "hit", "cog", ["hot","dot","dog","lot","log","cog"]
//
//   length | level
//   -------|-----------
//   1      | [hit]
//   2      | [hot]
//   3      | [dot, lot]
//   4      | [dog, log]
//   5      | [cog]
//
//   answer: 5

// COMPARE
//   way                           time         space        right when
//   BFS, compare with all words   O(n^2 * L)   O(n)         say it first
//   BFS with patterns             O(n * L^2)   O(n * L^2)   the default answer
//
// FOLLOW-UPS
//   Search from both ends at once and meet in the middle: far fewer words in practice.
//
// REMEMBER
//   Shortest chain -> BFS. Neighbours through a shared pattern -> Map.

module.exports = { ladderBrute, ladderLength };
