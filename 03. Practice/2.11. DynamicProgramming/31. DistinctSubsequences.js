// LeetCode 115 · Distinct Subsequences (Hard)
// https://leetcode.com/problems/distinct-subsequences/
//
// 1. IN PLAIN WORDS
//   In how many ways can you delete letters from s so that exactly t is left?
//
// 2. EXAMPLES
//   "rabbbit", "rabbit"  -> 3   any one of the three b's goes
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Keep or delete each letter: 2^n.
//
// 4. THE PROPERTY
//   Look at the last letters. The last letter of s can always be deleted. If it equals the last letter
//   of t, it can also be matched. ways = delete it + match it.

// ---------------------------------------------------------------
// WAY 1 · Keep or delete
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function distinctBrute(s, t) {
  if (t === "") {
    return 1; // delete the rest
  }

  if (s === "") {
    return 0;
  }

  const shorterS = s.slice(0, -1);
  let ways = distinctBrute(shorterS, t);

  if (s[s.length - 1] === t[t.length - 1]) {
    ways += distinctBrute(shorterS, t.slice(0, -1));
  }

  return ways;
}

// ---------------------------------------------------------------
// WAY 2 · One row, right to left (write this one)
// time: O(n * m)   space: O(m)
// ---------------------------------------------------------------
function numDistinct(s, t) {
  // ways[j] = ways to make the first j letters of t from the part of s read so far
  const ways = new Array(t.length + 1).fill(0);
  ways[0] = 1;

  for (const letter of s) {
    // Right to left, so ways[j - 1] doesn't include this letter yet
    for (let j = t.length; j >= 1; j--) {
      if (letter === t[j - 1]) {
        ways[j] += ways[j - 1];
      }
    }
    //> letter, ways
  }

  return ways[t.length];
}

// DRY RUN of numDistinct   (your own input: npm run dry 115 ...)
//   input: "rabbbit", "rabbit"
//
//   letter | ways
//   -------|----------------------
//   r      | [1, 1, 0, 0, 0, 0, 0]
//   a      | [1, 1, 1, 0, 0, 0, 0]
//   b      | [1, 1, 1, 1, 0, 0, 0]
//   b      | [1, 1, 1, 2, 1, 0, 0]
//   b      | [1, 1, 1, 3, 3, 0, 0]
//   i      | [1, 1, 1, 3, 3, 3, 0]
//   t      | [1, 1, 1, 3, 3, 3, 3]
//
//   answer: 3

// COMPARE
//   way                      time       space   right when
//   Keep or delete           O(2^n)     O(n)    say it first
//   One row, right to left   O(n * m)   O(m)    the default answer
//
// REMEMBER
//   Two strings, "how many ways" -> table over prefixes, add instead of max.

module.exports = { distinctBrute, numDistinct };
