// LeetCode 39 · Combination Sum (Medium)
// https://leetcode.com/problems/combination-sum/
//
// 1. IN PLAIN WORDS
//   Which groups of the given different numbers add up to target? A number can be used any number of
//   times. The order inside a group doesn't matter.
//
// 2. EXAMPLES
//   [2, 3, 6, 7], 7  -> [2, 2, 3], [7]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every number at every step finds [2, 2, 3], [2, 3, 2] and [3, 2, 2], then removes copies.
//
// 4. THE PROPERTY
//   Decide the order in advance: after using number i, only i or later ones may follow. Then
//   each group is built exactly once.

// ---------------------------------------------------------------
// WAY 1 · Any order, then remove copies
// time: exponential   space: O(target) + output
// ---------------------------------------------------------------
function combinationBrute(numbers, target) {
  const seen = new Set();
  const result = [];

  function explore(path, left) {
    if (left === 0) {
      const group = [...path].sort((a, b) => a - b);
      const key = group.join(",");

      if (!seen.has(key)) {
        seen.add(key);
        result.push(group);
      }

      return;
    }

    for (const number of numbers) {
      if (number <= left) {
        explore([...path, number], left - number);
      }
    }
  }

  explore([], target);

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Only go forwards (write this one)
// time: exponential, no copies   space: O(target) + output
// ---------------------------------------------------------------
function combinationSum(numbers, target) {
  const result = [];
  const path = [];

  function explore(start, left) {
    if (left === 0) {
      result.push([...path]);
      //> found: path
      return;
    }

    for (let i = start; i < numbers.length; i++) {
      if (numbers[i] > left) {
        continue; // too big
      }

      path.push(numbers[i]);
      explore(i, left - numbers[i]); // i, not i + 1: it may be used again
      path.pop();
    }
  }

  explore(0, target);

  return result;
}

// DRY RUN of combinationSum   (your own input: npm run dry 39 ...)
//   input: [2,3,6,7], 7
//
//   found
//   ---------
//   [2, 2, 3]
//   [7]
//
//   answer: [[2, 2, 3], [7]]

// COMPARE
//   way                             time                     space                right when
//   Any order, then remove copies   exponential              O(target) + output   say it first
//   Only go forwards                exponential, no copies   O(target) + output   the default answer
//
// REMEMBER
//   Reuse allowed -> pass i. Each once -> pass i + 1.

module.exports = { combinationBrute, combinationSum };
