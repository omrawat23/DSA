// Airport Connections (Hard)
// On your AlgoExpert list: number 85
//
// 1. IN PLAIN WORDS
//   n airports and one-way routes. What's the smallest number of new routes needed so that every
//   airport can be reached from start?
//
// 2. EXAMPLES
//   5, [[0, 1], [2, 3], [3, 4]], 0          -> 1   add 0 -> 2
//   3, [[1, 2], [2, 1]], 0                  -> 1   1 and 2 reach each other
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check airport-connections

// Move 2: the dumbest thing that works
function brute(n, pairs, start) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(n, pairs, start) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
