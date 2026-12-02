// LeetCode 1838: Frequency of the Most Frequent Element (still pending in the original repo).
// Sort, then slide a window: raising every element in [left, right] to nums[right]
// costs nums[right] * windowSize - windowSum. Shrink from the left while that cost exceeds k.
// JS concept: sort() compares as strings by default, so pass (a, b) => a - b for numbers.
function maxFrequency(nums, k) {
  nums.sort((a, b) => a - b);
  let left = 0;
  let windowSum = 0;
  let best = 0;
  for (let right = 0; right < nums.length; right++) {
    windowSum += nums[right];
    while (nums[right] * (right - left + 1) - windowSum > k) {
      windowSum -= nums[left++];
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

module.exports = { maxFrequency };

// Link: https://leetcode.com/problems/frequency-of-the-most-frequent-element/description/
