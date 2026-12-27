// LeetCode 494 · Target Sum (Medium)
// https://leetcode.com/problems/target-sum/
//
// 1. IN PLAIN WORDS
//   Put + or - in front of every number. In how many ways is the result equal to target?
//
// 2. EXAMPLES
//   [1, 1, 1, 1, 1], 3  -> 5
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Two choices per number: 2^n. Many choices give the same sum.
//
// 4. THE PROPERTY
//   What matters is only WHICH sum you have and HOW MANY ways lead to it. A Map from sum to number of
//   ways merges equal situations.

// ---------------------------------------------------------------
// WAY 1 · Both signs
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function targetSumBrute(nums, target, index = 0) {
  if (index === nums.length) {
    if (target === 0) {
      return 1;
    }

    return 0;
  }

  const plus = targetSumBrute(nums, target - nums[index], index + 1);
  const minus = targetSumBrute(nums, target + nums[index], index + 1);

  return plus + minus;
}

// ---------------------------------------------------------------
// WAY 2 · Count ways per sum (write this one)
// time: O(n * sums)   space: O(sums)
// ---------------------------------------------------------------
function findTargetSumWays(nums, target) {
  let ways = new Map([[0, 1]]); // sum -> number of ways

  for (const num of nums) {
    const nextWays = new Map();

    for (const [sum, count] of ways) {
      for (const next of [sum + num, sum - num]) {
        const known = nextWays.get(next) || 0;
        nextWays.set(next, known + count);
      }
    }

    ways = nextWays;
    //> num, ways
  }

  return ways.get(target) || 0;
}

// DRY RUN of findTargetSumWays   (your own input: npm run dry 494 ...)
//   input: [1,2,1], 2
//
//   num | ways
//   ----|----------------------------
//   1   | {1→1, -1→1}
//   2   | {3→1, -1→1, 1→1, -3→1}
//   1   | {4→1, 2→2, 0→2, -2→2, -4→1}
//
//   answer: 2

// COMPARE
//   way                  time          space     right when
//   Both signs           O(2^n)        O(n)      say it first
//   Count ways per sum   O(n * sums)   O(sums)   the default answer
//
// REMEMBER
//   Equal situations -> store how often instead of repeating them.

module.exports = { targetSumBrute, findTargetSumWays };
