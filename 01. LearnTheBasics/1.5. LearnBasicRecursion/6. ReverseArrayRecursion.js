// Reverse an array in place with two-pointer recursion.
// JS concept: arrays are passed by reference, so the caller's array is changed too.
function reverseArray(n, nums, left = 0, right = n - 1) {
  if (left >= right) return nums;
  [nums[left], nums[right]] = [nums[right], nums[left]];
  return reverseArray(n, nums, left + 1, right - 1);
}

module.exports = { reverseArray };

// Link: https://www.codingninjas.com/studio/problems/reverse-an-array_8365444
