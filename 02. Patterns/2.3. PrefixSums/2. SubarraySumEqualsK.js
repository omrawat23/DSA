// LeetCode 560: Subarray Sum Equals K
// Count the contiguous subarrays whose sum is exactly k.
//
// Chain:
//   brute force -> every start i, every end j, re-add nums[i..j], O(n^3)
//   bottleneck  -> re-adding overlapping slices; the question is really
//                  "how many earlier prefixes make this slice equal k?"
//   property    -> sum(i..j) = sum - earlierSum, so I need earlierSum = sum - k.
//                  That is a lookup, and I need HOW MANY times it was seen.
//   fix         -> running sum + Map of sum -> times seen, O(n)
//
// My mistake (from the Gemini session):
// - Wrote hashMap = new Set(). A Set has no .set(key, value) or .get(key),
//   so hashMap.set(0, 1) throws a TypeError. It has to be new Map().
//
// Why hashMap.set(0, 1) before the loop:
//   "sum of nothing" is 0, seen once. When sum itself equals k
//   (a subarray starting at index 0), remaining is 0 and this counts it.
//
// Why sliding window doesn't work here:
//   numbers can be negative or 0, so growing the window doesn't always grow the sum.

// Running sum + Map: O(n) time, O(n) space.
// This is the version I go with.
function subarraySum(nums, k) {
  const hashMap = new Map();
  hashMap.set(0, 1); // the empty prefix, seen once

  let count = 0;
  let sum = 0;

  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];

    // An earlier prefix equal to remaining means the slice after it sums to k
    const remaining = sum - k;

    if (hashMap.has(remaining)) {
      count += hashMap.get(remaining);
    }

    // Record this sum AFTER the lookup, so a slice can't match itself
    const seen = hashMap.get(sum) || 0;
    hashMap.set(sum, seen + 1);
  }

  return count;
}

// Brute force: every start, every end, add it up. O(n^3) time.
function subarraySumBrute(nums, k) {
  let count = 0;

  for (let i = 0; i < nums.length; i++) {
    for (let j = i; j < nums.length; j++) {
      let sum = 0;

      for (let m = i; m <= j; m++) {
        sum += nums[m];
      }

      if (sum === k) {
        count++;
      }
    }
  }

  return count;
}

module.exports = { subarraySum, subarraySumBrute };

// Link: https://leetcode.com/problems/subarray-sum-equals-k/description/
