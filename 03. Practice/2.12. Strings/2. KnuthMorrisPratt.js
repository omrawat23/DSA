// LeetCode 28 · Find a String Inside Another (KMP) (Easy)
// https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/
// On your AlgoExpert list: number 78
//
// 1. IN PLAIN WORDS
//   Return the index where needle first appears in text, or -1.
//
// 2. EXAMPLES
//   "sadbutsad", "sad"  -> 0
//   "aaab", "aab"       -> 1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Try every start and compare letter by letter. After a mismatch we go back and re-read
//   letters we already know: O(n * m).
//
// 4. THE PROPERTY
//   After matching "abab" and then failing, we KNOW the last letters were "abab". Its end "ab"
//   is also its beginning, so 2 letters already match for the next attempt. Work out that
//   number for each prefix of the needle once, and text is read only forwards.
//
// FROM YOUR NOTION
//   this covers the naive search and KMP parts of your Searching page. Your naive code is right,
//   but its comment says 1 for "lorie loled" and "lol", and the table below it says 2. The real
//   answer is 1: position 8 reads "led", not "lol".

// ---------------------------------------------------------------
// WAY 1 · Try every start
// time: O(n * m)   space: O(1)
// ---------------------------------------------------------------
function findBrute(text, needle) {
  for (let start = 0; start + needle.length <= text.length; start++) {
    let matched = 0;

    while (matched < needle.length && text[start + matched] === needle[matched]) {
      matched++;
    }

    if (matched === needle.length) {
      return start;
    }
  }

  return -1;
}

// ---------------------------------------------------------------
// WAY 2 · KMP (write this one)
// time: O(n + m)   space: O(m)
// ---------------------------------------------------------------
// overlap[i] = for needle[0..i]: how many letters at its end are also its beginning
function buildOverlap(needle) {
  const overlap = [0];
  let matched = 0;

  for (let i = 1; i < needle.length; i++) {
    // Mismatch: fall back to the next shorter overlap
    while (matched > 0 && needle[i] !== needle[matched]) {
      matched = overlap[matched - 1];
    }

    if (needle[i] === needle[matched]) {
      matched++;
    }

    overlap.push(matched);
  }

  return overlap;
}

function findKmp(text, needle) {
  const overlap = buildOverlap(needle);
  let matched = 0; // how much of the needle matches right now

  // i never goes back
  for (let i = 0; i < text.length; i++) {
    while (matched > 0 && text[i] !== needle[matched]) {
      matched = overlap[matched - 1]; // keep what still fits
    }

    if (text[i] === needle[matched]) {
      matched++;
    }
    //> i, letter: text[i], matched, overlap

    if (matched === needle.length) {
      return i - needle.length + 1;
    }
  }

  return -1;
}

// DRY RUN of findKmp   (your own input: npm run dry 28 ...)
//   input: "ababcababd", "ababd"
//
//   i | letter | matched | overlap
//   --|--------|---------|----------------
//   0 | a      | 1       | [0, 0, 1, 2, 0]
//   1 | b      | 2       | [0, 0, 1, 2, 0]
//   2 | a      | 3       | [0, 0, 1, 2, 0]
//   3 | b      | 4       | [0, 0, 1, 2, 0]
//   4 | c      | 0       | [0, 0, 1, 2, 0]
//   5 | a      | 1       | [0, 0, 1, 2, 0]
//   6 | b      | 2       | [0, 0, 1, 2, 0]
//   7 | a      | 3       | [0, 0, 1, 2, 0]
//   8 | b      | 4       | [0, 0, 1, 2, 0]
//   9 | d      | 5       | [0, 0, 1, 2, 0]
//
//   answer: 5

// COMPARE
//   way               time       space   right when
//   Try every start   O(n * m)   O(1)    short texts
//   KMP               O(n + m)   O(m)    long texts, repetitive patterns
//
// FOLLOW-UPS
//   Count all matches, as on your page? Don't return: add 1 and set matched = overlap[matched - 1].
//
// REMEMBER
//   Don't forget what you've already read. The overlap table is that memory.

module.exports = { findBrute, findKmp };
