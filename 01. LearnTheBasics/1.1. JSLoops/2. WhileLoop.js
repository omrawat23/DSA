// 2. The `while` loop: checks the condition first, so it can run zero times.
// Use it when you don't know how many iterations you need up front.

// Number of digits in n (the classic digit-extraction loop).
function countDigits(n) {
  n = Math.abs(n);
  if (n === 0) return 1;
  let count = 0;
  while (n > 0) {
    count++;
    n = Math.floor(n / 10);
  }
  return count;
}

// Sum of digits.
function sumOfDigits(n) {
  n = Math.abs(n);
  let sum = 0;
  while (n > 0) {
    sum += n % 10;
    n = Math.floor(n / 10);
  }
  return sum;
}

// Binary search: the textbook while loop. O(log n).
function binarySearch(sorted, target) {
  let lo = 0;
  let hi = sorted.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

// Collatz steps: run until a condition is met, with no fixed count.
function collatzSteps(n) {
  let steps = 0;
  while (n !== 1) {
    n = n % 2 === 0 ? n / 2 : 3 * n + 1;
    steps++;
  }
  return steps;
}

// `while (true)` + break: loop forever until something inside decides to stop.
function firstPowerOfTwoAtLeast(n) {
  let p = 1;
  while (true) {
    if (p >= n) break;
    p *= 2;
  }
  return p;
}

module.exports = { countDigits, sumOfDigits, binarySearch, collatzSteps, firstPowerOfTwoAtLeast };

if (require.main === module) {
  console.log("digits in 12345:", countDigits(12345));
  console.log("digit sum of 12345:", sumOfDigits(12345));
  console.log("binary search 7 in [1,3,5,7,9]:", binarySearch([1, 3, 5, 7, 9], 7));
  console.log("collatz steps for 27:", collatzSteps(27));
  console.log("first power of 2 >= 100:", firstPowerOfTwoAtLeast(100));
}
