// LeetCode 125: Valid Palindrome (ignore case and non-alphanumeric characters).
// JS concept: one regex replace() does what Python's isalnum() loop does.
function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  let i = 0;
  let j = clean.length - 1;
  while (i < j) {
    if (clean[i++] !== clean[j--]) return false;
  }
  return true;
}

module.exports = { isPalindrome };

// Link: https://leetcode.com/problems/valid-palindrome/
