// LeetCode 26: Remove Duplicates from Sorted Array
// Keep one copy of each value at the front, in place,
// and return how many unique values there are.
//
// Pattern: same direction
//   left  -> the last unique value kept (also called "slow")
//   right -> scans ahead for the next new value (also called "fast")
//
// My mistake (from the ChatGPT session):
// - The loop was right, but I forgot to return the count.
//   left is an index (starts at 0), so the count is left + 1.
//
// Example: [0, 0, 1, 1, 2, 2, 3]
//   returns 4, and nums becomes [0, 1, 2, 3, 2, 2, 3]
//   Only the first 4 values matter.

// O(n) time, O(1) space.
function removeDuplicates(nums) {
  if (nums.length === 0) {
    return 0;
  }

  let left = 0;

  for (let right = 1; right < nums.length; right++) {
    const isNewValue = nums[right] !== nums[left];

    if (isNewValue) {
      left++;
      nums[left] = nums[right];
    }
  }

  const uniqueCount = left + 1;
  return uniqueCount;
}

module.exports = { removeDuplicates };

// Link: https://leetcode.com/problems/remove-duplicates-from-sorted-array/description/
