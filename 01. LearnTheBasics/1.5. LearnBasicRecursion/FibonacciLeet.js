// LeetCode 509: Fibonacci Number.
// Plain recursion is O(2^n). Memoising with a Map makes it O(n); the loop version also uses O(1) space.
function fibMemo(n, memo = new Map()) {
  if (n < 2) return n;
  if (memo.has(n)) return memo.get(n);
  const value = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  memo.set(n, value);
  return value;
}

function fib(n) {
  if (n < 2) return n;
  let [a, b] = [0, 1];
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}

module.exports = { fib, fibMemo };

// Link: https://leetcode.com/problems/fibonacci-number/
