// LeetCode 11 · Container With Most Water (Medium)
// https://leetcode.com/problems/container-with-most-water/
// Also read: https://allahabadi.dev/blogs/dsa-interview-questions/container-with-most-water-javascript/
//
// 1. IN PLAIN WORDS
//   Each number is a wall. Pick two walls to hold the most water.
//     water = distance between them * the SHORTER wall
//   Traps: walls in between don't matter. Width is right - left, with no + 1.
//
// 2. EXAMPLES
//   [1, 8, 6, 2, 5, 4, 8, 3, 7]  -> 49   walls 8 and 7, 7 apart: 7 * 7
//   [1, 1]                       -> 1
//   [4, 3, 2, 1, 4]              -> 16   the two 4s, 4 apart
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Every pair gets measured, even pairs that obviously can't win.
//
// 4. THE PROPERTY
//   Start with the widest pair. The shorter wall sets the water level.
//   Keep that shorter wall and move the other one in: the width shrinks and the
//   level can't rise above the shorter wall. So EVERY remaining pair using the
//   shorter wall is worse. Drop it for good.
//   The array isn't sorted, but each comparison still discards one end.

// ---------------------------------------------------------------
// WAY 1 · Every pair                          O(n^2) time, O(1) space
// ---------------------------------------------------------------
function maxAreaBrute(height) {
  let best = 0;

  for (let left = 0; left < height.length; left++) {
    for (let right = left + 1; right < height.length; right++) {
      const width = right - left;
      const level = Math.min(height[left], height[right]);
      const water = width * level;

      best = Math.max(best, water);
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Two pointers (write this one)         O(n) time, O(1) space
// ---------------------------------------------------------------
function maxArea(height) {
  // Step 1: the widest container
  let left = 0;
  let right = height.length - 1;
  let best = 0;

  while (left < right) {
    // Step 2: measure it
    const width = right - left;
    const level = Math.min(height[left], height[right]);
    const water = width * level;
    //> left, right, leftWall: height[left], rightWall: height[right], width, water, bestBefore: best

    best = Math.max(best, water);

    // Step 3: drop the shorter wall, it has done its best.
    // On a tie either may go: a pair that beats this one needs two taller walls
    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }

  return best;
}

// DRY RUN of maxArea   (your own input: npm run dry 11 ...)
//   input: [1,8,6,2,5,4,8,3,7]
//
//   left | right | leftWall | rightWall | width | water | bestBefore
//   -----|-------|----------|-----------|-------|-------|-----------
//   0    | 8     | 1        | 7         | 8     | 8     | 0
//   1    | 8     | 8        | 7         | 7     | 49    | 8
//   1    | 7     | 8        | 3         | 6     | 18    | 49
//   1    | 6     | 8        | 8         | 5     | 40    | 49
//   1    | 5     | 8        | 4         | 4     | 16    | 49
//   1    | 4     | 8        | 5         | 3     | 15    | 49
//   1    | 3     | 8        | 2         | 2     | 4     | 49
//   1    | 2     | 8        | 6         | 1     | 6     | 49
//
//   answer: 49

// ---------------------------------------------------------------
// WAY 3 · Two pointers, skipping low walls      O(n) time, O(1) space
// ---------------------------------------------------------------
// After measuring, any wall no taller than the current level can't win either:
// less width and no more height. Jump past all of them.
function maxAreaSkip(height) {
  let left = 0;
  let right = height.length - 1;
  let best = 0;

  while (left < right) {
    const level = Math.min(height[left], height[right]);
    const water = (right - left) * level;
    best = Math.max(best, water);

    while (left < right && height[left] <= level) {
      left++;
    }

    while (left < right && height[right] <= level) {
      right--;
    }
  }

  return best;
}

// COMPARE
//   way             time     space   right when
//   every pair      O(n^2)   O(1)    say it first
//   two pointers    O(n)     O(1)    the default answer
//   with skipping   O(n)     O(1)    same order, fewer measurements
//
// FOLLOW-UPS
//   Why not move the taller wall?  The shorter one still caps the level, so nothing can improve.
//   Water BETWEEN all the bars?    A different problem: Trapping Rain Water (LC 42).
//
// REMEMBER
//   Move the shorter wall: it has already seen its best partner.
//   brute force -> measuring hopeless pairs -> shorter wall is finished -> two pointers

module.exports = { maxAreaBrute, maxArea, maxAreaSkip };
