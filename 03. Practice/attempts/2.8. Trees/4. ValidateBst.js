// LeetCode 98 · Validate BST (Medium)
// https://leetcode.com/problems/validate-binary-search-tree/
// On your AlgoExpert list: number 19
//
// 1. IN PLAIN WORDS
//   Is this tree a real binary search tree? On LeetCode, equal values are NOT allowed.
//
// 2. EXAMPLES
//   2 with children 1 and 3                    -> true
//   5 with children 1 and 6, and 6 has 3 and 7  -> false   3 is right of 5 but smaller
//
// NOTE: root is a node { value, left, right }.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 98

// Move 2: the dumbest thing that works
function brute(root) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(root) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
