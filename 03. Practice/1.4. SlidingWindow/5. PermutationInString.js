// LeetCode 567 · Permutation in String (Medium)
// https://leetcode.com/problems/permutation-in-string/
//
// 1. IN PLAIN WORDS
//   Does s2 contain some rearrangement of s1 as a contiguous piece?
//   Traps: s1 is the one being rearranged. s1 longer than s2 -> false. Letters a-z.
//
// 2. EXAMPLES
//   "ab", "eidbaooo"  -> true    "ba"
//   "ab", "eidboaoo"  -> false   b and a are never side by side
//   "abc", "ab"       -> false   too short
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Take every piece of s2 with s1's length and run Valid Anagram on it.
//   Neighbouring pieces share all but two letters, yet each is counted from zero.
//
// 4. THE PROPERTY
//   A rearrangement has the same length and the same letter counts.
//   So the window has a FIXED size: each step adds one letter and removes one.

// ---------------------------------------------------------------
// WAY 1 · Sort every piece         O(n * m log m) time, O(m) space
// ---------------------------------------------------------------
// m = length of s1, n = length of s2.
function sortLetters(text) {
  const letters = text.split("");
  letters.sort();
  return letters.join("");
}

function checkInclusionBrute(s1, s2) {
  const wanted = sortLetters(s1);

  for (let start = 0; start + s1.length <= s2.length; start++) {
    const piece = s2.slice(start, start + s1.length);

    if (sortLetters(piece) === wanted) {
      return true;
    }
  }

  return false;
}

// ---------------------------------------------------------------
// WAY 2 · Fixed window, compare 26 counts     O(26 * n) time, O(26) space
// ---------------------------------------------------------------
function letterSlot(text, index) {
  return text.charCodeAt(index) - "a".charCodeAt(0);
}

function sameCounts(a, b) {
  for (let i = 0; i < 26; i++) {
    if (a[i] !== b[i]) {
      return false;
    }
  }

  return true;
}

function checkInclusionCompare(s1, s2) {
  const need = new Array(26).fill(0);
  const have = new Array(26).fill(0);

  for (let i = 0; i < s1.length; i++) {
    need[letterSlot(s1, i)]++;
  }

  for (let right = 0; right < s2.length; right++) {
    // Step 1: the new letter enters
    have[letterSlot(s2, right)]++;

    // Step 2: once the window is too long, the oldest letter leaves
    if (right >= s1.length) {
      have[letterSlot(s2, right - s1.length)]--;
    }

    // Step 3: compare
    if (sameCounts(need, have)) {
      return true;
    }
  }

  return false;
}

// ---------------------------------------------------------------
// WAY 3 · Fixed window, count the matches      O(n) time, O(26) space
// ---------------------------------------------------------------
// One step changes two counts, so why compare all 26? Track how many of the
// 26 letters currently agree, and look only at the ones that changed.
function checkInclusionMatches(s1, s2) {
  if (s1.length > s2.length) {
    return false;
  }

  // diff = have - need. A letter agrees when its diff is 0
  const diff = new Array(26).fill(0);

  for (let i = 0; i < s1.length; i++) {
    diff[letterSlot(s1, i)]--;
    diff[letterSlot(s2, i)]++;
  }

  let matches = 0;

  for (const d of diff) {
    if (d === 0) {
      matches++;
    }
  }

  for (let right = s1.length; right < s2.length; right++) {
    if (matches === 26) {
      return true;
    }

    // A letter enters
    const entering = letterSlot(s2, right);
    diff[entering]++;

    if (diff[entering] === 0) {
      matches++; // it just became right
    } else if (diff[entering] === 1) {
      matches--; // it was right, now one too many
    }

    // A letter leaves
    const leaving = letterSlot(s2, right - s1.length);
    diff[leaving]--;

    if (diff[leaving] === 0) {
      matches++;
    } else if (diff[leaving] === -1) {
      matches--; // it was right, now one too few
    }
  }

  return matches === 26; // the last window
}

// ---------------------------------------------------------------
// WAY 4 · Spend letters, shrink when overspent (write this one)
//                                               O(n) time, O(26) space
// ---------------------------------------------------------------
// Keep the window free of extra letters. If it ever reaches s1's length with
// nothing extra, it must be a rearrangement.
function checkInclusion(s1, s2) {
  // Step 1: the purse: how many of each letter we may still use
  const remaining = new Map();

  for (const letter of s1) {
    const oldCount = remaining.get(letter) || 0;
    remaining.set(letter, oldCount + 1);
  }

  let left = 0;

  for (let right = 0; right < s2.length; right++) {
    // Step 2: spend the new letter. It may go below 0
    const letter = s2[right];
    const oldCount = remaining.get(letter) || 0;
    remaining.set(letter, oldCount - 1);

    // Step 3: overspent? Give letters back from the left until it's fixed
    while (remaining.get(letter) < 0) {
      const returned = s2[left];
      remaining.set(returned, remaining.get(returned) + 1);
      left++;
    }

    const length = right - left + 1;
    //> right, letter, left, window: s2.slice(left, right + 1), length

    // Step 4: full length and nothing extra
    if (length === s1.length) {
      return true;
    }
  }

  return false;
}

// DRY RUN of checkInclusion   (your own input: npm run dry 567 ...)
//   input: "ab", "eidbaooo"
//
//   right | letter | left | window | length
//   ------|--------|------|--------|-------
//   0     | e      | 1    | ""     | 0
//   1     | i      | 2    | ""     | 0
//   2     | d      | 3    | ""     | 0
//   3     | b      | 3    | b      | 1
//   4     | a      | 3    | ba     | 2
//
//   answer: true

// COMPARE
//   way              time             space   right when
//   sort pieces      O(n * m log m)   O(m)    say it first
//   compare counts   O(26 * n)        O(26)   simplest good answer
//   count matches    O(n)             O(26)   asked to remove the factor 26
//   spend letters    O(n)             O(26)   short, works with any characters
//
// FOLLOW-UPS
//   All positions (LC 438)?     Same window; push left instead of returning.
//   Extra letters allowed?      That's Minimum Window Substring (LC 76).
//
// REMEMBER
//   Rearrangement = same length + same counts = a window of fixed size.
//   brute force -> re-counting every piece -> pieces differ by two letters -> window

module.exports = {
  checkInclusionBrute,
  checkInclusionCompare,
  checkInclusionMatches,
  checkInclusion,
};
