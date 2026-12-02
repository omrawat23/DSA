// LeetCode 167: Two Sum II - Input Array Is Sorted
// Return the 1-indexed positions of the pair that adds up to target,
// using O(1) extra space.
//
// Pattern: opposite ends
//   On sorted data, one comparison tells you which end is useless.
//   sum too small -> the left value can't reach target with anyone left, so left++
//   sum too big   -> the right value is too big with anyone left, so right--
//   sum equal     -> found it, return
//
// My mistake (from the ChatGPT session):
// - Handled sum < target and sum > target, but not sum === target.
//   When the sum matched, neither branch ran, no pointer moved,
//   and the while loop ran forever. Always return when you find the answer.
//
// Why left + 1 and right + 1:
//   JavaScript arrays start at index 0, but this problem asks for
//   positions starting at 1. Only add 1 when the problem says so.
//
// Two Sum (LeetCode 1) vs Two Sum II:
//   unsorted array -> Map lookup, O(n) time, O(n) space, 0-based indices
//   sorted array   -> two pointers, O(n) time, O(1) space, 1-based indices
//   Two pointers only work because the array is sorted: that is what
//   tells you which pointer to move.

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
