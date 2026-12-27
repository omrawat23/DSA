// Single Cycle Check (Medium)
// On your AlgoExpert list: number 27
//
// 1. IN PLAIN WORDS
//   Each number says how far to jump (negative = left). The array is a circle. Starting at 0,
//   do the jumps visit every index exactly once and end back at 0?
//
// 2. EXAMPLES
//   [2, 3, 1, -4, -4, 2]  -> true
//   [2, 2, 2]             -> true    0, 2, 1, 0
//   [1, -1, 5]            -> false   0 and 1 bounce forever
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check single-cycle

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
