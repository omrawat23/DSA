// LeetCode 33 · Search in Rotated Sorted Array (Shifted) (Medium)
// https://leetcode.com/problems/search-in-rotated-sorted-array/
// On your AlgoExpert list: number 63
//
// 1. IN PLAIN WORDS
//   A sorted list of different numbers was cut somewhere and the two parts swapped. Find target.
//
// 2. EXAMPLES
//   [4, 5, 6, 7, 0, 1, 2], 0  -> 4
//   [4, 5, 6, 7, 0, 1, 2], 3  -> -1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   A scan ignores that the list is almost sorted.
//
// 4. THE PROPERTY
//   Cut it at any middle: at least ONE half is still properly sorted. In a sorted half
//   you can check at once whether target lies inside. If not, it's in the other half.

// ---------------------------------------------------------------
// WAY 1 · Scan
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function searchShiftedBrute(nums, target) {
  return nums.indexOf(target);
}

// ---------------------------------------------------------------
// WAY 2 · Find the sorted half (write this one)
// time: O(log n)   space: O(1)
// ---------------------------------------------------------------
function searchShifted(nums, target) {
  let low = 0;
  let high = nums.length - 1;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    //> low, high, middle, value: nums[middle], leftSorted: nums[low] <= nums[middle]

    if (nums[middle] === target) {
      return middle;
    }

    // <= because low and middle can be the same index
    if (nums[low] <= nums[middle]) {
      // The left half is sorted. Is target inside it?
      if (nums[low] <= target && target < nums[middle]) {
        high = middle - 1;
      } else {
        low = middle + 1;
      }
    } else {
      // The right half is sorted. Is target inside it?
      if (nums[middle] < target && target <= nums[high]) {
        low = middle + 1;
      } else {
        high = middle - 1;
      }
    }
  }

  return -1;
}

// DRY RUN of searchShifted   (your own input: npm run dry 33 ...)
//   input: [4,5,6,7,0,1,2], 0
//
//   low | high | middle | value | leftSorted
//   ----|------|--------|-------|-----------
//   0   | 6    | 3      | 7     | true
//   4   | 6    | 5      | 1     | true
//   4   | 4    | 4      | 0     | true
//
//   answer: 4

// COMPARE
//   way                    time       space   right when
//   Scan                   O(n)       O(1)    say it first
//   Find the sorted half   O(log n)   O(1)    the default answer
//
// REMEMBER
//   One half is always sorted. Ask your question there.

module.exports = { searchShiftedBrute, searchShifted };
