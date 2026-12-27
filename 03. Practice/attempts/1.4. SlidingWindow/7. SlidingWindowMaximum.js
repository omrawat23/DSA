// LeetCode 239 · Sliding Window Maximum (Hard, optional)
// https://leetcode.com/problems/sliding-window-maximum/
//
// 1. IN PLAIN WORDS
//   A window of k numbers slides right one step at a time.
//   Return the largest number in each position of the window.
//   Traps: there are n - k + 1 answers. Numbers can be negative.
//
// 2. EXAMPLES
//   [1, 3, -1, -3, 5, 3, 6, 7], 3  -> [3, 3, 5, 5, 6, 7]
//   [1], 1                         -> [1]
//   [9, 8, 7], 2                   -> [9, 8]
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 239

// Move 2: the dumbest thing that works
function brute(nums, k) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(nums, k) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
