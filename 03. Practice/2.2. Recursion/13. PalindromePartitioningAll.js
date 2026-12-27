// LeetCode 131 · Palindrome Partitioning (Medium)
// https://leetcode.com/problems/palindrome-partitioning/
//
// 1. IN PLAIN WORDS
//   List every way to cut the text into pieces that all read the same backwards.
//
// 2. EXAMPLES
//   "aab"  -> ["a", "a", "b"], ["aa", "b"]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying all 2^(n - 1) ways to cut, and checking the pieces only at the end.
//
// 4. THE PROPERTY
//   Choose the first piece. If it isn't a palindrome, nothing after it matters: stop there.

// ---------------------------------------------------------------
// Helpers (used by several ways)
// ---------------------------------------------------------------
function isPalindrome(text) {
  let left = 0;
  let right = text.length - 1;

  while (left < right) {
    if (text[left] !== text[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

// ---------------------------------------------------------------
// WAY 1 · Every way to cut, then check
// time: O(n * 2^n)   space: O(n) + output
// ---------------------------------------------------------------
function partitionBrute(text) {
  const result = [];

  // Each of the n - 1 gaps is cut or not
  for (let mask = 0; mask < 2 ** (text.length - 1); mask++) {
    const pieces = [];
    let start = 0;

    for (let gap = 0; gap < text.length - 1; gap++) {
      if ((mask & (1 << gap)) !== 0) {
        pieces.push(text.slice(start, gap + 1));
        start = gap + 1;
      }
    }

    pieces.push(text.slice(start));

    if (pieces.every(isPalindrome)) {
      result.push(pieces);
    }
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Choose the next piece (write this one)
// time: O(n * 2^n), usually far less   space: O(n) + output
// ---------------------------------------------------------------
function partition(text) {
  const result = [];
  const path = [];

  function explore(start) {
    if (start === text.length) {
      result.push([...path]);
      //> found: path
      return;
    }

    for (let end = start + 1; end <= text.length; end++) {
      const piece = text.slice(start, end);

      if (!isPalindrome(piece)) {
        continue;
      }

      path.push(piece);
      explore(end);
      path.pop();
    }
  }

  explore(0);

  return result;
}

// DRY RUN of partition   (your own input: npm run dry 131 ...)
//   input: "aab"
//
//   found
//   ---------
//   [a, a, b]
//   [aa, b]
//
//   answer: [[a, a, b], [aa, b]]

// COMPARE
//   way                            time                           space           right when
//   Every way to cut, then check   O(n * 2^n)                     O(n) + output   say it first
//   Choose the next piece          O(n * 2^n), usually far less   O(n) + output   the default answer
//
// FOLLOW-UPS
//   Only the smallest number of cuts (LC 132)? That's DP: see Palindrome Partitioning Min Cuts.
//
// REMEMBER
//   "List all" -> backtracking. "How few" -> DP.

module.exports = { partitionBrute, partition };
