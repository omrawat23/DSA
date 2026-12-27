// Minimum Spanning Tree (Prim) (Hard)
//
// 1. IN PLAIN WORDS
//   Connect n places with roads [a, b, cost] so that every place can be reached. Return the lowest
//   total cost, or -1 if it's impossible. Roads work in both directions.
//
// 2. EXAMPLES
//   3, [[0, 1, 5], [1, 2, 3], [0, 2, 1]]  -> 4   take 1 and 3
//   2, []                                 -> -1
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check minimum-spanning-tree

// Move 2: the dumbest thing that works
function brute(n, roads) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(n, roads) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
