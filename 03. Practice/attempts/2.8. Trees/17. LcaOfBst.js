// LeetCode 235 · Lowest Common Ancestor of a BST (Medium)
// https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/
//
// 1. IN PLAIN WORDS
//   In a binary search tree, find the lowest node that has both a and b below it. A node counts as
//   being below itself.
//
// 2. EXAMPLES
//   6 (2 (0, 4), 8 (7, 9)):  2 and 8 -> 6,  2 and 4 -> 2
//
// NOTE: root, a and b are nodes { value, left, right }. Return the node.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 235

// Move 2: the dumbest thing that works
function brute(root, a, b) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(root, a, b) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
