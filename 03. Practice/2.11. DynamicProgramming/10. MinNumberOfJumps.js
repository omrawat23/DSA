// LeetCode 45 · Jump Game II (Min Number of Jumps) (Medium)
// https://leetcode.com/problems/jump-game-ii/
// On your AlgoExpert list: number 50
//
// 1. IN PLAIN WORDS
//   Each number is the farthest you can jump from there. What's the smallest number of jumps from
//   the first to the last index? It's always possible.
//
// 2. EXAMPLES
//   [2, 3, 1, 1, 4]  -> 2   index 0 -> 1 -> 4
//   [0]              -> 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each index, look back at every index that can reach it: O(n^2).
//
// 4. THE PROPERTY
//   Think in rounds, like BFS: with one jump I can be anywhere up to X. While walking through
//   that zone, note the farthest place the NEXT jump can reach. At the zone's end, jump.

// ---------------------------------------------------------------
// WAY 1 · Look back
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function jumpTable(nums) {
  const jumps = new Array(nums.length).fill(Infinity);
  jumps[0] = 0;

  for (let i = 1; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      const canReach = j + nums[j] >= i;

      if (canReach) {
        jumps[i] = Math.min(jumps[i], jumps[j] + 1);
      }
    }
  }

  return jumps[nums.length - 1];
}

// ---------------------------------------------------------------
// WAY 2 · Zones (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function jump(nums) {
  let jumps = 0;
  let zoneEnd = 0; // the farthest index reachable with "jumps" jumps
  let farthest = 0; // the farthest reachable with one more

  // Stop before the last index: once there, no further jump is needed
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    //> i, reach: i + nums[i], farthest, zoneEnd, jumps

    if (i === zoneEnd) {
      jumps++; // the zone is used up, so I must jump now
      zoneEnd = farthest;
    }
  }

  return jumps;
}

// DRY RUN of jump   (your own input: npm run dry 45 ...)
//   input: [2,3,1,1,4]
//
//   i | reach | farthest | zoneEnd | jumps
//   --|-------|----------|---------|------
//   0 | 2     | 2        | 0       | 0
//   1 | 4     | 4        | 2       | 1
//   2 | 3     | 4        | 2       | 1
//   3 | 4     | 4        | 4       | 2
//
//   answer: 2

// COMPARE
//   way         time     space   right when
//   Look back   O(n^2)   O(n)    the plain DP
//   Zones       O(n)     O(1)    the default answer
//
// REMEMBER
//   You don't have to decide where to jump, only when.

module.exports = { jumpTable, jump };
