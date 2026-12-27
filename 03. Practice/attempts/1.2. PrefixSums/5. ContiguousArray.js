// LeetCode 525 · Contiguous Array (Medium)
// https://leetcode.com/problems/contiguous-array/
//
// 1. IN PLAIN WORDS
//   The array holds only 0s and 1s. Find the LENGTH of the longest contiguous
//   stretch with as many 0s as 1s.
//   Traps: length, not the stretch. None -> 0.
//
// 2. EXAMPLES
//   [0, 1]                 -> 2
//   [0, 1, 0]              -> 2   either pair
//   [0, 0, 1, 0, 0, 0, 1, 1]  -> 6   indexes 2 to 7
//   [0, 0]                 -> 0
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 525

// Move 2: the dumbest thing that works
function brute(nums) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(nums) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
