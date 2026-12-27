// LeetCode 53 · Maximum Subarray (Kadane's Algorithm) (Medium)
// https://leetcode.com/problems/maximum-subarray/
// On your AlgoExpert list: number 26
//
// 1. IN PLAIN WORDS
//   Find the largest sum of a contiguous stretch with at least one number.
//
// 2. EXAMPLES
//   [-2, 1, -3, 4, -1, 2, 1, -5, 4]  -> 6    4, -1, 2, 1
//   [-3, -1]                         -> -1   not 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Try every start and every end. For each end we search all starts again.
//
// 4. THE PROPERTY
//   Ask: "what's the best stretch that ENDS here?" It's either this number alone, or this
//   number added to the best stretch ending just before. One earlier answer is enough.
//
// FROM YOUR NOTION
//   you had two correct versions. The one marked "my code", collected numbers that raised
//   a total, but it skipped numbers, so the result was no longer contiguous.

// ---------------------------------------------------------------
// WAY 1 · Every start and end
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function maxSubArrayBrute(nums) {
  let best = -Infinity;

  for (let start = 0; start < nums.length; start++) {
    let sum = 0;

    for (let end = start; end < nums.length; end++) {
      sum += nums[end];
      best = Math.max(best, sum);
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Best prefix before me
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
// A stretch = prefix now - an earlier prefix. For the biggest result, subtract the smallest.
// It's Best Time to Buy and Sell Stock, played on the prefix sums.
function maxSubArrayPrefix(nums) {
  let prefix = 0;
  let smallestBefore = 0;
  let best = -Infinity;

  for (const num of nums) {
    prefix += num;
    best = Math.max(best, prefix - smallestBefore);
    smallestBefore = Math.min(smallestBefore, prefix);
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 3 · Kadane (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function maxSubArray(nums) {
  // Start with the first number, not 0, or an all-negative list gives 0
  let endingHere = nums[0];
  let best = nums[0];

  for (let i = 1; i < nums.length; i++) {
    // Extend the old stretch, or start again at this number?
    const extended = endingHere + nums[i];
    endingHere = Math.max(nums[i], extended);
    best = Math.max(best, endingHere);
    //> i, num: nums[i], extended, endingHere, best
  }

  return best;
}

// DRY RUN of maxSubArray   (your own input: npm run dry 53 ...)
//   input: [-2,1,-3,4,-1,2,1,-5,4]
//
//   i | num | extended | endingHere | best
//   --|-----|----------|------------|-----
//   1 | 1   | -1       | 1          | 1
//   2 | -3  | -2       | -2         | 1
//   3 | 4   | 2        | 4          | 4
//   4 | -1  | 3        | 3          | 4
//   5 | 2   | 5        | 5          | 5
//   6 | 1   | 6        | 6          | 6
//   7 | -5  | 1        | 1          | 6
//   8 | 4   | 5        | 5          | 6
//
//   answer: 6

// COMPARE
//   way                     time     space   right when
//   Every start and end     O(n^2)   O(1)    say it first
//   Best prefix before me   O(n)     O(1)    you think in prefix sums
//   Kadane                  O(n)     O(1)    the default answer
//
// REMEMBER
//   "Best answer that ends HERE" is the most useful question in DP on arrays.

module.exports = { maxSubArrayBrute, maxSubArrayPrefix, maxSubArray };
