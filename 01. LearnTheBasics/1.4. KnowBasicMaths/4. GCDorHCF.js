// GCD / HCF with the Euclidean algorithm, plus LCM from it.
// JS concept: array destructuring swaps values in one line.
function calcGCD(n, m) {
  while (m !== 0) {
    [n, m] = [m, n % m];
  }
  return n;
}

const calcLCM = (n, m) => (n / calcGCD(n, m)) * m;

module.exports = { calcGCD, calcLCM };

// Link: https://www.codingninjas.com/studio/problems/hcf-and-lcm_840448
