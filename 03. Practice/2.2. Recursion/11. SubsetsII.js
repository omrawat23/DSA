// LeetCode 90 · Subsets II (Medium)
// https://leetcode.com/problems/subsets-ii/
//
// 1. IN PLAIN WORDS
//   List every subset of a list that may contain equal numbers, each subset only once.
//
// 2. EXAMPLES
//   [1, 2, 2]  -> [], [1], [2], [1, 2], [2, 2], [1, 2, 2]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Making all 2^n subsets and removing copies.
//
// 4. THE PROPERTY
//   The same skip rule as Combination Sum II: after sorting, don't start two branches at one place
//   with the same number.

// ---------------------------------------------------------------
// WAY 1 · All subsets, then remove copies
// time: O(n * 2^n)   space: O(n * 2^n)
// ---------------------------------------------------------------
function subsetsDupBrute(nums) {
  const sorted = [...nums];
  sorted.sort((a, b) => a - b);
  const unique = new Map(); // text -> subset

  for (let mask = 0; mask < 2 ** sorted.length; mask++) {
    const subset = sorted.filter((_, i) => (mask & (1 << i)) !== 0);
    unique.set(subset.join(","), subset);
  }

  return [...unique.values()];
}

// ---------------------------------------------------------------
// WAY 2 · Sort and skip twins (write this one)
// time: O(n * 2^n)   space: O(n) + output
// ---------------------------------------------------------------
function subsetsWithDup(nums) {
  const sorted = [...nums];
  sorted.sort((a, b) => a - b);

  const result = [];
  const path = [];

  function explore(start) {
    result.push([...path]); // every path is a subset, not only the full ones
    //> found: path

    for (let i = start; i < sorted.length; i++) {
      if (i > start && sorted[i] === sorted[i - 1]) {
        continue;
      }

      path.push(sorted[i]);
      explore(i + 1);
      path.pop();
    }
  }

  explore(0);

  return result;
}

// DRY RUN of subsetsWithDup   (your own input: npm run dry 90 ...)
//   input: [1,2,2]
//
//   found
//   ---------
//   []
//   [1]
//   [1, 2]
//   [1, 2, 2]
//   [2]
//   [2, 2]
//
//   answer: [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]

// COMPARE
//   way                               time         space           right when
//   All subsets, then remove copies   O(n * 2^n)   O(n * 2^n)      say it first
//   Sort and skip twins               O(n * 2^n)   O(n) + output   the default answer
//
// REMEMBER
//   Sort + skip equal neighbours at the same place. One rule for all "no duplicates" backtracking.

module.exports = { subsetsDupBrute, subsetsWithDup };
