// LeetCode 303: Range Sum Query - Immutable
// Answer many sumRange(left, right) calls (both ends inclusive) on an array that never changes.
//
// Chain:
//   brute force -> loop from left to right on every query, O(n) per query
//   bottleneck  -> every query re-adds the same elements from scratch
//   property    -> a range is the difference of two prefixes:
//                  sum(left..right) = prefix[right + 1] - prefix[left]
//   fix         -> build the prefix array once in O(n), every query is O(1)
//
// Not attempted by me yet: written up from the Gemini session.
//
// Why prefix has length n + 1 with prefix[0] = 0:
//   prefix[k] = sum of the first k numbers (index 0 .. k - 1).
//   The leading 0 means left = 0 needs no special case.
//   prefix[right] - prefix[left - 1] would read prefix[-1] (undefined) and give NaN.

// Prefix sums: O(n) build, O(1) per query, O(n) space.
class NumArray {
  constructor(nums) {
    this.prefix = new Array(nums.length + 1);
    this.prefix[0] = 0; // sum of zero numbers

    for (let i = 0; i < nums.length; i++) {
      const sumSoFar = this.prefix[i] + nums[i];
      this.prefix[i + 1] = sumSoFar;
    }
  }

  sumRange(left, right) {
    const upToRight = this.prefix[right + 1]; // sum of nums[0..right]
    const beforeLeft = this.prefix[left]; // sum of nums[0..left - 1]

    return upToRight - beforeLeft;
  }
}

// Brute force: loop on every query. O(n) per query.
class NumArrayBrute {
  constructor(nums) {
    this.nums = nums;
  }

  sumRange(left, right) {
    let total = 0;

    for (let i = left; i <= right; i++) {
      total += this.nums[i];
    }

    return total;
  }
}

module.exports = { NumArray, NumArrayBrute };

// Link: https://leetcode.com/problems/range-sum-query-immutable/description/
