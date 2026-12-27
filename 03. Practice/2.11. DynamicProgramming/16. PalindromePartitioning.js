// LeetCode 132 · Palindrome Partitioning Min Cuts (Hard)
// https://leetcode.com/problems/palindrome-partitioning-ii/
// On your AlgoExpert list: number 76
//
// 1. IN PLAIN WORDS
//   Cut the string into pieces that all read the same backwards. What's the fewest cuts?
//
// 2. EXAMPLES
//   "aab"        -> 1   aa|b
//   "noonabbad"  -> 2   noon|abba|d
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Try every first piece, recurse on the rest, and check each piece letter by letter. Both
//   the rest and the checks repeat.
//
// 4. THE PROPERTY
//   Two layers: 1) a piece is a palindrome if its ends match and its inside is one, so the
//   checks can be stored. 2) fewest cuts for a prefix = try every last piece (Numbers in Pi).

// ---------------------------------------------------------------
// WAY 1 · Every first piece
// time: O(n * 2^n)   space: O(n)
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

function minCutBrute(text) {
  if (isPalindrome(text)) {
    return 0;
  }

  let best = Infinity;

  for (let end = 1; end < text.length; end++) {
    if (isPalindrome(text.slice(0, end))) {
      best = Math.min(best, 1 + minCutBrute(text.slice(end)));
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Two tables (write this one)
// time: O(n^2)   space: O(n^2)
// ---------------------------------------------------------------
function minCut(text) {
  const n = text.length;

  // isPal[start][end] = is that piece a palindrome?
  const isPal = [];

  for (let i = 0; i < n; i++) {
    isPal.push(new Array(n).fill(false));
  }

  const cuts = []; // cuts[end] = fewest cuts for text[0..end]

  for (let end = 0; end < n; end++) {
    let best = Infinity;

    for (let start = 0; start <= end; start++) {
      // Up to 3 letters with equal ends is always one. Otherwise ask the inside
      const endsMatch = text[start] === text[end];
      const insideOk = end - start <= 2 || isPal[start + 1][end - 1];

      if (!endsMatch || !insideOk) {
        continue;
      }

      isPal[start][end] = true;

      if (start === 0) {
        best = 0; // the whole prefix is a palindrome
      } else {
        best = Math.min(best, cuts[start - 1] + 1);
      }
    }

    cuts.push(best);
    //> prefix: text.slice(0, end + 1), cuts: best
  }

  return cuts[n - 1];
}

// DRY RUN of minCut   (your own input: npm run dry 132 ...)
//   input: "noonabbad"
//
//   prefix    | cuts
//   ----------|-----
//   n         | 0
//   no        | 1
//   noo       | 1
//   noon      | 0
//   noona     | 1
//   noonab    | 2
//   noonabb   | 2
//   noonabba  | 1
//   noonabbad | 2
//
//   answer: 2

// ---------------------------------------------------------------
// WAY 3 · Grow from every centre
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function minCutCentres(text) {
  const n = text.length;
  const cuts = []; // cuts[i] = fewest cuts for the first i letters

  for (let i = 0; i <= n; i++) {
    cuts.push(i - 1); // the worst case: single letters. cuts[0] = -1 makes the sum work
  }

  function grow(left, right) {
    while (left >= 0 && right < n && text[left] === text[right]) {
      cuts[right + 1] = Math.min(cuts[right + 1], cuts[left] + 1);
      left--;
      right++;
    }
  }

  for (let centre = 0; centre < n; centre++) {
    grow(centre, centre); // odd length
    grow(centre, centre + 1); // even length
  }

  return cuts[n];
}

// COMPARE
//   way                      time         space    right when
//   Every first piece        O(n * 2^n)   O(n)     say it first
//   Two tables               O(n^2)       O(n^2)   the default answer
//   Grow from every centre   O(n^2)       O(n)     less memory
//
// REMEMBER
//   When a DP step is slow because of a repeated check, give the check its own table.

module.exports = { minCutBrute, minCut, minCutCentres };
