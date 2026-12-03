// LeetCode 242: Valid Anagram
// Return true if t uses exactly the same characters as s, with the same counts.
//
// Chain:
//   brute force -> for each char of s, scan t for an unused copy and remove it, O(n^2)
//   bottleneck  -> the inner loop only asks "does t still have a copy of s[i]?"
//   property    -> that is a count lookup
//   fix         -> count s into a frequency object, then use the counts up with t, O(n)
//
// My mistakes (from the Gemini session):
// - Called s.sort(). Strings have no .sort(): split("") into an array first.
// - Used (a, b) => a - b on letters. "a" - "n" is NaN.
//   Plain .sort() already sorts letters.
// - Compared two arrays with ===. That checks "same object in memory",
//   not "same contents". join("") them back into strings first.
//
// Why `if (!charCount[char])` works here:
//   undefined (never seen in s) and 0 (all copies used up) are both falsy,
//   so one check catches "t has a letter s doesn't" and "t has too many of it".

// Frequency object: O(n) time, O(k) space (k = distinct characters).
// This is the version I go with.
function isAnagram(s, t) {
  if (s.length !== t.length) {
    return false; // different lengths can never be anagrams
  }

  const charCount = {};

  // Count every character of s
  for (const char of s) {
    const count = charCount[char] || 0;
    charCount[char] = count + 1;
  }

  // Use the counts up with t
  for (const char of t) {
    if (!charCount[char]) {
      return false; // missing, or already used up
    }

    charCount[char]--;
  }

  return true;
}

// Map: same idea, delete a letter when its count hits 0.
// Works for any characters (emoji, accents) with no prototype surprises.
function isAnagramMap(s, t) {
  if (s.length !== t.length) {
    return false;
  }

  const freq = new Map();

  for (const ch of s) {
    const count = freq.get(ch) || 0;
    freq.set(ch, count + 1);
  }

  for (const ch of t) {
    if (!freq.has(ch)) {
      return false;
    }

    const next = freq.get(ch) - 1;

    if (next === 0) {
      freq.delete(ch);
    } else {
      freq.set(ch, next);
    }
  }

  return freq.size === 0;
}

// Sort: my first idea, fixed. O(n log n) time, O(n) space.
function isAnagramSort(s, t) {
  if (s.length !== t.length) {
    return false;
  }

  const sCharacters = s.split("");
  sCharacters.sort();
  const sortedS = sCharacters.join("");

  const tCharacters = t.split("");
  tCharacters.sort();
  const sortedT = tCharacters.join("");

  return sortedS === sortedT;
}

module.exports = { isAnagram, isAnagramMap, isAnagramSort };

// Link: https://leetcode.com/problems/valid-anagram/description/
