// LeetCode 424 · Longest Repeating Character Replacement (Medium)
// https://leetcode.com/problems/longest-repeating-character-replacement/
//
// 1. IN PLAIN WORDS
//   You may change up to k letters. How long can a contiguous stretch of one
//   repeated letter become?
//   Traps: you don't have to use all k changes. Letters are A-Z.
//
// 2. EXAMPLES
//   "ABAB", 2     -> 4   change both As (or both Bs)
//   "AABABBA", 1  -> 4   "AABA" -> "AAAA"
//   "ABC", 0      -> 1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For every start, extend and count letters. The counts are rebuilt for each
//   start, though neighbouring windows differ by one letter.
//
// 4. THE PROPERTY
//   In a window, keep the most common letter and change all the others:
//     changes needed = window length - count of the most common letter
//   The window is valid while changes needed <= k. If a window is broken, making it
//   longer can't fix it, so shrink from the left.

// ---------------------------------------------------------------
// WAY 1 · Extend from every start             O(n^2) time, O(26) space
// ---------------------------------------------------------------
function characterReplacementBrute(s, k) {
  let best = 0;

  for (let start = 0; start < s.length; start++) {
    const count = new Map();
    let mostCommon = 0;

    for (let end = start; end < s.length; end++) {
      const oldCount = count.get(s[end]) || 0;
      const newCount = oldCount + 1;
      count.set(s[end], newCount);
      mostCommon = Math.max(mostCommon, newCount);

      const length = end - start + 1;
      const changes = length - mostCommon;

      if (changes <= k) {
        best = Math.max(best, length);
      }
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · One window per letter               O(26 * n) time, O(26) space
// ---------------------------------------------------------------
// Decide the final letter first. Then: "longest window with at most k other letters."
// The easiest version to prove correct.
function characterReplacementPerLetter(s, k) {
  const letters = new Set(s);
  let best = 0;

  for (const keep of letters) {
    let left = 0;
    let others = 0; // letters in the window that must be changed

    for (let right = 0; right < s.length; right++) {
      if (s[right] !== keep) {
        others++;
      }

      while (others > k) {
        if (s[left] !== keep) {
          others--;
        }

        left++;
      }

      best = Math.max(best, right - left + 1);
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 3 · One window, recount the maximum     O(26 * n) time, O(26) space
// ---------------------------------------------------------------
// One window for all letters. Find the true most common count when needed.
function characterReplacementRecount(s, k) {
  const count = new Map();
  let left = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    const oldCount = count.get(s[right]) || 0;
    count.set(s[right], oldCount + 1);

    while (true) {
      const length = right - left + 1;
      const mostCommon = Math.max(...count.values()); // looks at up to 26 counts
      const changes = length - mostCommon;

      if (changes <= k) {
        break; // valid again
      }

      count.set(s[left], count.get(s[left]) - 1);
      left++;
    }

    best = Math.max(best, right - left + 1);
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 4 · One window, never lower the maximum (write this one)
//                                               O(n) time, O(26) space
// ---------------------------------------------------------------
function characterReplacement(s, k) {
  // Step 1: the state: letter counts and the highest count seen in any window
  const count = new Map();
  let left = 0;
  let mostCommon = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    // Step 2: grow
    const oldCount = count.get(s[right]) || 0;
    const newCount = oldCount + 1;
    count.set(s[right], newCount);
    mostCommon = Math.max(mostCommon, newCount);

    // Step 3: too many letters to change? Drop one from the left.
    // "if" is enough: the window grew by one, so one step restores its old length
    const changes = right - left + 1 - mostCommon;

    if (changes > k) {
      count.set(s[left], count.get(s[left]) - 1);
      left++;
    }

    // Step 4: record
    best = Math.max(best, right - left + 1);
    //> right, char: s[right], mostCommon, changes, tooMany: changes > k, leftAfter: left, best
  }

  return best;
}

// DRY RUN of characterReplacement   (your own input: npm run dry 424 ...)
//   input: "AABABBA", 1
//
//   right | char | mostCommon | changes | tooMany | leftAfter | best
//   ------|------|------------|---------|---------|-----------|-----
//   0     | A    | 1          | 0       | false   | 0         | 1
//   1     | A    | 2          | 0       | false   | 0         | 2
//   2     | B    | 2          | 1       | false   | 0         | 3
//   3     | A    | 3          | 1       | false   | 0         | 4
//   4     | B    | 3          | 2       | true    | 1         | 4
//   5     | B    | 3          | 2       | true    | 2         | 4
//   6     | A    | 3          | 2       | true    | 3         | 4
//
//   answer: 4

// WHY mostCommon MAY BE OUT OF DATE
//   After shrinking, the real maximum may be lower than mostCommon. That's safe:
//   a longer answer needs a HIGHER mostCommon than any before. Until one appears the
//   window just slides at its best length, which was valid when it was reached.
//
// COMPARE
//   way               time        space   right when
//   every start       O(n^2)      O(26)   say it first
//   window per letter O(26 * n)   O(26)   you want the easy proof
//   recount maximum   O(26 * n)   O(26)   one window, nothing subtle
//   keep maximum      O(n)        O(26)   the best answer, if you can explain why it's safe
//
// FOLLOW-UPS
//   Only 0s and 1s (LC 1004)?  Way 2 with keep = "1".
//   Another idea: binary search the length, since if length L works then L - 1 works too.
//
// REMEMBER
//   changes needed = window length - most common count.
//   brute force -> re-counting letters -> broken windows only fix from the left -> window

module.exports = {
  characterReplacementBrute,
  characterReplacementPerLetter,
  characterReplacementRecount,
  characterReplacement,
};
