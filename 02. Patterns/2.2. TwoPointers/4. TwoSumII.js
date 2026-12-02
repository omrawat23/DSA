// LeetCode 167: Two Sum II - Input Array Is Sorted
// Return the 1-indexed positions of the pair that adds up to target,
// using O(1) extra space.
//
// Pattern: opposite ends
//   On sorted data, one comparison tells you which end is useless.
//   sum too small -> the left value can't reach target with anyone left, so left++
//   sum too big   -> the right value is too big with anyone left, so right--
//
// (Skipped in the Gemini session; written here from the explanation it gave.)

// O(n) time, O(1) space.
function twoSumSorted(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];

    if (sum === target) {
      return [left + 1, right + 1];
    }

    if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return [];
}

module.exports = { twoSumSorted };

// Link: https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/description/
