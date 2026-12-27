// LeetCode 438 · Find All Anagrams in a String (Medium)
// https://leetcode.com/problems/find-all-anagrams-in-a-string/
//
// 1. IN PLAIN WORDS
//   Return every start index in text where the next letters are an anagram of pattern.
//
// 2. EXAMPLES
//   "cbaebabacd", "abc"  -> [0, 6]
//   "abab", "ab"         -> [0, 1, 2]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Sorting or counting every window from scratch. Neighbouring windows differ by two letters.
//
// 4. THE PROPERTY
//   All windows have the same size: one letter enters, one leaves. Keep the counts, and also
//   keep how many letters are still missing, so checking is O(1).

// ---------------------------------------------------------------
// WAY 1 · Sort every window
// time: O(n * k log k)   space: O(k)
// ---------------------------------------------------------------
// k = length of the pattern.
function sortLetters(text) {
  const letters = text.split("");
  letters.sort();

  return letters.join("");
}

function findAnagramsBrute(text, pattern) {
  const wanted = sortLetters(pattern);
  const result = [];

  for (let start = 0; start + pattern.length <= text.length; start++) {
    const piece = text.slice(start, start + pattern.length);

    if (sortLetters(piece) === wanted) {
      result.push(start);
    }
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Slide and count what's missing (write this one)
// time: O(n)   space: O(k)
// ---------------------------------------------------------------
function findAnagrams(text, pattern) {
  // need = how many more of each letter the window should have. Negative = too many
  const need = new Map();

  for (const letter of pattern) {
    const count = need.get(letter) || 0;
    need.set(letter, count + 1);
  }

  let missing = pattern.length;
  const result = [];

  for (let right = 0; right < text.length; right++) {
    // Step 1: a letter enters
    const entering = text[right];
    const enteringNeed = need.get(entering) || 0;

    if (enteringNeed > 0) {
      missing--; // it was useful
    }

    need.set(entering, enteringNeed - 1);

    // Step 2: a letter leaves once the window is too long
    const left = right - pattern.length;

    if (left >= 0) {
      const leaving = text[left];
      const leavingNeed = need.get(leaving);

      if (leavingNeed >= 0) {
        missing++; // we lost a useful one
      }

      need.set(leaving, leavingNeed + 1);
    }

    // Step 3: nothing missing means it's an anagram
    if (missing === 0) {
      result.push(left + 1);
    }
    //> right, entering, missing, result
  }

  return result;
}

// DRY RUN of findAnagrams   (your own input: npm run dry 438 ...)
//   input: "cbaebabacd", "abc"
//
//   right | entering | missing | result
//   ------|----------|---------|-------
//   0     | c        | 2       | []
//   1     | b        | 1       | []
//   2     | a        | 0       | [0]
//   3     | e        | 1       | [0]
//   4     | b        | 1       | [0]
//   5     | a        | 1       | [0]
//   6     | b        | 1       | [0]
//   7     | a        | 1       | [0]
//   8     | c        | 0       | [0, 6]
//   9     | d        | 1       | [0, 6]
//
//   answer: [0, 6]

// COMPARE
//   way                              time             space   right when
//   Sort every window                O(n * k log k)   O(k)    say it first
//   Slide and count what's missing   O(n)             O(k)    the default answer
//
// REMEMBER
//   Permutation in String (LC 567), but collect every hit in place of stopping at the first.

module.exports = { findAnagramsBrute, findAnagrams };
