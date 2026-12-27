// LeetCode 209 · Minimum Size Subarray Sum (Medium)
// https://leetcode.com/problems/minimum-size-subarray-sum/
//
// 1. IN PLAIN WORDS
//   All numbers are positive. Find the length of the SHORTEST contiguous stretch
//   whose sum is at least target. None -> 0.
//   Traps: "at least", not "exactly". Target is the first argument.
//
// 2. EXAMPLES
//   7, [2, 3, 1, 2, 4, 3]  -> 2   4 + 3
//   4, [1, 4, 4]           -> 1
//   11, [1, 1, 1, 1]       -> 0   the whole array isn't enough
//
// 3. WHY THE FIRST IDEA IS SLOW
//   From each start, add numbers until the sum is big enough. The next start adds
//   nearly the same numbers again. New sum = old sum - one number from the left.
//
// 4. THE PROPERTY
//   Positive numbers only: adding on the right always raises the sum, and dropping
//   from the left always lowers it. So when the window is big enough, shrink it, and
//   the dropped start is finished: a later end would only make it longer.

// ---------------------------------------------------------------
// WAY 1 · Extend from every start             O(n^2) time, O(1) space
// ---------------------------------------------------------------
function minSubArrayLenBrute(target, nums) {
  let best = Infinity;

  for (let start = 0; start < nums.length; start++) {
    let sum = 0;

    for (let end = start; end < nums.length; end++) {
      sum += nums[end];

      if (sum >= target) {
        const length = end - start + 1;
        best = Math.min(best, length);
        break; // longer won't be shorter
      }
    }
  }

  if (best === Infinity) {
    return 0;
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Prefix sums + binary search    O(n log n) time, O(n) space
// ---------------------------------------------------------------
// Positive numbers make the prefix sums strictly rising, which means sorted.
// For each start, binary search the first end that is big enough.
function minSubArrayLenBinary(target, nums) {
  const prefix = [0];

  for (let i = 0; i < nums.length; i++) {
    prefix.push(prefix[i] + nums[i]);
  }

  let best = Infinity;

  for (let start = 0; start < nums.length; start++) {
    // Need prefix[end] - prefix[start] >= target
    const need = prefix[start] + target;

    // First position whose prefix is >= need
    let low = start + 1;
    let high = prefix.length; // one past the end means "not found"

    while (low < high) {
      const middle = Math.floor((low + high) / 2);

      if (prefix[middle] >= need) {
        high = middle; // could be the answer, keep it
      } else {
        low = middle + 1;
      }
    }

    if (low < prefix.length) {
      best = Math.min(best, low - start);
    }
  }

  if (best === Infinity) {
    return 0;
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 3 · Sliding window (write this one)       O(n) time, O(1) space
// ---------------------------------------------------------------
function minSubArrayLen(target, nums) {
  // Step 1: the state of the window is just its sum
  let left = 0;
  let sum = 0;
  let best = Infinity;

  for (let right = 0; right < nums.length; right++) {
    // Step 2: grow
    sum += nums[right];

    // Step 3: while it's big enough, record it and try one shorter.
    // Measure INSIDE the loop, because here we want the shortest valid window
    while (sum >= target) {
      const length = right - left + 1;
      best = Math.min(best, length);
      //> right, left, window: nums.slice(left, right + 1), sum, length, best

      sum -= nums[left];
      left++;
    }
  }

  // Step 4: nothing ever reached the target
  if (best === Infinity) {
    return 0;
  }

  return best;
}

// DRY RUN of minSubArrayLen   (your own input: npm run dry 209 ...)
//   input: 7, [2,3,1,2,4,3]
//
//   right | left | window       | sum | length | best
//   ------|------|--------------|-----|--------|-----
//   3     | 0    | [2, 3, 1, 2] | 8   | 4      | 4
//   4     | 1    | [3, 1, 2, 4] | 10  | 4      | 4
//   4     | 2    | [1, 2, 4]    | 7   | 3      | 3
//   5     | 3    | [2, 4, 3]    | 9   | 3      | 3
//   5     | 4    | [4, 3]       | 7   | 2      | 2
//
//   answer: 2

// (The table shows only the moments when the window is big enough.)
//
// COMPARE
//   way               time         space   right when
//   every start       O(n^2)       O(1)    say it first
//   prefix + binary   O(n log n)   O(n)    the interviewer asks for the O(n log n) version
//   window            O(n)         O(1)    the default answer
//
// FOLLOW-UPS
//   Negative numbers (LC 862)?  The window breaks. Use prefix sums with a deque.
//
// REMEMBER
//   LONGEST valid window  -> shrink while broken, measure after the loop.
//   SHORTEST valid window -> shrink while valid, measure inside the loop.
//   brute force -> re-adding overlapping stretches -> positive sums only rise -> window

module.exports = { minSubArrayLenBrute, minSubArrayLenBinary, minSubArrayLen };
