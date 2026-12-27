// Topological Sort (Hard)
// On your AlgoExpert list: number 55
//
// 1. IN PLAIN WORDS
//   There are n jobs, 0 to n - 1. A pair [a, b] means a must come before b. Return an order that
//   respects every pair, or [] if that's impossible.
//
// 2. EXAMPLES
//   4, [[0, 1], [0, 2], [1, 3], [2, 3]]  -> [0, 1, 2, 3] (or 0, 2, 1, 3)
//   2, [[0, 1], [1, 0]]                  -> []   they wait for each other
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check topological-sort

// Move 2: the dumbest thing that works
function brute(n, pairs) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(n, pairs) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
