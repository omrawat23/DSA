// LeetCode 199 · Binary Tree Right Side View (Medium)
// https://leetcode.com/problems/binary-tree-right-side-view/
//
// 1. IN PLAIN WORDS
//   Standing on the right of the tree, which value do you see on each level?
//
// 2. EXAMPLES
//   1 (2 (none, 5), 3 (none, 4))  -> [1, 3, 4]
//   1 (2)                         -> [1, 2]   a left node is visible if nothing covers it
//
// NOTE: root is a node { value, left, right } or null.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 199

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
