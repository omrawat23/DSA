// LeetCode 55 · Jump Game (Medium)
// https://leetcode.com/problems/jump-game/
//
// 1. IN PLAIN WORDS
//   Each number is the farthest jump from there. Can you get from the first to the last index?
//
// 2. EXAMPLES
//   [2, 3, 1, 1, 4]  -> true
//   [3, 2, 1, 0, 4]  -> false   everyone gets stuck at the 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every jump from every index visits the same places many times.
//
// 4. THE PROPERTY
//   If you can reach index i, you can reach everything before it. So one number says it all: the
//   farthest index reachable so far.

// ---------------------------------------------------------------
// WAY 1 · Try every jump
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function canJumpBrute(nums, index = 0) {
  if (index >= nums.length - 1) {
    return true;
  }

  for (let step = 1; step <= nums[index]; step++) {
    if (canJumpBrute(nums, index + step)) {
      return true;
    }
  }

  return false;
}

// ---------------------------------------------------------------
// WAY 2 · Farthest so far (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function canJump(nums) {
  let farthest = 0;

  for (let i = 0; i < nums.length; i++) {
    // A gap: nothing before can reach this index
    if (i > farthest) {
      return false;
    }

    farthest = Math.max(farthest, i + nums[i]);
    //> i, jump: nums[i], farthest
  }

  return true;
}

// DRY RUN of canJump   (your own input: npm run dry 55 ...)
//   input: [2,3,1,1,4]
//
//   i | jump | farthest
//   --|------|---------
//   0 | 2    | 2
//   1 | 3    | 4
//   2 | 1    | 4
//   3 | 1    | 4
//   4 | 4    | 8
//
//   answer: true

// COMPARE
//   way               time     space   right when
//   Try every jump    O(2^n)   O(n)    say it first
//   Farthest so far   O(n)     O(1)    the default answer
//
// FOLLOW-UPS
//   The smallest number of jumps (LC 45)? See Jump Game II.
//
// REMEMBER
//   Reachable places have no holes, so only the farthest one matters.

module.exports = { canJumpBrute, canJump };
