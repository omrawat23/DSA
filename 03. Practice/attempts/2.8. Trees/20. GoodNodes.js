// LeetCode 1448 · Count Good Nodes in Binary Tree (Medium)
// https://leetcode.com/problems/count-good-nodes-in-binary-tree/
//
// 1. IN PLAIN WORDS
//   A node is good if no node on the way from the root to it is bigger. Count the good nodes.
//
// 2. EXAMPLES
//   3 (1 (3), 4 (1, 5))  -> 4   3, 3, 4, 5
//
// NOTE: root is a node { value, left, right }.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 1448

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
