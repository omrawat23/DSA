// LeetCode 1768 · Merge Strings Alternately (Easy)
// https://leetcode.com/problems/merge-strings-alternately/
//
// 1. IN PLAIN WORDS
//   Take letters in turn from two strings, starting with the first. Add what's left of the longer one.
//
// 2. EXAMPLES
//   "omi", "pompom123"  -> "opmoimpom123"
//   "ab", ""            -> "ab"
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Nothing is slow. The trap is stopping at the shorter string, or reading past its end.
//
// 4. THE PROPERTY
//   Both strings share one index. At each index, take from each string that still has a letter.
//
// FROM YOUR NOTION
//   your version is way 1. The expected output in your comment has a typo: it says "opmomipom123",
//   but the code correctly gives "opmoimpom123".

// ---------------------------------------------------------------
// WAY 1 · One index, up to the longer length (write this one)
// time: O(n + m)   space: O(n + m)
// ---------------------------------------------------------------
function mergeAlternately(first, second) {
  let merged = "";
  const longest = Math.max(first.length, second.length);

  for (let i = 0; i < longest; i++) {
    if (i < first.length) {
      merged += first[i];
    }

    if (i < second.length) {
      merged += second[i];
    }
    //> i, merged
  }

  return merged;
}

// DRY RUN of mergeAlternately   (your own input: npm run dry 1768 ...)
//   input: "omi", "pompom123"
//
//   i | merged
//   --|-------------
//   0 | op
//   1 | opmo
//   2 | opmoim
//   3 | opmoimp
//   4 | opmoimpo
//   5 | opmoimpom
//   6 | opmoimpom1
//   7 | opmoimpom12
//   8 | opmoimpom123
//
//   answer: opmoimpom123

// ---------------------------------------------------------------
// WAY 2 · Shared part, then leftovers
// time: O(n + m)   space: O(n + m)
// ---------------------------------------------------------------
function mergeAlternatelySlice(first, second) {
  const shared = Math.min(first.length, second.length);
  let merged = "";

  for (let i = 0; i < shared; i++) {
    merged += first[i] + second[i];
  }

  // At most one of these has anything left
  return merged + first.slice(shared) + second.slice(shared);
}

// COMPARE
//   way                                  time       space      right when
//   One index, up to the longer length   O(n + m)   O(n + m)   the default answer
//   Shared part, then leftovers          O(n + m)   O(n + m)   same shape as merging sorted arrays
//
// REMEMBER
//   Loop to the LONGER length and check each string before reading.

module.exports = { mergeAlternately, mergeAlternatelySlice };
