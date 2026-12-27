// LeetCode 76 · Minimum Window Substring (Hard)
// https://leetcode.com/problems/minimum-window-substring/
// Also read: https://allahabadi.dev/blogs/dsa-interview-questions/minimum-window-substring-javascript/
//
// 1. IN PLAIN WORDS
//   Find the shortest contiguous piece of s that contains every letter of t,
//   repeats included. None -> "".
//   Traps: t = "AA" needs two As. Extra letters are fine. Return the text.
//
// 2. EXAMPLES
//   "ADOBECODEBANC", "ABC"  -> "BANC"
//   "a", "a"                -> "a"
//   "a", "aa"               -> ""   only one a
//
// 3. WHY THE FIRST IDEA IS SLOW
//   From every start, extend until all letters are covered. The next start
//   counts nearly the same letters again.
//
// 4. THE PROPERTY
//   Covering only gets easier as the window grows. So: grow right until covered,
//   then shrink left while still covered. Neither pointer goes back.
//   "Is it covered?" must also be O(1): keep ONE number, how many letters are missing.

// Shared: letter -> how many t needs
function countLetters(text) {
  const count = new Map();

  for (const letter of text) {
    const oldCount = count.get(letter) || 0;
    count.set(letter, oldCount + 1);
  }

  return count;
}

// ---------------------------------------------------------------
// WAY 1 · Extend from every start         O(n^2) time, O(k) space
// ---------------------------------------------------------------
// k = number of different letters.
function minWindowBrute(s, t) {
  let best = "";

  for (let start = 0; start < s.length; start++) {
    const need = countLetters(t); // rebuilt for every start
    let missing = t.length;

    for (let end = start; end < s.length; end++) {
      const stillNeeded = need.get(s[end]) || 0;

      if (stillNeeded > 0) {
        need.set(s[end], stillNeeded - 1);
        missing--;
      }

      if (missing === 0) {
        const piece = s.slice(start, end + 1);

        if (best === "" || piece.length < best.length) {
          best = piece;
        }

        break; // going further only makes it longer
      }
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Window, checking every needed letter  O(k * n) time, O(k) space
// ---------------------------------------------------------------
// The window idea with the plainest possible "is it covered?" test.
function covers(have, need) {
  for (const [letter, amount] of need) {
    const current = have.get(letter) || 0;

    if (current < amount) {
      return false;
    }
  }

  return true;
}

function minWindowCheckAll(s, t) {
  const need = countLetters(t);
  const have = new Map();
  let left = 0;
  let bestStart = 0;
  let bestLength = Infinity;

  for (let right = 0; right < s.length; right++) {
    const oldCount = have.get(s[right]) || 0;
    have.set(s[right], oldCount + 1);

    while (left <= right && covers(have, need)) {
      const length = right - left + 1;

      if (length < bestLength) {
        bestLength = length;
        bestStart = left;
      }

      have.set(s[left], have.get(s[left]) - 1);
      left++;
    }
  }

  if (bestLength === Infinity) {
    return "";
  }

  return s.slice(bestStart, bestStart + bestLength);
}

// ---------------------------------------------------------------
// WAY 3 · Window + one "missing" number (write this one)
//                                          O(n + m) time, O(k) space
// ---------------------------------------------------------------
function minWindow(s, t) {
  // Step 1: what t needs. During the run:
  //   above 0 = still needed,  0 = exactly enough,  below 0 = spare copies
  const need = countLetters(t);
  let missing = t.length; // letters still to find, repeats included

  let left = 0;
  let bestStart = 0;
  let bestLength = Infinity;

  for (let right = 0; right < s.length; right++) {
    // Step 2: take in s[right]. It only helps if we still needed one
    const entering = s[right];

    if (need.has(entering)) {
      if (need.get(entering) > 0) {
        missing--;
      }

      need.set(entering, need.get(entering) - 1);
    }

    // Step 3: while everything is covered, record it and try one shorter
    while (missing === 0) {
      const length = right - left + 1;

      // Save two numbers, not the text. Slicing here would copy every time
      if (length < bestLength) {
        bestLength = length;
        bestStart = left;
      }
      //> right, left, window: s.slice(left, right + 1), length, bestLength

      // Step 4: let s[left] go. Above 0 means we just lost one we needed
      const leaving = s[left];

      if (need.has(leaving)) {
        need.set(leaving, need.get(leaving) + 1);

        if (need.get(leaving) > 0) {
          missing++;
        }
      }

      left++;
    }
  }

  if (bestLength === Infinity) {
    return "";
  }

  // Step 5: cut the text once
  return s.slice(bestStart, bestStart + bestLength);
}

// DRY RUN of minWindow   (your own input: npm run dry 76 ...)
//   input: "ADOBECODEBANC", "ABC"
//
//   right | left | window     | length | bestLength
//   ------|------|------------|--------|-----------
//   5     | 0    | ADOBEC     | 6      | 6
//   10    | 1    | DOBECODEBA | 10     | 6
//   10    | 2    | OBECODEBA  | 9      | 6
//   10    | 3    | BECODEBA   | 8      | 6
//   10    | 4    | ECODEBA    | 7      | 6
//   10    | 5    | CODEBA     | 6      | 6
//   12    | 6    | ODEBANC    | 7      | 6
//   12    | 7    | DEBANC     | 6      | 6
//   12    | 8    | EBANC      | 5      | 5
//   12    | 9    | BANC       | 4      | 4
//
//   answer: BANC

// (The table shows only the moments when the window covers t.)

// ---------------------------------------------------------------
// WAY 4 · Window over the useful letters only   O(n + m) time, O(n) space
// ---------------------------------------------------------------
// If s is long and t's letters are rare, most of s is noise. List the positions
// of useful letters first, then slide over that short list.
function minWindowFiltered(s, t) {
  const need = countLetters(t);
  const useful = []; // positions in s that hold a letter of t

  for (let i = 0; i < s.length; i++) {
    if (need.has(s[i])) {
      useful.push(i);
    }
  }

  let missing = t.length;
  let left = 0; // an index into useful, not into s
  let bestStart = 0;
  let bestLength = Infinity;

  for (let right = 0; right < useful.length; right++) {
    const entering = s[useful[right]];

    if (need.get(entering) > 0) {
      missing--;
    }

    need.set(entering, need.get(entering) - 1);

    while (missing === 0) {
      const start = useful[left];
      const end = useful[right];
      const length = end - start + 1;

      if (length < bestLength) {
        bestLength = length;
        bestStart = start;
      }

      const leaving = s[start];
      need.set(leaving, need.get(leaving) + 1);

      if (need.get(leaving) > 0) {
        missing++;
      }

      left++;
    }
  }

  if (bestLength === Infinity) {
    return "";
  }

  return s.slice(bestStart, bestStart + bestLength);
}

// COMPARE
//   way              time       space   right when
//   every start      O(n^2)     O(k)    say it first
//   check all        O(k * n)   O(k)    a correct first window
//   missing number   O(n + m)   O(k)    the default answer
//   useful only      O(n + m)   O(n)    s is huge and t's letters are rare
//
// FOLLOW-UPS
//   Why not a Set of t's letters?  It forgets repeats: t = "AA" would accept one A.
//   JS trap: slicing inside the loop copies text on every improvement.
//
// REMEMBER
//   Shortest valid window: grow until valid, shrink while valid, measure inside.
//   Squeeze "is it valid?" into one number.
//   brute force -> re-counting overlaps -> covering only grows -> window + missing

module.exports = { minWindowBrute, minWindowCheckAll, minWindow, minWindowFiltered };
