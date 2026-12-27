// LeetCode 124 · Binary Tree Maximum Path Sum (Hard)
// https://leetcode.com/problems/binary-tree-maximum-path-sum/
// On your AlgoExpert list: number 47
//
// 1. IN PLAIN WORDS
//   A path goes from node to node along the links and never uses a node twice. It can start and
//   end anywhere. Find the largest sum.
//
// 2. EXAMPLES
//   1 with children 2 and 3                      -> 6    2, 1, 3
//   -10 with children 9 and 20, and 20 has 15, 7  -> 42   15, 20, 7
//   -3                                           -> -3   a path needs at least one node
//
// NOTE: root is a node { value, left, right }.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 124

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
