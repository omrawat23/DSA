// LeetCode 347 · Top K Frequent Elements (Medium)
// https://leetcode.com/problems/top-k-frequent-elements/
//
// 1. IN PLAIN WORDS
//   Return the k values that appear most often. Any order is accepted.
//   Traps: return the values, not their counts. The answer is guaranteed unique.
//
// 2. EXAMPLES
//   [1, 1, 1, 2, 2, 3], 2  -> [1, 2]
//   [1], 1                 -> [1]
//   [4, -1, 4, -1, -1], 1  -> [-1]   negative values can win
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 347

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
