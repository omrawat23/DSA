// LeetCode 125: Valid Palindrome
// Ignoring case and anything that isn't a letter or a digit,
// does s read the same forwards and backwards?
//
// Pattern: opposite ends
//   Skip junk on each side, compare, move inward.
//   No cleaned or reversed copy of the string is needed.
//
// Keep left < right inside the skip loops too,
// or a string like ",." lets the pointers cross.

function isAlphanumeric(char) {
  const code = char.charCodeAt(0);

  const isDigit = code >= 48 && code <= 57; // '0' to '9'
  const isUpper = code >= 65 && code <= 90; // 'A' to 'Z'
  const isLower = code >= 97 && code <= 122; // 'a' to 'z'

  return isDigit || isUpper || isLower;
}

// O(n) time, O(1) space.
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

module.exports = { isPalindrome, isAlphanumeric };

// Link: https://leetcode.com/problems/valid-palindrome/description/
