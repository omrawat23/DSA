// LeetCode 974 · Subarray Sums Divisible by K (Medium, optional)
// https://leetcode.com/problems/subarray-sums-divisible-by-k/
//
// 1. IN PLAIN WORDS
//   How many contiguous stretches have a sum that k divides exactly?
//   Traps: 0 is divisible by k. Numbers can be negative, and JS gives -2 % 5 = -2.
//
// 2. EXAMPLES
//   [4, 5, 0, -2, -3, 1], 5  -> 7
//   [5], 9                   -> 0
//   [5, 0], 5                -> 3   [5], [0], [5, 0]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Try every start for every end. For a fixed end that loop only answers:
//   "how many earlier prefixes leave a difference that k divides?"
//
// 4. THE PROPERTY
//   Two numbers differ by a multiple of k exactly when they leave the same
//   remainder: 14 and 4 both leave 4 when divided by 5, and 14 - 4 = 10.
//   So ask: "how many earlier prefixes had MY remainder?" -> count remainders.

// ---------------------------------------------------------------
// WAY 1 · Every start, running sum            O(n^2) time, O(1) space
// ---------------------------------------------------------------
function subarraysDivByKBrute(nums, k) {
  let count = 0;

  for (let start = 0; start < nums.length; start++) {
    let sum = 0;

    for (let end = start; end < nums.length; end++) {
      sum += nums[end];

      // -0 === 0 is true in JS, so negative multiples are fine here
      if (sum % k === 0) {
        count++;
      }
    }
  }

  return count;
}

// ---------------------------------------------------------------
// WAY 2 · Remainder + Map (write this one)      O(n) time, O(k) space
// ---------------------------------------------------------------
function subarraysDivByK(nums, k) {
  // Step 1: remainder -> times seen. The empty prefix has remainder 0
  const seen = new Map();
  seen.set(0, 1);

  let prefix = 0;
  let count = 0;

  for (let i = 0; i < nums.length; i++) {
    prefix += nums[i];

    // Step 2: remainder, pushed into 0..k-1. -2 and 3 are the same place mod 5
    let remainder = prefix % k;

    if (remainder < 0) {
      remainder += k;
    }

    // Step 3: each earlier prefix with this remainder starts a valid stretch
    const matches = seen.get(remainder) || 0;
    //> i, num: nums[i], prefix, remainder, seenBefore: seen, matches
    count += matches;

    // Step 4: store after asking
    seen.set(remainder, matches + 1);
  }

  return count;
}

// DRY RUN of subarraysDivByK   (your own input: npm run dry 974 ...)
//   input: [4,5,0,-2,-3,1], 5
//
//   i | num | prefix | remainder | seenBefore      | matches
//   --|-----|--------|-----------|-----------------|--------
//   0 | 4   | 4      | 4         | {0→1}           | 0
//   1 | 5   | 9      | 4         | {0→1, 4→1}      | 1
//   2 | 0   | 9      | 4         | {0→1, 4→2}      | 2
//   3 | -2  | 7      | 2         | {0→1, 4→3}      | 0
//   4 | -3  | 4      | 4         | {0→1, 4→3, 2→1} | 3
//   5 | 1   | 5      | 0         | {0→1, 4→4, 2→1} | 1
//
//   answer: 7

// ---------------------------------------------------------------
// WAY 3 · Count remainders, then pair them up   O(n + k) time, O(k) space
// ---------------------------------------------------------------
// If c prefixes share a remainder, ANY two of them make a valid stretch.
// Number of pairs from c things = c * (c - 1) / 2.
function subarraysDivByKPairs(nums, k) {
  // Remainders are 0..k-1, so an array works as the Map
  const seen = new Array(k).fill(0);
  seen[0] = 1; // the empty prefix

  let prefix = 0;

  for (const num of nums) {
    prefix += num;

    let remainder = prefix % k;

    if (remainder < 0) {
      remainder += k;
    }

    seen[remainder]++;
  }

  let count = 0;

  for (const c of seen) {
    const pairs = (c * (c - 1)) / 2;
    count += pairs;
  }

  return count;
}

// COMPARE
//   way              time       space   right when
//   every start      O(n^2)     O(1)    small n
//   remainder + Map  O(n)       O(k)    the default answer; at most k entries
//   pair them up     O(n + k)   O(k)    k is small; a nice proof of why way 2 works
//
// FOLLOW-UPS
//   Does one exist with length >= 2 (LC 523)?  Store the first index of each remainder.
//   JS trap: % keeps the sign of the left number. Always fix negative remainders.
//
// REMEMBER
//   LC 560 asks for "prefix - k". This asks for "same remainder". The rest is identical.
//   brute force -> trying every start -> equal remainders -> count remainders

module.exports = { subarraysDivByKBrute, subarraysDivByK, subarraysDivByKPairs };
