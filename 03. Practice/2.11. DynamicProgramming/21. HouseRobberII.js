// LeetCode 213 · House Robber II (Medium)
// https://leetcode.com/problems/house-robber-ii/
//
// 1. IN PLAIN WORDS
//   House Robber, but the houses stand in a circle: the first and last are neighbours.
//
// 2. EXAMPLES
//   [2, 3, 2]     -> 3
//   [1, 2, 3, 1]  -> 4
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Take or skip each house: 2^n.
//
// 4. THE PROPERTY
//   The first and the last can't both be taken. So the answer is the better of two normal rows: without
//   the last house, or without the first.

// ---------------------------------------------------------------
// WAY 1 · Every group of houses
// time: O(n * 2^n)   space: O(1)
// ---------------------------------------------------------------
function robCircleBrute(nums) {
  const n = nums.length;

  if (n === 1) {
    return nums[0];
  }

  let best = 0;

  for (let mask = 0; mask < 2 ** n; mask++) {
    let sum = 0;
    let isAllowed = true;

    for (let i = 0; i < n; i++) {
      const isTaken = (mask & (1 << i)) !== 0;
      const nextTaken = (mask & (1 << ((i + 1) % n))) !== 0;

      if (isTaken && nextTaken) {
        isAllowed = false;
      }

      if (isTaken) {
        sum += nums[i];
      }
    }

    if (isAllowed) {
      best = Math.max(best, sum);
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Two rows (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function robRow(nums, start, end) {
  let twoBack = 0;
  let oneBack = 0;

  for (let i = start; i <= end; i++) {
    const best = Math.max(oneBack, twoBack + nums[i]);
    twoBack = oneBack;
    oneBack = best;
  }

  return oneBack;
}

function robCircle(nums) {
  if (nums.length === 1) {
    return nums[0]; // both rows below would be empty
  }

  const withoutLast = robRow(nums, 0, nums.length - 2);
  const withoutFirst = robRow(nums, 1, nums.length - 1);
  //> withoutLast, withoutFirst

  return Math.max(withoutLast, withoutFirst);
}

// DRY RUN of robCircle   (your own input: npm run dry 213 ...)
//   input: [2,3,2]
//
//   withoutLast | withoutFirst
//   ------------|-------------
//   3           | 3
//
//   answer: 3

// COMPARE
//   way                     time         space   right when
//   Every group of houses   O(n * 2^n)   O(1)    say it first
//   Two rows                O(n)         O(1)    the default answer
//
// REMEMBER
//   A circle -> cut it open in every way that matters, and solve the straight version.

module.exports = { robCircleBrute, robCircle };
