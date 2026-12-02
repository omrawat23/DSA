// Sum of 1..n: the recursive way, and the O(1) formula.
const sumFirstNRecursive = (n) => (n === 0 ? 0 : n + sumFirstNRecursive(n - 1));

const sumFirstN = (n) => (n * (n + 1)) / 2;

module.exports = { sumFirstN, sumFirstNRecursive };

// Link: https://www.codingninjas.com/studio/problems/sum-of-first-n-numbers_8876068
