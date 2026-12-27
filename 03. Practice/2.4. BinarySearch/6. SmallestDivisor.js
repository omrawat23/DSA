// LeetCode 1283 · Smallest Divisor Given a Threshold (Medium)
// https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/
//
// 1. IN PLAIN WORDS
//   Divide every number by d, round each result up, and add them. Find the smallest d for
//   which the total is at most threshold.
//
// 2. EXAMPLES
//   [1, 2, 5, 9], 6           -> 5   1 + 1 + 1 + 2 = 5
//   [44, 22, 33, 11, 1], 5    -> 44
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying d = 1, 2, 3... could take as many tries as the largest number.
//
// 4. THE PROPERTY
//   A bigger d never makes the total bigger. So "is d good enough?" goes F F F T T T, and
//   we can binary search the ANSWER, although no sorted list is given.
//
// FROM YOUR NOTION
//   this is your solution, step by step.

// ---------------------------------------------------------------
// Helpers (used by several ways)
// ---------------------------------------------------------------
function totalFor(nums, divisor) {
  let total = 0;

  for (const num of nums) {
    total += Math.ceil(num / divisor);
  }

  return total;
}

// ---------------------------------------------------------------
// WAY 1 · Try every divisor
// time: O(n * max)   space: O(1)
// ---------------------------------------------------------------
function smallestDivisorBrute(nums, threshold) {
  let divisor = 1;

  while (totalFor(nums, divisor) > threshold) {
    divisor++;
  }

  return divisor;
}

// ---------------------------------------------------------------
// WAY 2 · Binary search the answer (write this one)
// time: O(n log max)   space: O(1)
// ---------------------------------------------------------------
function smallestDivisor(nums, threshold) {
  // Step 1: the answer is between 1 and the largest number (then every result is 1)
  let low = 1;
  let high = Math.max(...nums);

  while (low < high) {
    // Step 2: test the middle divisor
    const middle = Math.floor((low + high) / 2);
    const total = totalFor(nums, middle);
    //> low, high, divisor: middle, total, good: total <= threshold

    if (total <= threshold) {
      high = middle; // good, but a smaller one may work too
    } else {
      low = middle + 1; // not good, and neither is anything smaller
    }
  }

  return low;
}

// DRY RUN of smallestDivisor   (your own input: npm run dry 1283 ...)
//   input: [1,2,5,9], 6
//
//   low | high | divisor | total | good
//   ----|------|---------|-------|------
//   1   | 9    | 5       | 5     | true
//   1   | 5    | 3       | 7     | false
//   4   | 5    | 4       | 7     | false
//
//   answer: 5

// COMPARE
//   way                        time           space   right when
//   Try every divisor          O(n * max)     O(1)    say it first
//   Binary search the answer   O(n log max)   O(1)    the default answer
//
// FOLLOW-UPS
//   The same trick: Koko Eating Bananas (LC 875), Ship Packages (LC 1011).
//
// REMEMBER
//   "Smallest x such that it works" + "bigger also works" -> binary search the answer.

module.exports = { smallestDivisorBrute, smallestDivisor };
