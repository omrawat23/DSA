// LeetCode 3 · Longest Substring Without Repeating Characters (Medium)
// https://leetcode.com/problems/longest-substring-without-repeating-characters/
// Also read: https://allahabadi.dev/blogs/dsa-interview-questions/longest-substring-without-repeating-characters-javascript/
//
// 1. IN PLAIN WORDS
//   Length of the longest contiguous piece in which no character appears twice.
//   Traps: contiguous, so no skipping. Length, not text. "" -> 0.
//
// 2. EXAMPLES
//   "abcabcbb"  -> 3   "abc"
//   "bbbbb"     -> 1   "b"
//   "pwwkew"    -> 3   "wke"; "pwke" skips a letter, so it doesn't count
//   "abba"      -> 2   the test that breaks careless code
//
// 3. WHY THE FIRST IDEA IS SLOW
//   From every start, extend until a repeat. Going from start 0 to start 1
//   throws away the Set and re-reads almost the same letters.
//
// 4. THE PROPERTY
//   If "abca" has a repeat, everything containing it does too. So once a window
//   breaks, only moving LEFT forward can fix it, and left never goes back.
//   Two pointers that only move forward -> at most 2n steps.

// ---------------------------------------------------------------
// WAY 1 · Extend from every start     O(n * k) time, O(k) space
// ---------------------------------------------------------------
// k = number of different characters. If all are different it's O(n^2).
function lengthOfLongestSubstringBrute(s) {
  let best = 0;

  for (let start = 0; start < s.length; start++) {
    const seen = new Set(); // rebuilt from nothing every time

    for (let end = start; end < s.length; end++) {
      if (seen.has(s[end])) {
        break;
      }

      seen.add(s[end]);
      best = Math.max(best, end - start + 1);
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Window + Set (write this one first)   O(n) time, O(k) space
// ---------------------------------------------------------------
function lengthOfLongestSubstring(s) {
  // Step 1: the state of the window: which characters are inside
  const inWindow = new Set();
  let left = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    // Step 2: would s[right] break the rule? Shrink until its old copy is gone
    while (inWindow.has(s[right])) {
      inWindow.delete(s[left]);
      left++;
    }

    // Step 3: now it's safe to add
    inWindow.add(s[right]);

    // Step 4: the window is valid here, so measure it
    const length = right - left + 1;
    best = Math.max(best, length);
    //> right, char: s[right], left, inWindow, length, best
  }

  return best;
}

// DRY RUN of lengthOfLongestSubstring   (your own input: npm run dry 3 ...)
//   input: "pwwkew"
//
//   right | char | left | inWindow  | length | best
//   ------|------|------|-----------|--------|-----
//   0     | p    | 0    | {p}       | 1      | 1
//   1     | w    | 0    | {p, w}    | 2      | 2
//   2     | w    | 2    | {w}       | 1      | 2
//   3     | k    | 2    | {w, k}    | 2      | 2
//   4     | e    | 2    | {w, k, e} | 3      | 3
//   5     | w    | 3    | {k, e, w} | 3      | 3
//
//   answer: 3

// ---------------------------------------------------------------
// WAY 3 · Window + last seen index, left jumps  O(n) time, O(k) space
// ---------------------------------------------------------------
// Why walk to the old copy when a Map can remember where it is?
function lengthOfLongestSubstringJump(s) {
  const lastIndex = new Map(); // character -> where it was last seen
  let left = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];

    if (lastIndex.has(char)) {
      const afterOldCopy = lastIndex.get(char) + 1;

      // max matters: the old copy may already be outside the window.
      // In "abba" the last a would drag left from 2 back to 1
      left = Math.max(left, afterOldCopy);
    }

    lastIndex.set(char, right);
    best = Math.max(best, right - left + 1);
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 4 · Same, with an array of 128 slots      O(n) time, O(1) space
// ---------------------------------------------------------------
// Plain ASCII text has 128 characters, so the code can be the index. ASCII only.
function lengthOfLongestSubstringAscii(s) {
  // Store "index + 1", so 0 can mean "never seen"
  const nextStart = new Array(128).fill(0);
  let left = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    const code = s.charCodeAt(right);

    left = Math.max(left, nextStart[code]);
    nextStart[code] = right + 1;

    best = Math.max(best, right - left + 1);
  }

  return best;
}

// COMPARE
//   way              time       space   right when
//   every start      O(n * k)   O(k)    say it first
//   window + Set     O(n)       O(k)    clearest, and the shape fits every window problem
//   window + Map     O(n)       O(k)    left jumps, so each letter is handled once
//   128 slots        O(n)       O(1)    ASCII is promised
//
// FOLLOW-UPS
//   Return the text?          Save bestStart when best improves, slice once at the end.
//   At most k distinct (340)? Map of counts; shrink while its size is above k.
//
// REMEMBER
//   Grow right. While the rule is broken, shrink left. Measure when valid.
//   brute force -> rebuilding the Set -> a broken window only fixes from the left -> window

module.exports = {
  lengthOfLongestSubstringBrute,
  lengthOfLongestSubstring,
  lengthOfLongestSubstringJump,
  lengthOfLongestSubstringAscii,
};
