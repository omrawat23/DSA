// LeetCode 202 · Happy Number (Easy)
// https://leetcode.com/problems/happy-number/
//
// 1. IN PLAIN WORDS
//   Replace a number by the sum of its squared digits, again and again. Does it reach 1?
//
// 2. EXAMPLES
//   19  -> true    82, 68, 100, 1
//   2   -> false   it runs in circles
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Remembering all numbers seen so far takes memory.
//
// 4. THE PROPERTY
//   The numbers can't grow forever (three digits give at most 243), so they reach 1 or repeat. A
//   sequence that repeats is a linked list with a loop -> slow and fast.

// ---------------------------------------------------------------
// Helpers (used by several ways)
// ---------------------------------------------------------------
function nextNumber(n) {
  let sum = 0;

  while (n > 0) {
    const digit = n % 10;
    sum += digit * digit;
    n = Math.floor(n / 10);
  }

  return sum;
}

// ---------------------------------------------------------------
// WAY 1 · Remember everything seen
// time: O(log n)   space: O(log n)
// ---------------------------------------------------------------
function isHappySet(n) {
  const seen = new Set();
  let current = n;

  while (current !== 1 && !seen.has(current)) {
    seen.add(current);
    current = nextNumber(current);
  }

  return current === 1;
}

// ---------------------------------------------------------------
// WAY 2 · Slow and fast (write this one)
// time: O(log n)   space: O(1)
// ---------------------------------------------------------------
function isHappy(n) {
  let slow = n;
  let fast = nextNumber(n);

  while (fast !== 1 && slow !== fast) {
    slow = nextNumber(slow);
    fast = nextNumber(nextNumber(fast));
    //> slow, fast
  }

  return fast === 1;
}

// DRY RUN of isHappy   (your own input: npm run dry 202 ...)
//   input: 19
//
//   slow | fast
//   -----|-----
//   82   | 100
//   68   | 1
//
//   answer: true

// COMPARE
//   way                        time       space      right when
//   Remember everything seen   O(log n)   O(log n)   clearest
//   Slow and fast              O(log n)   O(1)       the default answer
//
// REMEMBER
//   "Does this process repeat?" -> Set, or slow and fast.

module.exports = { isHappySet, isHappy };
