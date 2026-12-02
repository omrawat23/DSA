// LeetCode 977: Squares of a Sorted Array
// Return the squares, sorted.
//
// Pattern: opposite ends
//   In a sorted array the biggest square is at one of the two ends
//   (a big negative number or a big positive number).
//   Take the bigger square and write it into the result from the BACK.

// O(n) time, O(n) space for the output.
function sortedSquares(nums) {
  const result = new Array(nums.length);

  let left = 0;
  let right = nums.length - 1;
  let pos = nums.length - 1; // where the next biggest square goes

  while (left <= right) {
    const leftSquare = nums[left] * nums[left];
    const rightSquare = nums[right] * nums[right];

    if (leftSquare > rightSquare) {
      result[pos] = leftSquare;
      left++;
    } else {
      result[pos] = rightSquare;
      right--;
    }

    pos--;
  }

  return result;
}

module.exports = { sortedSquares };

// Link: https://leetcode.com/problems/squares-of-a-sorted-array/description/
