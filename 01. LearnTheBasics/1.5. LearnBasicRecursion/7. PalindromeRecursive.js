// Palindrome check with recursion: compare the two ends, then move inward.
function isPalindrome(str, i = 0) {
  if (i >= Math.floor(str.length / 2)) return true;
  if (str[i] !== str[str.length - 1 - i]) return false;
  return isPalindrome(str, i + 1);
}

module.exports = { isPalindrome };

// Link: https://www.codingninjas.com/studio/problems/check-palindrome-recursive_624386
