// LeetCode 125 · Valid Palindrome (Easy)
// https://leetcode.com/problems/valid-palindrome/
// Also read: https://allahabadi.dev/blogs/dsa-interview-questions/valid-palindrome-javascript/
//
// 1. IN PLAIN WORDS
//   Ignore case and everything that isn't a letter or digit.
//   Does the rest read the same backwards?
//   Traps: digits count ("0P" is false). Nothing left after cleaning -> true.
//
// 2. EXAMPLES
//   "A man, a plan, a canal: Panama"  -> true
//   "race a car"                      -> false   raceacar
//   " "                               -> true    empty reads the same both ways
//
// 3. WHAT THE FIRST IDEA WASTES
//   Clean the string, build a reversed copy, compare. Time is already O(n).
//   The waste is memory: copies made only to answer
//   "does the first match the last, the second match the second last...?"
//
// 4. THE PROPERTY
//   A palindrome is matching pairs from the outside in. Two positions can point
//   at each pair, so no copy is needed.

// ---------------------------------------------------------------
// WAY 1 · Clean, reverse, compare              O(n) time, O(n) space
// ---------------------------------------------------------------
function isPalindromeReverse(s) {
  // Step 1: keep only a-z and 0-9
  const lower = s.toLowerCase();
  const cleaned = lower.replace(/[^a-z0-9]/g, "");

  // Step 2: strings can't be reversed directly, so go through an array
  const letters = cleaned.split("");
  letters.reverse();
  const reversed = letters.join("");

  return cleaned === reversed;
}

// ---------------------------------------------------------------
// WAY 2 · Clean, then two pointers             O(n) time, O(n) space
// ---------------------------------------------------------------
function isPalindromeClean(s) {
  const lower = s.toLowerCase();
  const cleaned = lower.replace(/[^a-z0-9]/g, "");

  let left = 0;
  let right = cleaned.length - 1;

  while (left < right) {
    if (cleaned[left] !== cleaned[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

// ---------------------------------------------------------------
// WAY 3 · Two pointers in place (write this one) O(n) time, O(1) space
// ---------------------------------------------------------------
function isLetterOrDigit(char) {
  const isDigit = char >= "0" && char <= "9";
  const isLower = char >= "a" && char <= "z";
  const isUpper = char >= "A" && char <= "Z";

  return isDigit || isLower || isUpper;
}

function isPalindrome(s) {
  // Step 1: one pointer at each end
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    // Step 2: walk past anything we must ignore.
    // left < right stops us running off the end of "...."
    while (left < right && !isLetterOrDigit(s[left])) {
      left++;
    }

    while (left < right && !isLetterOrDigit(s[right])) {
      right--;
    }

    // Step 3: compare this pair, ignoring case
    const leftChar = s[left].toLowerCase();
    const rightChar = s[right].toLowerCase();
    //> left, right, leftChar, rightChar, same: leftChar === rightChar

    if (leftChar !== rightChar) {
      return false; // one bad pair is enough
    }

    // Step 4: this pair is settled, move inward
    left++;
    right--;
  }

  return true;
}

// DRY RUN of isPalindrome   (your own input: npm run dry 125 ...)
//   input: "No, on!"
//
//   left | right | leftChar | rightChar | same
//   -----|-------|----------|-----------|-----
//   0    | 5     | n        | n         | true
//   1    | 4     | o        | o         | true
//   3    | 3     |          |           | true
//
//   answer: true

// COMPARE
//   way               time   space   right when
//   reverse           O(n)   O(n)    quick script, readable
//   clean + pointers  O(n)   O(n)    a stepping stone
//   in place          O(n)   O(1)    the interview answer
//
// FOLLOW-UPS
//   May delete one letter (LC 680)?  At the first mismatch, try skipping left or skipping right.
//   Accents and other scripts?       Test letters with /[\p{L}\p{N}]/u.
//
// REMEMBER
//   Compare from the outside in; guard the skip loops with left < right.
//   reverse a copy -> spare memory -> pairs from both ends -> two pointers
//   Your old bug: comparing before skipping spaces and punctuation.

module.exports = { isPalindromeReverse, isPalindromeClean, isPalindrome };
