// First n Fibonacci numbers.
function generateFibonacciNumbers(n) {
  const fib = [0, 1];
  for (let i = 2; i < n; i++) fib.push(fib[i - 1] + fib[i - 2]);
  return fib.slice(0, n);
}

module.exports = { generateFibonacciNumbers };

// Link: https://www.codingninjas.com/studio/problems/print-fibonacci-series_7421617
