// LeetCode 7: Reverse Integer (returns 0 on 32-bit overflow).
// JS concept: there is no integer division, so use Math.trunc (rounds toward zero, works for negatives).
function reverse(x) {
  let ans = 0;
  while (x !== 0) {
    ans = ans * 10 + (x % 10);
    x = Math.trunc(x / 10);
  }
  if (ans > 2 ** 31 - 1 || ans < -(2 ** 31)) return 0;
  return ans;
}

module.exports = { reverse };

// Link: https://leetcode.com/problems/reverse-integer/
