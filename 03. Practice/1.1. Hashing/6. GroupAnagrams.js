// LeetCode 49 · Group Anagrams (Medium)
// https://leetcode.com/problems/group-anagrams/
// Also read: https://allahabadi.dev/blogs/dsa-interview-questions/group-anagrams-javascript/
//
// 1. IN PLAIN WORDS
//   Put words that are anagrams of each other into the same group.
//   Traps: keep duplicate words. "" is a word and gets a group. Any order is fine.
//
// 2. EXAMPLES
//   ["eat", "tea", "tan", "ate", "nat", "bat"]
//        -> [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
//   [""]        -> [[""]]
//   ["a", "a"]  -> [["a", "a"]]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Compare each word with every existing group using Valid Anagram.
//   The inner loop only answers: "which group does this word belong to?"
//
// 4. THE PROPERTY
//   "Which group?" is a lookup IF every word can name its own group.
//   Find a key that all anagrams share and nobody else has: the sorted letters,
//   or the 26 letter counts.

// ---------------------------------------------------------------
// WAY 1 · Compare with each group    O(n^2 * L log L) time, O(n * L) space
// ---------------------------------------------------------------
// n = number of words, L = longest word.
function sortLetters(word) {
  const letters = word.split("");
  letters.sort();
  return letters.join("");
}

function isSameLetters(a, b) {
  const aSorted = sortLetters(a);
  const bSorted = sortLetters(b);

  return aSorted === bSorted;
}

function groupAnagramsBrute(strs) {
  const groups = [];

  for (const word of strs) {
    let placed = false;

    // The repeated work: test this word against every group
    for (const group of groups) {
      if (isSameLetters(word, group[0])) {
        group.push(word);
        placed = true;
        break;
      }
    }

    if (!placed) {
      groups.push([word]);
    }
  }

  return groups;
}

// ---------------------------------------------------------------
// WAY 2 · Sorted letters as the key (write this one)
//                                      O(n * L log L) time, O(n * L) space
// ---------------------------------------------------------------
function groupAnagrams(strs) {
  // Step 1: key -> the words in that group
  const groups = new Map();

  for (const word of strs) {
    // Step 2: build the key. "tea" and "eat" both give "aet"
    const letters = word.split("");
    letters.sort();
    const key = letters.join("");
    //> word, key, groupsBefore: groups

    // Step 3: first word of its kind opens the group
    if (!groups.has(key)) {
      groups.set(key, []);
    }

    // Step 4: join the group
    groups.get(key).push(word);
  }

  // Step 5: only the groups, not the keys
  return [...groups.values()];
}

// DRY RUN of groupAnagrams   (your own input: npm run dry 49 ...)
//   input: ["eat","tea","tan","ate","nat","bat"]
//
//   word | key | groupsBefore
//   -----|-----|--------------------------------------
//   eat  | aet | {}
//   tea  | aet | {aet→[eat]}
//   tan  | ant | {aet→[eat, tea]}
//   ate  | aet | {aet→[eat, tea], ant→[tan]}
//   nat  | ant | {aet→[eat, tea, ate], ant→[tan]}
//   bat  | abt | {aet→[eat, tea, ate], ant→[tan, nat]}
//
//   answer: [[eat, tea, ate], [tan, nat], [bat]]

// ---------------------------------------------------------------
// WAY 3 · Letter counts as the key     O(n * L) time, O(n * L) space
// ---------------------------------------------------------------
// Counting is cheaper than sorting. Worth it when words are long. a-z only.
function groupAnagramsCount(strs) {
  const groups = new Map();
  const codeOfA = "a".charCodeAt(0);

  for (const word of strs) {
    // Step 1: count the letters
    const count = new Array(26).fill(0);

    for (let i = 0; i < word.length; i++) {
      const slot = word.charCodeAt(i) - codeOfA;
      count[slot]++;
    }

    // Step 2: the "," matters. Without it, counts 1,11 and 11,1 look the same
    const key = count.join(",");

    if (!groups.has(key)) {
      groups.set(key, []);
    }

    groups.get(key).push(word);
  }

  return [...groups.values()];
}

// COMPARE
//   way          time              space     right when
//   compare      O(n^2 * L log L)  O(n * L)  a handful of words
//   sorted key   O(n * L log L)    O(n * L)  short words, any characters
//   count key    O(n * L)          O(n * L)  long words, a-z only
//
// FOLLOW-UPS
//   Can length or a sum of letter codes be the key?  No: "ad" and "bc" have equal sums.
//   JS trap: an array can't be a Map key by content. [1] and [1] are two different keys.
//            That's why the counts are joined into a string.
//
// REMEMBER
//   To group things, invent a key that everything in a group shares.
//   brute force -> testing every group -> let the word name its group -> Map of key -> words

module.exports = { groupAnagramsBrute, groupAnagrams, groupAnagramsCount };
