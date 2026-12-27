// LeetCode 560 · Subarray Sum Equals K (Medium)
// https://leetcode.com/problems/subarray-sum-equals-k/
//
// 1. IN PLAIN WORDS
//   How many contiguous stretches add up to exactly k?
//   Traps: count them, don't list them. Numbers can be negative or 0.
//
// 2. EXAMPLES
//   [1, 1, 1], 2        -> 2   indexes 0-1 and 1-2
//   [1, 2, 3], 3        -> 2   [1, 2] and [3]
//   [1, -1, 0], 0       -> 3   [1, -1], [0], [1, -1, 0]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Try every start and every end and add up each stretch.
//   For a fixed end, the starts are searched one by one, only to answer:
//   "how many starts make this stretch equal k?"
//
// 4. THE PROPERTY
//   stretch = prefix at the end - prefix before the start
//   I want stretch = k, so I need: earlier prefix = current prefix - k.
//   "How many times have I seen prefix - k?" is a lookup -> Map of counts.
//   This is Two Sum again, on prefix sums, with subtraction.

// ---------------------------------------------------------------
// WAY 1 · Every start, every end, add it up   O(n^3) time, O(1) space
// ---------------------------------------------------------------
function subarraySumBrute(nums, k) {
  let count = 0;

  for (let start = 0; start < nums.length; start++) {
    for (let end = start; end < nums.length; end++) {
      let sum = 0;

      for (let i = start; i <= end; i++) {
        sum += nums[i];
      }

      if (sum === k) {
        count++;
      }
    }
  }

  return count;
}

// ---------------------------------------------------------------
// WAY 2 · Keep the sum while the end moves    O(n^2) time, O(1) space
// ---------------------------------------------------------------
// Moving end by one adds one number. No need to start the sum again.
function subarraySumRunning(nums, k) {
  let count = 0;

  for (let start = 0; start < nums.length; start++) {
    let sum = 0;

    for (let end = start; end < nums.length; end++) {
      sum += nums[end];

      if (sum === k) {
        count++; // don't stop: 0s and negatives can bring the sum back to k
      }
    }
  }

  return count;
}

// ---------------------------------------------------------------
// WAY 3 · Prefix array, every pair            O(n^2) time, O(n) space
// ---------------------------------------------------------------
// No faster than way 2, but it shows the pair hiding in the problem:
// find prefix[j] - prefix[i] = k. That's what makes way 4 possible.
function subarraySumPrefix(nums, k) {
  const prefix = [0];

  for (let i = 0; i < nums.length; i++) {
    prefix.push(prefix[i] + nums[i]);
  }

  let count = 0;

  for (let i = 0; i < prefix.length; i++) {
    for (let j = i + 1; j < prefix.length; j++) {
      if (prefix[j] - prefix[i] === k) {
        count++;
      }
    }
  }

  return count;
}

// ---------------------------------------------------------------
// WAY 4 · Prefix + Map (write this one)          O(n) time, O(n) space
// ---------------------------------------------------------------
function subarraySum(nums, k) {
  // Step 1: prefix value -> how many times it was seen.
  // The empty prefix (sum 0) counts once, for stretches that start at index 0
  const seen = new Map();
  seen.set(0, 1);

  let prefix = 0;
  let count = 0;

  for (let i = 0; i < nums.length; i++) {
    // Step 2: total up to here
    prefix += nums[i];

    // Step 3: which earlier prefix would leave exactly k?
    const need = prefix - k;
    const matches = seen.get(need) || 0;
    //> i, num: nums[i], prefix, need, seenBefore: seen, matches

    // Step 4: every match is a different start for a stretch ending here
    count += matches;

    // Step 5: store AFTER asking, or k = 0 would match the empty stretch
    const oldCount = seen.get(prefix) || 0;
    seen.set(prefix, oldCount + 1);
  }

  return count;
}

// DRY RUN of subarraySum   (your own input: npm run dry 560 ...)
//   input: [1,2,3,-3,3], 3
//
//   i | num | prefix | need | seenBefore           | matches
//   --|-----|--------|------|----------------------|--------
//   0 | 1   | 1      | -2   | {0→1}                | 0
//   1 | 2   | 3      | 0    | {0→1, 1→1}           | 1
//   2 | 3   | 6      | 3    | {0→1, 1→1, 3→1}      | 1
//   3 | -3  | 3      | 0    | {0→1, 1→1, 3→1, 6→1} | 1
//   4 | 3   | 6      | 3    | {0→1, 1→1, 3→2, 6→1} | 2
//
//   answer: 5

// COMPARE
//   way           time     space   right when
//   add each up   O(n^3)   O(1)    say it first
//   running sum   O(n^2)   O(1)    small n, no extra memory
//   prefix pairs  O(n^2)   O(n)    a stepping stone
//   prefix + Map  O(n)     O(n)    the default answer
//
// FOLLOW-UPS
//   Why not a sliding window?  A negative number means growing the window can shrink the sum,
//                              so "too big, move left" is no longer safe.
//                              With only positive numbers a window works, in O(1) space.
//   Longest stretch?           Store the FIRST index of each prefix instead of a count (LC 525).
//   Sum divisible by k?        Store remainders (LC 974).
//
// REMEMBER
//   Stretch sum = target -> "have I seen prefix - target?" Start the Map with 0 -> 1.
//   brute force -> trying every start -> need an earlier prefix - k -> prefix + Map
//   Your old bug: new Set() here. You need counts, so it must be a Map.

module.exports = {
  subarraySumBrute,
  subarraySumRunning,
  subarraySumPrefix,
  subarraySum,
};
