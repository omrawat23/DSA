// LeetCode 9: Palindrome Number, done with math instead of strings.
// Negatives and numbers ending in 0 (except 0 itself) can never be palindromes.
function isPalindrome(x) {
  if (x < 0 || (x % 10 === 0 && x !== 0)) return false;
  let reversedHalf = 0;
  while (x > reversedHalf) {
    reversedHalf = reversedHalf * 10 + (x % 10);
    x = Math.floor(x / 10);
  }
  return x === reversedHalf || x === Math.floor(reversedHalf / 10);
}

module.exports = { isPalindrome };

// Link: https://leetcode.com/problems/palindrome-number/description/
