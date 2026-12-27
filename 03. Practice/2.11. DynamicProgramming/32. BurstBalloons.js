// LeetCode 312 · Burst Balloons (Hard)
// https://leetcode.com/problems/burst-balloons/
//
// 1. IN PLAIN WORDS
//   Bursting a balloon pays left neighbour * balloon * right neighbour (1 where there's no neighbour).
//   Then its neighbours stand next to each other. What's the most you can earn?
//
// 2. EXAMPLES
//   [3, 1, 5, 8]  -> 167
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Every order of bursting: n!. And after the first burst, both sides still depend on each other.
//
// 4. THE PROPERTY
//   Think of the balloon that bursts LAST. When it goes, everything else is gone, so its neighbours are
//   the borders. And its left and right side never meet: two independent problems.

// ---------------------------------------------------------------
// WAY 1 · Every order
// time: O(n * n!)   space: O(n^2)
// ---------------------------------------------------------------
function burstBrute(nums) {
  let best = 0;

  for (let i = 0; i < nums.length; i++) {
    const left = nums[i - 1] ?? 1; // 1 only where nothing is there. A 0 stays 0
    const right = nums[i + 1] ?? 1;
    const rest = nums.filter((_, index) => index !== i);
    best = Math.max(best, left * nums[i] * right + burstBrute(rest));
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Last balloon in each range (write this one)
// time: O(n^3)   space: O(n^2)
// ---------------------------------------------------------------
function maxCoins(nums) {
  // Borders of value 1 that never burst
  const values = [1, ...nums, 1];
  const n = values.length;

  // best[left][right] = most for everything strictly BETWEEN left and right
  const best = [];

  for (let i = 0; i < n; i++) {
    best.push(new Array(n).fill(0));
  }

  // Small ranges first, because bigger ones are built from them
  for (let width = 2; width < n; width++) {
    for (let left = 0; left + width < n; left++) {
      const right = left + width;

      for (let last = left + 1; last < right; last++) {
        const pays = values[left] * values[last] * values[right];
        const total = best[left][last] + pays + best[last][right];
        best[left][right] = Math.max(best[left][right], total);
      }
      //> between: values.slice(left + 1, right), borders: [values[left], values[right]], best: best[left][right]
    }
  }

  return best[0][n - 1];
}

// DRY RUN of maxCoins   (your own input: npm run dry 312 ...)
//   input: [3,1,5,8]
//
//   between      | borders | best
//   -------------|---------|-----
//   [3]          | [1, 1]  | 3
//   [1]          | [3, 5]  | 15
//   [5]          | [1, 8]  | 40
//   [8]          | [5, 1]  | 40
//   [3, 1]       | [1, 5]  | 30
//   [1, 5]       | [3, 8]  | 135
//   [5, 8]       | [1, 1]  | 48
//   [3, 1, 5]    | [1, 8]  | 159
//   [1, 5, 8]    | [3, 1]  | 159
//   [3, 1, 5, 8] | [1, 1]  | 167
//
//   answer: 167

// COMPARE
//   way                          time        space    right when
//   Every order                  O(n * n!)   O(n^2)   say it first
//   Last balloon in each range   O(n^3)      O(n^2)   the default answer
//
// REMEMBER
//   If the first choice tangles the parts, choose the LAST one. DP over ranges: short before long.

module.exports = { burstBrute, maxCoins };
