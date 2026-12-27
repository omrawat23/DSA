// LeetCode 198 · House Robber (Max Subset Sum No Adjacent) (Medium)
// https://leetcode.com/problems/house-robber/
// On your AlgoExpert list: number 22
//
// 1. IN PLAIN WORDS
//   Choose numbers for the largest sum, but never two neighbours. No number is negative.
//
// 2. EXAMPLES
//   [75, 105, 120, 75, 90, 135]  -> 330   75, 120, 135
//   []                           -> 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Each number is taken or skipped: 2^n choices. The best for "the rest from index 4" is
//   worked out again for every way of reaching it.
//
// 4. THE PROPERTY
//   Best up to here is the larger of: skip it (best up to the previous one), or take it
//   (best up to two back, plus this one).

// ---------------------------------------------------------------
// WAY 1 · Take or skip
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function robBrute(nums, index = 0) {
  if (index >= nums.length) {
    return 0;
  }

  const take = nums[index] + robBrute(nums, index + 2); // the neighbour is out
  const skip = robBrute(nums, index + 1);

  return Math.max(take, skip);
}

// ---------------------------------------------------------------
// WAY 2 · Table
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function robTable(nums) {
  // table[i] = best using only the first i numbers
  const table = [0];

  for (let i = 1; i <= nums.length; i++) {
    const skip = table[i - 1];
    let take = nums[i - 1];

    if (i >= 2) {
      take += table[i - 2];
    }

    table.push(Math.max(skip, take));
  }

  return table[nums.length];
}

// ---------------------------------------------------------------
// WAY 3 · Two variables (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function rob(nums) {
  let twoBack = 0; // best up to two before
  let oneBack = 0; // best up to the previous number

  for (const num of nums) {
    const take = twoBack + num;
    const skip = oneBack;
    const best = Math.max(take, skip);
    //> num, take, skip, best

    twoBack = oneBack;
    oneBack = best;
  }

  return oneBack;
}

// DRY RUN of rob   (your own input: npm run dry 198 ...)
//   input: [75,105,120,75,90,135]
//
//   num | take | skip | best
//   ----|------|------|-----
//   75  | 75   | 0    | 75
//   105 | 105  | 75   | 105
//   120 | 195  | 105  | 195
//   75  | 180  | 195  | 195
//   90  | 285  | 195  | 285
//   135 | 330  | 285  | 330
//
//   answer: 330

// COMPARE
//   way             time     space   right when
//   Take or skip    O(2^n)   O(n)    say it first
//   Table           O(n)     O(n)    you want to see which were chosen
//   Two variables   O(n)     O(1)    the default answer
//
// REMEMBER
//   Take or skip. Write both options in words first, then in code.

module.exports = { robBrute, robTable, rob };
