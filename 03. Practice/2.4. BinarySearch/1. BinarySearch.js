// LeetCode 704 · Binary Search (Easy)
// https://leetcode.com/problems/binary-search/
// On your AlgoExpert list: number 8
//
// 1. IN PLAIN WORDS
//   Find target in a sorted list of different numbers and return its index, or -1.
//
// 2. EXAMPLES
//   [-1, 0, 3, 5, 9, 12], 9  -> 4
//   [-1, 0, 3, 5, 9, 12], 2  -> -1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   A linear scan ignores that the list is sorted.
//
// 4. THE PROPERTY
//   Look at the middle. If it's too small, everything on its left is too small as well.
//   One look discards half. A million items need only 20 looks.
//
// FROM YOUR NOTION
//   this covers your pages Binary Search and Searching algorithms.

// ---------------------------------------------------------------
// WAY 1 · Linear search
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function linearSearch(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === target) {
      return i;
    }
  }

  return -1;
}

// ---------------------------------------------------------------
// WAY 2 · Loop (write this one)
// time: O(log n)   space: O(1)
// ---------------------------------------------------------------
function binarySearch(nums, target) {
  // The answer, if there is one, is always between low and high, both included
  let low = 0;
  let high = nums.length - 1;

  // <= because low === high still leaves one number to check
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    //> low, high, middle, value: nums[middle]

    if (nums[middle] === target) {
      return middle;
    }

    if (nums[middle] < target) {
      low = middle + 1; // middle is ruled out as well
    } else {
      high = middle - 1;
    }
  }

  return -1;
}

// DRY RUN of binarySearch   (your own input: npm run dry 704 ...)
//   input: [-1,0,3,5,9,12], 9
//
//   low | high | middle | value
//   ----|------|--------|------
//   0   | 5    | 2      | 3
//   3   | 5    | 4      | 9
//
//   answer: 4

// ---------------------------------------------------------------
// WAY 3 · Recursion
// time: O(log n)   space: O(log n) call stack
// ---------------------------------------------------------------
function binarySearchRecursive(nums, target, low = 0, high = nums.length - 1) {
  if (low > high) {
    return -1;
  }

  const middle = Math.floor((low + high) / 2);

  if (nums[middle] === target) {
    return middle;
  }

  if (nums[middle] < target) {
    return binarySearchRecursive(nums, target, middle + 1, high);
  }

  return binarySearchRecursive(nums, target, low, middle - 1);
}

// COMPARE
//   way             time       space                 right when
//   Linear search   O(n)       O(1)                  the list isn't sorted
//   Loop            O(log n)   O(1)                  the default answer
//   Recursion       O(log n)   O(log n) call stack   recursion practice
//
// REMEMBER
//   Both ends included -> low <= high, middle + 1, middle - 1. Mixing styles causes endless loops.

module.exports = { linearSearch, binarySearch, binarySearchRecursive };
