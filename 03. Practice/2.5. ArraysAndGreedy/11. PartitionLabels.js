// LeetCode 763 · Partition Labels (Medium)
// https://leetcode.com/problems/partition-labels/
//
// 1. IN PLAIN WORDS
//   Cut the text into as many pieces as possible so that each letter appears in only one piece. Return
//   the lengths.
//
// 2. EXAMPLES
//   "ababcbacadefegdehijhklij"  -> [9, 7, 8]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each letter, searching the rest of the text for another copy of it.
//
// 4. THE PROPERTY
//   A piece can end only after the LAST copy of every letter in it. Note each letter's last position
//   once, then stretch the end of the piece while walking.

// ---------------------------------------------------------------
// WAY 1 · Search for the last copy
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function partitionBrute(text) {
  const sizes = [];
  let start = 0;

  while (start < text.length) {
    let end = start;

    for (let i = start; i <= end; i++) {
      end = Math.max(end, text.lastIndexOf(text[i])); // the slow search
    }

    sizes.push(end - start + 1);
    start = end + 1;
  }

  return sizes;
}

// ---------------------------------------------------------------
// WAY 2 · Last positions in a Map (write this one)
// time: O(n)   space: O(26)
// ---------------------------------------------------------------
function partitionLabels(text) {
  const lastPosition = new Map();

  for (let i = 0; i < text.length; i++) {
    lastPosition.set(text[i], i); // later copies overwrite earlier ones
  }

  const sizes = [];
  let start = 0;
  let end = 0;

  for (let i = 0; i < text.length; i++) {
    end = Math.max(end, lastPosition.get(text[i]));
    //> i, letter: text[i], end, sizes

    // Every letter so far is finished here
    if (i === end) {
      sizes.push(end - start + 1);
      start = i + 1;
    }
  }

  return sizes;
}

// DRY RUN of partitionLabels   (your own input: npm run dry 763 ...)
//   input: "abacdc"
//
//   i | letter | end | sizes
//   --|--------|-----|------
//   0 | a      | 2   | []
//   1 | b      | 2   | []
//   2 | a      | 2   | []
//   3 | c      | 5   | [3]
//   4 | d      | 5   | [3]
//   5 | c      | 5   | [3]
//
//   answer: [3, 3]

// COMPARE
//   way                        time     space   right when
//   Search for the last copy   O(n^2)   O(1)    say it first
//   Last positions in a Map    O(n)     O(26)   the default answer
//
// REMEMBER
//   "Last time I see this" in a Map tells you when it's safe to cut.

module.exports = { partitionBrute, partitionLabels };
