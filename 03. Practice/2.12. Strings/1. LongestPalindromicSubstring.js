// LeetCode 5 · Longest Palindromic Substring (Medium)
// https://leetcode.com/problems/longest-palindromic-substring/
// On your AlgoExpert list: number 38
//
// 1. IN PLAIN WORDS
//   Find the longest contiguous piece that reads the same backwards. On a tie, any one.
//
// 2. EXAMPLES
//   "babad"  -> "bab" (or "aba")
//   "cbbd"   -> "bb"
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Checking every piece from its ends inwards re-checks the same middles.
//
// 4. THE PROPERTY
//   A palindrome is built from its CENTRE outwards. There are only 2n - 1 centres: each letter,
//   and each gap between two letters.

// ---------------------------------------------------------------
// WAY 1 · Check every piece
// time: O(n^3)   space: O(n)
// ---------------------------------------------------------------
function longestPalindromeBrute(text) {
  let best = "";

  for (let start = 0; start < text.length; start++) {
    for (let end = start + 1; end <= text.length; end++) {
      const piece = text.slice(start, end);
      const reversed = [...piece].reverse().join("");

      if (piece === reversed && piece.length > best.length) {
        best = piece;
      }
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Table of smaller pieces
// time: O(n^2)   space: O(n^2)
// ---------------------------------------------------------------
function longestPalindromeTable(text) {
  const n = text.length;
  const isPal = [];

  for (let i = 0; i < n; i++) {
    isPal.push(new Array(n).fill(false));
  }

  let bestStart = 0;
  let bestLength = 0;

  // Start from the back, so the inside (start + 1) is known already
  for (let start = n - 1; start >= 0; start--) {
    for (let end = start; end < n; end++) {
      const insideOk = end - start <= 2 || isPal[start + 1][end - 1];
      isPal[start][end] = text[start] === text[end] && insideOk;

      const length = end - start + 1;

      if (isPal[start][end] && length > bestLength) {
        bestLength = length;
        bestStart = start;
      }
    }
  }

  return text.slice(bestStart, bestStart + bestLength);
}

// ---------------------------------------------------------------
// WAY 3 · Grow from every centre (write this one)
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function longestPalindrome(text) {
  let bestStart = 0;
  let bestLength = 0;

  function grow(left, right) {
    // Widen while both ends match
    while (left >= 0 && right < text.length && text[left] === text[right]) {
      left--;
      right++;
    }

    // The loop went one step too far on both sides
    const start = left + 1;
    const length = right - left - 1;
    //> start, piece: text.slice(start, start + length), bestSoFar: Math.max(bestLength, length)

    if (length > bestLength) {
      bestLength = length;
      bestStart = start;
    }
  }

  for (let centre = 0; centre < text.length; centre++) {
    grow(centre, centre); // a letter in the middle
    grow(centre, centre + 1); // a gap in the middle
  }

  return text.slice(bestStart, bestStart + bestLength);
}

// DRY RUN of longestPalindrome   (your own input: npm run dry 5 ...)
//   input: "cbbd"
//
//   start | piece | bestSoFar
//   ------|-------|----------
//   0     | c     | 1
//   1     | ""    | 1
//   1     | b     | 1
//   1     | bb    | 2
//   2     | b     | 2
//   3     | ""    | 2
//   3     | d     | 2
//   4     | ""    | 2
//
//   answer: bb

// COMPARE
//   way                       time     space    right when
//   Check every piece         O(n^3)   O(n)     say it first
//   Table of smaller pieces   O(n^2)   O(n^2)   you need all the palindromes
//   Grow from every centre    O(n^2)   O(1)     the default answer
//
// REMEMBER
//   Palindromes grow from the centre. Don't forget the even-length ones.

module.exports = { longestPalindromeBrute, longestPalindromeTable, longestPalindrome };
