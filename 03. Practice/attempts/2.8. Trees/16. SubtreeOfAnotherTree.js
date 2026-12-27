// LeetCode 572 · Subtree of Another Tree (Easy)
// https://leetcode.com/problems/subtree-of-another-tree/
//
// 1. IN PLAIN WORDS
//   Does "small" appear in "big" as a complete subtree, down to the leaves?
//
// 2. EXAMPLES
//   3 (4 (1, 2), 5) contains 4 (1, 2)          -> true
//   3 (4 (1, 2 (0)), 5) contains 4 (1, 2)      -> false   the 2 has a child there
//
// NOTE: big and small are nodes { value, left, right }.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 572

// Move 2: the dumbest thing that works
function brute(big, small) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(big, small) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
