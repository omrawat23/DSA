// LeetCode 647 · Palindromic Substrings (Medium)
// https://leetcode.com/problems/palindromic-substrings/
//
// 1. IN PLAIN WORDS
//   How many pieces of the text read the same backwards? Equal pieces at different places count apart.
//
// 2. EXAMPLES
//   "aaa"  -> 6   a, a, a, aa, aa, aaa
//   "abc"  -> 3
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Checking each of the n^2 pieces from its ends.
//
// 4. THE PROPERTY
//   Grow from the centre. Every successful step outwards is one more palindrome.

// ---------------------------------------------------------------
// WAY 1 · Check every piece
// time: O(n^3)   space: O(1)
// ---------------------------------------------------------------
function countPalindromesBrute(text) {
  let count = 0;

  for (let start = 0; start < text.length; start++) {
    for (let end = start; end < text.length; end++) {
      let left = start;
      let right = end;

      while (left < right && text[left] === text[right]) {
        left++;
        right--;
      }

      if (left >= right) {
        count++;
      }
    }
  }

  return count;
}

// ---------------------------------------------------------------
// WAY 2 · Grow from every centre (write this one)
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function countSubstrings(text) {
  let count = 0;

  function grow(left, right) {
    while (left >= 0 && right < text.length && text[left] === text[right]) {
      count++;
      //> palindrome: text.slice(left, right + 1), count
      left--;
      right++;
    }
  }

  for (let centre = 0; centre < text.length; centre++) {
    grow(centre, centre); // odd length
    grow(centre, centre + 1); // even length
  }

  return count;
}

// DRY RUN of countSubstrings   (your own input: npm run dry 647 ...)
//   input: "aaa"
//
//   palindrome | count
//   -----------|------
//   a          | 1
//   aa         | 2
//   a          | 3
//   aaa        | 4
//   aa         | 5
//   a          | 6
//
//   answer: 6

// COMPARE
//   way                      time     space   right when
//   Check every piece        O(n^3)   O(1)    say it first
//   Grow from every centre   O(n^2)   O(1)    the default answer
//
// REMEMBER
//   The same loop as Longest Palindromic Substring, counting instead of measuring.

module.exports = { countPalindromesBrute, countSubstrings };
