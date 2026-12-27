// Youngest Common Ancestor (Medium)
// On your AlgoExpert list: number 30
//
// 1. IN PLAIN WORDS
//   Each node knows only its ancestor: { value, ancestor }, and the top one has null. Find the lowest
//   node that is above both given nodes. A node counts as its own ancestor.
//
// 2. EXAMPLES
//   0 is above 1 and 2, 1 is above 3 and 4:  nodes 3 and 4 -> 1,  nodes 3 and 2 -> 0,  1 and 3 -> 1
//
// NOTE: a and b are nodes { value, ancestor }. Return the shared node.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check youngest-ancestor

// Move 2: the dumbest thing that works
function brute(a, b) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(a, b) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
