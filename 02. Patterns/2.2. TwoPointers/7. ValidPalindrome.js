// LeetCode 125: Valid Palindrome
// Ignoring case and anything that isn't a letter or a digit,
// does s read the same forwards and backwards?
//
// Pattern: opposite ends
//   Skip junk on each side, compare, move inward.
//   No cleaned or reversed copy of the string is needed.
//
// My mistakes (from the ChatGPT session):
// - Lowercased the string and compared with ==, but never skipped
//   spaces and punctuation, so "A man, a plan..." compared 'a' with ','.
// - Had no `return false` when two characters didn't match.
// - Watch out: every branch inside the loop must move a pointer or return,
//   or the loop runs forever.
//
// What !/[a-z0-9]/.test(char) means:
//   /[a-z0-9]/      -> a regex that matches one lowercase letter or digit
//   .test(char)     -> true if char matches the regex
//   !               -> flips it: true when char is NOT a letter or digit
//   /[a-z0-9]/.test(",") is false, so !/[a-z0-9]/.test(",") is true -> skip it

// Version 1 (from the ChatGPT session): regex check + continue.
// O(n) time, O(n) space for the lowercase copy.
function isPalindromeRegex(s) {
  const lower = s.toLowerCase();
  let left = 0;
  let right = lower.length - 1;

  while (left < right) {
    // Skip a junk character on the left
    if (!/[a-z0-9]/.test(lower[left])) {
      left++;
      continue; // start the next loop round straight away
    }

    // Skip a junk character on the right
    if (!/[a-z0-9]/.test(lower[right])) {
      right--;
      continue;
    }

    // Both are letters or digits: compare them
    if (lower[left] !== lower[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

// Version 2 (from the Gemini session): character codes, no copy.
function isAlphanumeric(char) {
  const code = char.charCodeAt(0);

  const isDigit = code >= 48 && code <= 57; // '0' to '9'
  const isUpper = code >= 65 && code <= 90; // 'A' to 'Z'
  const isLower = code >= 97 && code <= 122; // 'a' to 'z'

  return isDigit || isUpper || isLower;
}

// O(n) time, O(1) space.
// Keep left < right inside the skip loops too,
// or a string like ",." lets the pointers cross.
function isPalindrome(s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    // Skip junk on the left
    while (left < right && !isAlphanumeric(s[left])) {
      left++;
    }

    // Skip junk on the right
    while (left < right && !isAlphanumeric(s[right])) {
      right--;
    }

    const leftChar = s[left].toLowerCase();
    const rightChar = s[right].toLowerCase();

    if (leftChar !== rightChar) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

module.exports = { isPalindrome, isPalindromeRegex, isAlphanumeric };

// Link: https://leetcode.com/problems/valid-palindrome/description/
