// LeetCode 75: Sort Colors (Dutch national flag)
// Sort an array of 0s, 1s and 2s in place, in one pass.
//
// Pattern: three pointers
//   index 0 .. low-1    -> all 0s
//   index low .. mid-1  -> all 1s
//   index mid .. high   -> not checked yet
//   index high+1 .. end -> all 2s
//
// On a 2, mid does NOT move:
//   the value swapped in from high hasn't been checked yet.

function swap(nums, a, b) {
  const temp = nums[a];
  nums[a] = nums[b];
  nums[b] = temp;
}

// O(n) time, O(1) space.
function sortColors(nums) {
  let low = 0;
  let mid = 0;
  let high = nums.length - 1;

  while (mid <= high) {
    if (nums[mid] === 0) {
      swap(nums, low, mid);
      low++;
      mid++;
    } else if (nums[mid] === 1) {
      mid++;
    } else {
      swap(nums, mid, high);
      high--;
    }
  }
}

module.exports = { sortColors };

// Link: https://leetcode.com/problems/sort-colors/description/
