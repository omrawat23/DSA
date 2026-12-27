// LeetCode 105 · Construct Tree From Preorder and Inorder (Medium)
// https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/
//
// 1. IN PLAIN WORDS
//   Rebuild a tree of different values from two lists: preorder (node, left, right) and inorder (left,
//   node, right).
//
// 2. EXAMPLES
//   [3, 9, 20, 15, 7] and [9, 3, 15, 20, 7]  gives  3 (9, 20 (15, 7))
//
// NOTE: Return the root as a node { value, left, right }.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 105

// Move 2: the dumbest thing that works
function brute(preorder, inorder) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(preorder, inorder) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
