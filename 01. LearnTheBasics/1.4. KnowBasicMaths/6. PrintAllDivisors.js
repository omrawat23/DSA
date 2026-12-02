// Sum of divisors of every i in 1..n.
// Naive: each d contributes d * floor(n / d), which is O(n).
// Fast: floor(n / l) takes at most 2*sqrt(n) distinct values, so sum whole ranges at once.
// JS concept: Math.floor for integer division; Numbers stay exact up to 2^53 (Number.MAX_SAFE_INTEGER).
function sumOfAllDivisorsNaive(n) {
  let ans = 0;
  for (let d = 1; d <= n; d++) ans += d * Math.floor(n / d);
  return ans;
}

function sumOfAllDivisors(n) {
  let ans = 0;
  let l = 1;
  while (l <= n) {
    const val = Math.floor(n / l);
    const r = Math.floor(n / val); // largest i with floor(n / i) === val
    ans += ((r * (r + 1)) / 2 - (l * (l - 1)) / 2) * val;
    l = r + 1;
  }
  return ans;
}

// Bonus: all divisors of a single n in O(sqrt n), in ascending order.
function printAllDivisors(n) {
  const small = [];
  const large = [];
  for (let i = 1; i * i <= n; i++) {
    if (n % i === 0) {
      small.push(i);
      if (i !== n / i) large.push(n / i);
    }
  }
  return [...small, ...large.reverse()];
}

module.exports = { sumOfAllDivisors, sumOfAllDivisorsNaive, printAllDivisors };

// Link: https://www.codingninjas.com/studio/problems/sum-of-all-divisors_8360720
