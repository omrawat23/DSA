// LeetCode 40 · Combination Sum II (Medium)
// https://leetcode.com/problems/combination-sum-ii/
//
// 1. IN PLAIN WORDS
//   Which groups add up to target if each position is used at most once? The list may contain equal
//   numbers, but no group may be listed twice.
//
// 2. EXAMPLES
//   [10, 1, 2, 7, 6, 1, 5], 8  -> [1, 1, 6], [1, 2, 5], [1, 7], [2, 6]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying all 2^n subsets and removing copies.
//
// 4. THE PROPERTY
//   Sort, so equal numbers stand together. At one place in the path, trying a second equal number would
//   repeat everything the first one did. Skip it.

// ---------------------------------------------------------------
// WAY 1 · All subsets, then remove copies
// time: O(n * 2^n)   space: O(2^n)
// ---------------------------------------------------------------
function combinationOnceBrute(numbers, target) {
  const sorted = [...numbers];
  sorted.sort((a, b) => a - b);
  const seen = new Set();
  const result = [];

  for (let mask = 1; mask < 2 ** sorted.length; mask++) {
    const group = sorted.filter((_, i) => (mask & (1 << i)) !== 0);
    const sum = group.reduce((total, number) => total + number, 0);
    const key = group.join(",");

    if (sum === target && !seen.has(key)) {
      seen.add(key);
      result.push(group);
    }
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Sort and skip twins (write this one)
// time: O(2^n)   space: O(n) + output
// ---------------------------------------------------------------
function combinationSumOnce(numbers, target) {
  const sorted = [...numbers];
  sorted.sort((a, b) => a - b);

  const result = [];
  const path = [];

  function explore(start, left) {
    if (left === 0) {
      result.push([...path]);
      //> found: path
      return;
    }

    for (let i = start; i < sorted.length; i++) {
      if (sorted[i] > left) {
        break; // sorted, so the rest is too big as well
      }

      // i > start: a twin at THIS place. The first of them is allowed
      if (i > start && sorted[i] === sorted[i - 1]) {
        continue;
      }

      path.push(sorted[i]);
      explore(i + 1, left - sorted[i]);
      path.pop();
    }
  }

  explore(0, target);

  return result;
}

// DRY RUN of combinationSumOnce   (your own input: npm run dry 40 ...)
//   input: [10,1,2,7,6,1,5], 8
//
//   found
//   ---------
//   [1, 1, 6]
//   [1, 2, 5]
//   [1, 7]
//   [2, 6]
//
//   answer: [[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]

// COMPARE
//   way                               time         space           right when
//   All subsets, then remove copies   O(n * 2^n)   O(2^n)          say it first
//   Sort and skip twins               O(2^n)       O(n) + output   the default answer
//
// REMEMBER
//   No duplicate groups: sort, then "i > start and equal to the previous one -> skip".

module.exports = { combinationOnceBrute, combinationSumOnce };
