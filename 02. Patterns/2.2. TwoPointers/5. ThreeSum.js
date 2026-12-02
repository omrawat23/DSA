// LeetCode 15: 3Sum
// Return every unique triplet that adds up to 0.
//
// Pattern: sort + opposite ends
//   Sort. Fix nums[i]. Then run Two Sum II on the rest, looking for -nums[i].
//   Skip repeated values (for i, left and right) so no Set is needed.
//
// (Parked in the Gemini session to come back to.)
//
// Trace for [-1, 0, 1, 2, -1, -4]:
//   sorted = [-4, -1, -1, 0, 1, 2]
//   i = 0 (-4) -> finds nothing
//   i = 1 (-1) -> finds [-1, -1, 2] and [-1, 0, 1]
//   i = 2 (-1) -> same value as before, skipped
//   i = 3 (0)  -> finds nothing

// O(n^2) time, O(1) extra space besides the output.
// Sorts nums in place.
function threeSum(nums) {
  const result = [];
  nums.sort((a, b) => a - b);

  for (let i = 0; i < nums.length - 2; i++) {
    // Same anchor value as last time: it would only find the same triplets.
    if (i > 0 && nums[i] === nums[i - 1]) {
      continue;
    }

    // Sorted array: if the smallest of the three is positive, the sum can't be 0.
    if (nums[i] > 0) {
      break;
    }

    let left = i + 1;
    let right = nums.length - 1;

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];

      if (sum < 0) {
        left++;
      } else if (sum > 0) {
        right--;
      } else {
        result.push([nums[i], nums[left], nums[right]]);

        // Skip repeats of the left value
        while (left < right && nums[left] === nums[left + 1]) {
          left++;
        }

        // Skip repeats of the right value
        while (left < right && nums[right] === nums[right - 1]) {
          right--;
        }

        left++;
        right--;
      }
    }
  }

  return result;
}

module.exports = { threeSum };

// Link: https://leetcode.com/problems/3sum/description/
