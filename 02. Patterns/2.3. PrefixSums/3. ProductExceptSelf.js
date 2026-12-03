// LeetCode 238: Product of Array Except Self
// answer[i] = product of every number except nums[i]. No division.
//
// Chain:
//   brute force -> for each i, multiply every other number, O(n^2)
//   bottleneck  -> the left part and right part get re-multiplied for every i
//   property    -> answer[i] = (product of everything left of i) * (product of everything right of i)
//   fix         -> one pass left-to-right for left products,
//                  one pass right-to-left for right products, O(n)
//
// Not attempted by me yet: written up from the Gemini session.
//
// Order matters in both passes:
//   write result[i] FIRST, then multiply nums[i] into prefix/suffix.
//   Otherwise nums[i] ends up in its own answer.

// Prefix + suffix: O(n) time, O(1) extra space (result is the output).
function productExceptSelf(nums) {
  const n = nums.length;
  const result = new Array(n);

  // Pass 1: result[i] = product of everything LEFT of i
  let prefix = 1;

  for (let i = 0; i < n; i++) {
    result[i] = prefix;
    prefix *= nums[i];
  }

  // Pass 2: multiply in the product of everything RIGHT of i
  let suffix = 1;

  for (let i = n - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= nums[i];
  }

  return result;
}

// Brute force: O(n^2) time.
function productExceptSelfBrute(nums) {
  const result = new Array(nums.length);

  for (let i = 0; i < nums.length; i++) {
    let product = 1;

    for (let j = 0; j < nums.length; j++) {
      if (j !== i) {
        product *= nums[j];
      }
    }

    result[i] = product;
  }

  return result;
}

module.exports = { productExceptSelf, productExceptSelfBrute };

// Link: https://leetcode.com/problems/product-of-array-except-self/description/
