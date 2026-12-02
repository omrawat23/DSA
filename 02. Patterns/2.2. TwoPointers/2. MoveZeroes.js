// LeetCode 283: Move Zeroes
// Push every 0 to the end in place,
// keeping the order of the non-zero values.
//
// Pattern: same direction
//   left  -> where the next non-zero value should go
//   right -> scans for non-zero values
//
// My mistake (from the Gemini session):
// - Started right at 1, which skips index 0. Start right at 0.
//
// Compare with Remove Duplicates:
//   there, left is the last unique value;
//   here, left is the next free slot.

// O(n) time, O(1) space.
// Changes nums and returns nothing, like LeetCode expects.
function moveZeroes(nums) {
  let left = 0;

  for (let right = 0; right < nums.length; right++) {
    if (nums[right] !== 0) {
      // swap nums[left] and nums[right]
      const temp = nums[left];
      nums[left] = nums[right];
      nums[right] = temp;

      left++;
    }
  }
}

module.exports = { moveZeroes };

// Link: https://leetcode.com/problems/move-zeroes/description/
