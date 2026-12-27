// LeetCode 242 · Valid Anagram (Easy)
// https://leetcode.com/problems/valid-anagram/
// Also read: https://allahabadi.dev/blogs/dsa-interview-questions/valid-anagram-javascript/
//
// 1. IN PLAIN WORDS
//   Can you rearrange s to get exactly t, using every letter once?
//   Traps: same letters isn't enough, the COUNTS must match ("aacc" vs "ccac").
//
// 2. EXAMPLES
//   "anagram", "nagaram"  -> true
//   "rat", "car"          -> false   t vs c
//   "a", "ab"             -> false   different lengths can't match
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each letter of s, search t for an unused copy and cross it off.
//   The inner loop only answers: "is there a copy of this letter left?"
//
// 4. THE PROPERTY
//   Order doesn't matter, only how many of each letter. "How many left?" is a
//   lookup -> a Map of counts.

// ---------------------------------------------------------------
// WAY 1 · Cross letters off                   O(n^2) time, O(n) space
// ---------------------------------------------------------------
function isAnagramBrute(s, t) {
  if (s.length !== t.length) {
    return false;
  }

  const remaining = t.split("");

  for (const letter of s) {
    const position = remaining.indexOf(letter); // a scan

    if (position === -1) {
      return false;
    }

    remaining.splice(position, 1); // cross off one copy
  }

  return true;
}

// ---------------------------------------------------------------
// WAY 2 · Sort both                      O(n log n) time, O(n) space
// ---------------------------------------------------------------
// All anagrams of a word become the same string once sorted.
function isAnagramSort(s, t) {
  if (s.length !== t.length) {
    return false;
  }

  // Strings have no sort(), so go through an array.
  // No comparator here: a - b on letters gives NaN.
  const sLetters = s.split("");
  sLetters.sort();
  const sSorted = sLetters.join("");

  const tLetters = t.split("");
  tLetters.sort();
  const tSorted = tLetters.join("");

  return sSorted === tSorted;
}

// ---------------------------------------------------------------
// WAY 3 · 26 counters                          O(n) time, O(1) space
// ---------------------------------------------------------------
// Only 26 possible letters, so an array can replace the Map. a-z only.
function isAnagramArray(s, t) {
  if (s.length !== t.length) {
    return false;
  }

  const count = new Array(26).fill(0);
  const codeOfA = "a".charCodeAt(0);

  for (let i = 0; i < s.length; i++) {
    const sSlot = s.charCodeAt(i) - codeOfA;
    const tSlot = t.charCodeAt(i) - codeOfA;

    count[sSlot]++; // s adds
    count[tSlot]--; // t takes away
  }

  // Everything must cancel out
  for (const c of count) {
    if (c !== 0) {
      return false;
    }
  }

  return true;
}

// ---------------------------------------------------------------
// WAY 4 · Map: add, then spend (write this one) O(n) time, O(k) space
// ---------------------------------------------------------------
// k = number of distinct letters.
function isAnagram(s, t) {
  // Step 1: cheap check. It also makes step 3 enough on its own
  if (s.length !== t.length) {
    return false;
  }

  // Step 2: s fills the purse
  const count = new Map();

  for (const letter of s) {
    const oldCount = count.get(letter) || 0;
    count.set(letter, oldCount + 1);
  }

  // Step 3: t spends from it
  for (const letter of t) {
    const available = count.get(letter) || 0;
    //> letter, available, countBefore: count

    if (available === 0) {
      return false; // t needs a letter that s doesn't have left
    }

    count.set(letter, available - 1);
  }

  // Step 4: equal lengths and never overspent, so everything reached 0
  return true;
}

// DRY RUN of isAnagram   (your own input: npm run dry 242 ...)
//   input: "aacc", "ccac"
//
//   letter | available | countBefore
//   -------|-----------|------------
//   c      | 2         | {a→2, c→2}
//   c      | 1         | {a→2, c→1}
//   a      | 2         | {a→2, c→0}
//   c      | 0         | {a→1, c→0}
//
//   answer: false

// COMPARE
//   way          time         space   right when
//   cross off    O(n^2)       O(n)    never; shows the waste
//   sort         O(n log n)   O(n)    shortest to explain
//   26 counters  O(n)         O(1)    the problem promises a-z
//   Map          O(n)         O(k)    any characters; exits early
//
// FOLLOW-UPS
//   Unicode?          The Map version works per character with for...of.
//   Many words?       Give each word a key and group by it (LC 49).
//   Inside a string?  Slide a window of counts (LC 567).
//   JS trap: split("") cuts an emoji in half. [...s] doesn't.
//
// REMEMBER
//   "Same things, any order" means compare counts.
//   brute force -> searching for a spare copy -> count lookup -> Map
//   Your old bug: calling .sort() on a string, and a - b on letters.

module.exports = { isAnagramBrute, isAnagramSort, isAnagramArray, isAnagram };
