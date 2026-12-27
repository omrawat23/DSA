// Maximum Sum of K Numbers in a Row (Easy)
//
// 1. IN PLAIN WORDS
//   Find the biggest sum of exactly k neighbours. Return null if the list is shorter than k.
//
// 2. EXAMPLES
//   [1, 2, 5, 2, 8, 1, 5], 2  -> 10   2 + 8
//   [1, 2, 5, 2, 8, 1, 5], 4  -> 17   2 + 5 + 2 + 8
//   [1], 2                    -> null
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check max-sum-k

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
