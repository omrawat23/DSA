// LeetCode 153 · Find Minimum in Rotated Sorted Array (Medium)
// https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/
//
// 1. IN PLAIN WORDS
//   A sorted list of different numbers was cut and the parts were swapped. Find the smallest number.
//
// 2. EXAMPLES
//   [3, 4, 5, 1, 2]  -> 1
//   [1, 2, 3]        -> 1   not rotated
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Scanning everything ignores that both parts are sorted.
//
// 4. THE PROPERTY
//   Compare with the LAST number. Everything in the left part is bigger than it, everything in the
//   right part is not. "nums[i] <= last?" goes F F F T T, and the first T is the minimum.

// ---------------------------------------------------------------
// WAY 1 · Scan
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function findMinBrute(nums) {
  let min = nums[0];

  for (const num of nums) {
    min = Math.min(min, num);
  }

  return min;
}

// ---------------------------------------------------------------
// WAY 2 · Binary search (write this one)
// time: O(log n)   space: O(1)
// ---------------------------------------------------------------
function findMin(nums) {
  let low = 0;
  let high = nums.length - 1;

  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    //> low, high, middle, value: nums[middle], right: nums[high]

    if (nums[middle] > nums[high]) {
      low = middle + 1; // middle is in the big part, the minimum is to the right
    } else {
      high = middle; // middle may be the minimum itself
    }
  }

  return nums[low];
}

// DRY RUN of findMin   (your own input: npm run dry 153 ...)
//   input: [3,4,5,1,2]
//
//   low | high | middle | value | right
//   ----|------|--------|-------|------
//   0   | 4    | 2      | 5     | 2
//   3   | 4    | 3      | 1     | 2
//
//   answer: 1

// COMPARE
//   way             time       space   right when
//   Scan            O(n)       O(1)    say it first
//   Binary search   O(log n)   O(1)    the default answer
//
// REMEMBER
//   Compare with the right end, not the left: the left end can't tell "not rotated" apart.

module.exports = { findMinBrute, findMin };
