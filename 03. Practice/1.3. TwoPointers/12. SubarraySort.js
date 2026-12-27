// LeetCode 581 · Shortest Unsorted Subarray (Subarray Sort) (Medium)
// https://leetcode.com/problems/shortest-unsorted-continuous-subarray/
// On your AlgoExpert list: number 42
//
// 1. IN PLAIN WORDS
//   Find the shortest stretch that, once sorted, makes the whole array sorted. Return its length.
//
// 2. EXAMPLES
//   [2, 6, 4, 8, 10, 9, 15]  -> 5   sort 6, 4, 8, 10, 9
//   [1, 2, 3]                -> 0   already sorted
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Sort a copy and compare. Sorting does more than we need: we only want the two borders.
//
// 4. THE PROPERTY
//   A number is out of place if something BIGGER sits on its left, or something SMALLER on its right.
//   "Biggest so far" and "smallest so far" are carried along in one pass each.

// ---------------------------------------------------------------
// WAY 1 · Sort a copy and compare
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function subarraySortBrute(nums) {
  const sorted = [...nums];
  sorted.sort((a, b) => a - b);

  let start = 0;
  let end = nums.length - 1;

  while (start < nums.length && nums[start] === sorted[start]) {
    start++;
  }

  while (end > start && nums[end] === sorted[end]) {
    end--;
  }

  return end - start + 1;
}

// ---------------------------------------------------------------
// WAY 2 · Two passes (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function subarraySort(nums) {
  // Step 1: the LAST number with something bigger before it is the right border
  let biggest = -Infinity;
  let end = -1;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] < biggest) {
      end = i;
    }

    biggest = Math.max(biggest, nums[i]);
    //> pass: "right", i, num: nums[i], biggest, end
  }

  if (end === -1) {
    return 0; // nothing is out of place
  }

  // Step 2: mirrored: the FIRST number with something smaller after it
  let smallest = Infinity;
  let start = 0;

  for (let i = nums.length - 1; i >= 0; i--) {
    if (nums[i] > smallest) {
      start = i;
    }

    smallest = Math.min(smallest, nums[i]);
  }

  return end - start + 1;
}

// DRY RUN of subarraySort   (your own input: npm run dry 581 ...)
//   input: [2,6,4,8,10,9,15]
//
//   pass  | i | num | biggest | end
//   ------|---|-----|---------|----
//   right | 0 | 2   | 2       | -1
//   right | 1 | 6   | 6       | -1
//   right | 2 | 4   | 6       | 2
//   right | 3 | 8   | 8       | 2
//   right | 4 | 10  | 10      | 2
//   right | 5 | 9   | 10      | 5
//   right | 6 | 15  | 15      | 5
//
//   answer: 5

// COMPARE
//   way                       time         space   right when
//   Sort a copy and compare   O(n log n)   O(n)    simplest
//   Two passes                O(n)         O(1)    the default answer
//
// REMEMBER
//   Out of place = a bigger one on the left or a smaller one on the right.

module.exports = { subarraySortBrute, subarraySort };
