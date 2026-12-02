// LeetCode 1: Two Sum
// Return the indices of the two numbers that add up to target.
//
// Chain:
//   brute force -> check every pair, O(n^2)
//   bottleneck  -> the inner loop only asks "is target - nums[i] somewhere?"
//   property    -> that is a lookup
//   fix         -> remember what you've seen in a Map, O(n)
//
// My mistakes (from the Gemini session):
// - Inner loop started at j = 0, so i could pair with itself.
//   Every pair was also found twice. Start at j = i + 1.
// - result.push(i, j) pushes two loose numbers, not a pair.
//   Just return [i, j].
// - const map = {} and then map.has(...).
//   Plain objects have no .has(). Use new Map() or Object.hasOwn().
// - Checked the map but never stored nums[i] in it, so it stayed empty.
// - Returned [map] instead of [map.get(toFind), i].
//
// JS concept: never test `if (seen[x])` on an object that holds indices.
// Index 0 is falsy, so it looks like "not found".

// Brute force: O(n^2) time, O(1) space.
function twoSumBrute(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      const sum = nums[i] + nums[j];

      if (sum === target) {
        return [i, j];
      }
    }
  }

  return [];
}

// Map: O(n) time, O(n) space.
// Check first, then store, so an element never pairs with itself.
function twoSum(nums, target) {
  const seen = new Map(); // value -> index

  for (let i = 0; i < nums.length; i++) {
    const toFind = target - nums[i];

    if (seen.has(toFind)) {
      const earlierIndex = seen.get(toFind);
      return [earlierIndex, i];
    }

    seen.set(nums[i], i);
  }

  return [];
}

// Same idea with a plain object.
// Keys become strings ("-3"), which is fine for integers.
function twoSumObject(nums, target) {
  const seen = {}; // value -> index

  for (let i = 0; i < nums.length; i++) {
    const toFind = target - nums[i];

    if (Object.hasOwn(seen, toFind)) {
      const earlierIndex = seen[toFind];
      return [earlierIndex, i];
    }

    seen[nums[i]] = i;
  }

  return [];
}

module.exports = { twoSumBrute, twoSum, twoSumObject };

// Link: https://leetcode.com/problems/two-sum/description/
