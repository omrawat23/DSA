// LeetCode 261 · Graph Valid Tree (Medium)
// https://leetcode.com/problems/graph-valid-tree/
//
// 1. IN PLAIN WORDS
//   n places and two-way links. Is it a tree: everything connected, and no loops?
//
// 2. EXAMPLES
//   5, [[0, 1], [0, 2], [0, 3], [1, 4]]          -> true
//   5, [[0, 1], [1, 2], [2, 3], [1, 3], [1, 4]]  -> false   1, 2, 3 is a loop
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 261

// Move 2: the dumbest thing that works
function brute(n, links) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(n, links) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
