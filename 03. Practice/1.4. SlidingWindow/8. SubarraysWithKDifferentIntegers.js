// LeetCode 992 · Subarrays with K Different Integers (Hard, optional)
// https://leetcode.com/problems/subarrays-with-k-different-integers/
//
// 1. IN PLAIN WORDS
//   How many contiguous stretches contain EXACTLY k different numbers?
//   Traps: count them, don't find the longest. Repeats inside are fine.
//
// 2. EXAMPLES
//   [1, 2, 1, 2, 3], 2  -> 7   [1,2] [2,1] [1,2] [2,3] [1,2,1] [2,1,2] [1,2,1,2]
//   [1, 2, 1, 3, 4], 3  -> 3   [1,2,1,3] [2,1,3] [1,3,4]
//   [1, 1], 2           -> 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   From every start, extend while counting different numbers. The set of numbers
//   is rebuilt for each start.
//
// 4. THE PROPERTY
//   A normal window fails on "exactly k": for one right end there are SEVERAL good
//   left ends, so there's no single place to stop shrinking.
//   But "at most k" has a clear stop: shrink only while there are more than k. And
//     exactly k = (at most k) - (at most k - 1)

// ---------------------------------------------------------------
// WAY 1 · Extend from every start             O(n^2) time, O(n) space
// ---------------------------------------------------------------
function subarraysWithKDistinctBrute(nums, k) {
  let total = 0;

  for (let start = 0; start < nums.length; start++) {
    const different = new Set();

    for (let end = start; end < nums.length; end++) {
      different.add(nums[end]);

      if (different.size === k) {
        total++;
      }

      if (different.size > k) {
        break; // it can only go up
      }
    }
  }

  return total;
}

// ---------------------------------------------------------------
// WAY 2 · At most k, minus at most k - 1 (write this one)
//                                               O(n) time, O(n) space
// ---------------------------------------------------------------
function countAtMost(nums, k) {
  const count = new Map(); // number -> copies in the window
  let left = 0;
  let total = 0;

  for (let right = 0; right < nums.length; right++) {
    // Step 1: grow
    const oldCount = count.get(nums[right]) || 0;
    count.set(nums[right], oldCount + 1);

    // Step 2: too many different numbers? Shrink
    while (count.size > k) {
      const leaving = nums[left];
      const remaining = count.get(leaving) - 1;

      if (remaining === 0) {
        count.delete(leaving); // must go, because we read count.size
      } else {
        count.set(leaving, remaining);
      }

      left++;
    }

    // Step 3: every start from left to right gives a valid stretch ending here
    const stretches = right - left + 1;
    total += stretches;
    //> atMost: k, right, num: nums[right], left, window: nums.slice(left, right + 1), stretches, total
  }

  return total;
}

function subarraysWithKDistinct(nums, k) {
  const atMostK = countAtMost(nums, k);
  const atMostOneLess = countAtMost(nums, k - 1);

  return atMostK - atMostOneLess;
}

// DRY RUN of subarraysWithKDistinct   (your own input: npm run dry 992 ...)
//   input: [1,2,1,2,3], 2
//
//   atMost | right | num | left | window       | stretches | total
//   -------|-------|-----|------|--------------|-----------|------
//   2      | 0     | 1   | 0    | [1]          | 1         | 1
//   2      | 1     | 2   | 0    | [1, 2]       | 2         | 3
//   2      | 2     | 1   | 0    | [1, 2, 1]    | 3         | 6
//   2      | 3     | 2   | 0    | [1, 2, 1, 2] | 4         | 10
//   2      | 4     | 3   | 3    | [2, 3]       | 2         | 12
//   1      | 0     | 1   | 0    | [1]          | 1         | 1
//   1      | 1     | 2   | 1    | [2]          | 1         | 2
//   1      | 2     | 1   | 2    | [1]          | 1         | 3
//   1      | 3     | 2   | 3    | [2]          | 1         | 4
//   1      | 4     | 3   | 4    | [3]          | 1         | 5
//
//   answer: 7

// ---------------------------------------------------------------
// WAY 3 · One pass, counting the spare starts   O(n) time, O(n) space
// ---------------------------------------------------------------
// Keep the SHORTEST window with k different numbers. "spare" counts how many
// numbers just before it could be put back without changing the set.
// Good starts for this end = spare + 1.
function subarraysWithKDistinctOnePass(nums, k) {
  const count = new Map();
  let left = 0;
  let spare = 0;
  let total = 0;

  for (let right = 0; right < nums.length; right++) {
    const oldCount = count.get(nums[right]) || 0;
    count.set(nums[right], oldCount + 1);

    // Step 1: one number too many. nums[left] is a last copy (step 2 made sure),
    // so dropping it is enough. The old spare starts would bring it back, so reset
    if (count.size > k) {
      count.delete(nums[left]);
      left++;
      spare = 0;
    }

    // Step 2: while the first number has another copy inside, it's spare
    while (count.size === k && count.get(nums[left]) > 1) {
      count.set(nums[left], count.get(nums[left]) - 1);
      left++;
      spare++;
    }

    // Step 3: the shortest window, plus one for each spare start
    if (count.size === k) {
      total += spare + 1;
    }
  }

  return total;
}

// COMPARE
//   way               time     space   right when
//   every start       O(n^2)   O(n)    say it first
//   at most - at most O(n)     O(n)    the default answer; the trick works on many problems
//   one pass          O(n)     O(n)    a live stream; harder to explain
//
// FOLLOW-UPS
//   Exactly k odd numbers (LC 1248), sum exactly k with 0s and 1s (LC 930)?  Same subtraction.
//   JS trap: map.size still counts a key whose value is 0. Delete it.
//
// REMEMBER
//   "Exactly k" is hard for a window, "at most k" is easy. Subtract two easy ones.
//   Stretches ending at right = right - left + 1.
//   brute force -> rebuilding the set -> at most k only shrinks one way -> two windows

module.exports = {
  subarraysWithKDistinctBrute,
  subarraysWithKDistinct,
  subarraysWithKDistinctOnePass,
};
