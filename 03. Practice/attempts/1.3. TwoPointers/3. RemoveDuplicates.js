// LeetCode 26 · Remove Duplicates from Sorted Array (Easy)
// https://leetcode.com/problems/remove-duplicates-from-sorted-array/
//
// 1. IN PLAIN WORDS
//   The array is sorted. Put each distinct value once at the front, in order,
//   and return how many there are (k). What lies after the first k is ignored.
//   Traps: return the count, not the array. Change the array in place.
//
// 2. EXAMPLES
//   [1, 1, 2]                 -> 2, array starts [1, 2]
//   [0, 0, 1, 1, 1, 2, 2, 3]  -> 4, array starts [0, 1, 2, 3]
//   [7]                       -> 1
//
// NOTE: Change nums in place and return k. The checker looks at the first k values.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 26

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
