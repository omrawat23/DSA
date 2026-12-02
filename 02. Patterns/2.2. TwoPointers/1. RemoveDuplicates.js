// LeetCode 26: Remove Duplicates from Sorted Array
// Keep one copy of each value at the front, in place,
// and return how many unique values there are.
//
// Pattern: same direction
//   left  -> the last unique value kept
//   right -> scans ahead for the next new value
//
// (Finished before the saved Gemini session; the chat only says it was done.)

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
