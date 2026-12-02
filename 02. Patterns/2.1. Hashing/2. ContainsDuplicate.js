// LeetCode 217: Contains Duplicate
// Return true if any value appears at least twice.
//
// Chain:
//   brute force -> compare every pair, O(n^2)
//   bottleneck  -> the inner loop only asks "have I seen nums[i] before?"
//   property    -> that is a lookup
//   fix         -> keep a Set of seen values, O(n)
//
// My mistake (from the Gemini session):
// - With a Map I stored the index: map.set(nums[i], i).
//   Then I checked map.get(nums[i]) > 1. An index is not a count,
//   so that check means nothing. Either ask map.has(nums[i]),
//   or store real counts.

// Set: O(n) time, O(n) space.
// Return as soon as the first repeat shows up.
function containsDuplicate(nums) {
  const seen = new Set();

  for (const num of nums) {
    if (seen.has(num)) {
      return true;
    }

    seen.add(num);
  }

  return false;
}

// My Map version, fixed to store counts instead of indices.
function containsDuplicateCount(nums) {
  const count = new Map(); // value -> how many times seen

  for (const num of nums) {
    const oldCount = count.get(num) || 0;
    const newCount = oldCount + 1;

    if (newCount > 1) {
      return true;
    }

    count.set(num, newCount);
  }

  return false;
}

// Sort: O(n log n) time, no extra structure.
// Sorts a copy so the input is not changed.
function containsDuplicateSort(nums) {
  const sorted = [...nums];
  sorted.sort((a, b) => a - b);

  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) {
      return true;
    }
  }

  return false;
}

module.exports = { containsDuplicate, containsDuplicateCount, containsDuplicateSort };

// Link: https://leetcode.com/problems/contains-duplicate/description/
