// Prime check in O(sqrt n): only test divisors up to sqrt(n).
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Bonus: Sieve of Eratosthenes.
// JS concept: typed arrays (Uint8Array) are compact and start zero-filled.
function sieve(limit) {
  const composite = new Uint8Array(limit + 1);
  const primes = [];
  for (let i = 2; i <= limit; i++) {
    if (composite[i]) continue;
    primes.push(i);
    for (let j = i * i; j <= limit; j += i) composite[j] = 1;
  }
  return primes;
}

module.exports = { isPrime, sieve };

if (require.main === module) {
  const n = Number(require("fs").readFileSync(0, "utf8").trim());
  console.log(isPrime(n) ? "YES" : "NO");
}

// Link: https://www.codingninjas.com/studio/problems/check-prime_624934
