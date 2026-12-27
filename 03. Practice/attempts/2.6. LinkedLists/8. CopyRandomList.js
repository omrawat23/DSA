// LeetCode 138 · Copy List With Random Pointer (Medium)
// https://leetcode.com/problems/copy-list-with-random-pointer/
//
// 1. IN PLAIN WORDS
//   Each node is { value, next, random }, and random points at any node or null. Make a full copy that
//   shares no node with the original.
//
// 2. EXAMPLES
//   a -> b, a.random = b, b.random = b   gives new nodes A -> B with A.random = B, B.random = B
//
// NOTE: head is a node { value, next, random } or null. Return the head of the copy.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 138

// Move 2: the dumbest thing that works
function brute(head) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(head) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
