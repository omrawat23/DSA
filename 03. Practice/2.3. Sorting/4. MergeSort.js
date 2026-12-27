// LeetCode 912 · Merge Sort (Sort an Array) (Medium)
// https://leetcode.com/problems/sort-an-array/
// On your AlgoExpert list: number 82
//
// 1. IN PLAIN WORDS
//   Split the list in half, sort each half, then merge the two sorted halves.
//
// 2. EXAMPLES
//   [5, 3, 8, 4, 2]  -> [2, 3, 4, 5, 8]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   The simple sorts compare almost every pair: n^2.
//
// 4. THE PROPERTY
//   Merging two sorted lists takes only n steps. Halving can happen log n times before the
//   pieces have one item, and a list of one is sorted. So n steps on each of log n levels.
//
// FROM YOUR NOTION
//   this is the example your Divide and Conquer page was missing: divide, conquer, combine.

// ---------------------------------------------------------------
// Helpers (the merge step, used by both ways)
// ---------------------------------------------------------------
function merge(left, right) {
  const merged = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    // <= takes from the left on a tie, which keeps equal items in order (stable)
    if (left[i] <= right[j]) {
      merged.push(left[i]);
      i++;
    } else {
      merged.push(right[j]);
      j++;
    }
  }

  return [...merged, ...left.slice(i), ...right.slice(j)];
}

// ---------------------------------------------------------------
// WAY 1 · Top down, recursive (write this one)
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function mergeSort(nums) {
  // Base case: nothing to sort
  if (nums.length <= 1) {
    return nums;
  }

  // Divide
  const middle = Math.floor(nums.length / 2);
  const left = mergeSort(nums.slice(0, middle));
  const right = mergeSort(nums.slice(middle));

  // Combine
  const merged = merge(left, right);
  //> left, right, merged

  return merged;
}

// DRY RUN of mergeSort   (your own input: npm run dry 912 ...)
//   input: [5,3,8,4,2]
//
//   left   | right     | merged
//   -------|-----------|----------------
//   [5]    | [3]       | [3, 5]
//   [4]    | [2]       | [2, 4]
//   [8]    | [2, 4]    | [2, 4, 8]
//   [3, 5] | [2, 4, 8] | [2, 3, 4, 5, 8]
//
//   answer: [2, 3, 4, 5, 8]

// ---------------------------------------------------------------
// WAY 2 · Bottom up, no recursion
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function mergeSortLoop(nums) {
  // Start with n lists of one item each
  let lists = [];

  for (const num of nums) {
    lists.push([num]);
  }

  // Merge neighbours until one list is left
  while (lists.length > 1) {
    const next = [];

    for (let i = 0; i < lists.length; i += 2) {
      const partner = lists[i + 1] || []; // an odd one out has no partner
      next.push(merge(lists[i], partner));
    }

    lists = next;
  }

  return lists[0] || [];
}

// COMPARE
//   way                       time         space   right when
//   Top down, recursive       O(n log n)   O(n)    the default answer
//   Bottom up, no recursion   O(n log n)   O(n)    recursion isn't allowed
//
// REMEMBER
//   Divide, conquer, combine. Always O(n log n), stable, but needs O(n) memory.

module.exports = { mergeSort, mergeSortLoop };
