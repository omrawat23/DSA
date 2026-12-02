// LeetCode 347: Top K Frequent Elements
// Return the k values that appear most often.
//
// Chain:
//   brute force -> re-count every value by scanning the array, then sort
//   bottleneck  -> counting the same values again and again
//   property    -> count once in a Map; a count can never be more than n
//   fix         -> drop values into buckets indexed by count, O(n)
//
// My mistakes (from the Gemini session):
// - map.get(nums[i] || 0) puts the default on the key.
//   It must be (map.get(nums[i]) || 0) + 1.
// - Stored the index (map.set(nums[i], i)) instead of the count.
// - Returned early inside the counting loop.
//   Counting has to finish before you can rank anything.
//
// JS concept: new Array(n).fill([]) puts the SAME array in every slot.
// Create each bucket separately.

// Buckets: O(n) time, O(n) space.
// buckets[c] holds every value that appeared exactly c times.
function topKFrequent(nums, k) {
  // Step 1: count each value
  const count = new Map(); // value -> count

  for (const num of nums) {
    const oldCount = count.get(num) || 0;
    count.set(num, oldCount + 1);
  }

  // Step 2: one empty bucket for every possible count, 0 to n
  const buckets = [];

  for (let c = 0; c <= nums.length; c++) {
    buckets.push([]);
  }

  // Step 3: put each value in the bucket for its count
  for (const [num, c] of count) {
    buckets[c].push(num);
  }

  // Step 4: walk from the highest count down, take k values
  const result = [];

  for (let c = buckets.length - 1; c >= 1; c--) {
    for (const num of buckets[c]) {
      result.push(num);

      if (result.length === k) {
        return result;
      }
    }
  }

  return result;
}

// Sort: O(n + u log u) time, u = number of distinct values.
// Shorter to write; fine when u is small.
function topKFrequentSort(nums, k) {
  const count = new Map(); // value -> count

  for (const num of nums) {
    const oldCount = count.get(num) || 0;
    count.set(num, oldCount + 1);
  }

  // entries look like [value, count]
  const entries = [...count.entries()];
  entries.sort((a, b) => b[1] - a[1]); // highest count first

  const result = [];

  for (let i = 0; i < k; i++) {
    const value = entries[i][0];
    result.push(value);
  }

  return result;
}

module.exports = { topKFrequent, topKFrequentSort };

// Link: https://leetcode.com/problems/top-k-frequent-elements/description/
