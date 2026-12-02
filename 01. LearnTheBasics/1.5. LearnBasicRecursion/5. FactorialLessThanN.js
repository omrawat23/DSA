// All factorials that are <= n: 1, 2, 6, 24, ...
// JS concept: default parameters carry the recursion state without a helper function.
function factorialNumbers(n, num = 1, i = 1, result = []) {
  if (num > n) return result;
  result.push(num);
  return factorialNumbers(n, num * (i + 1), i + 1, result);
}

module.exports = { factorialNumbers };

// Link: https://www.codingninjas.com/studio/problems/factorial-numbers-not-greater-than-n_8365435
