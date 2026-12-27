// Bellman-Ford (Medium)
//
// 1. IN PLAIN WORDS
//   Places 0 to n - 1 and one-way roads [from, to, cost]. Costs may be NEGATIVE. Return the cheapest cost
//   from start to every place (null = unreachable). If a loop reachable from start gets cheaper with
//   every lap, there is no answer: return [].
//
// 2. EXAMPLES
//   3, [[0, 1, 4], [0, 2, 5], [2, 1, -3]], 0  -> [0, 2, 5]
//   2, [[0, 1, 1], [1, 0, -2]], 0             -> []
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check bellman-ford

// Move 2: the dumbest thing that works
function brute(n, roads, start) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(n, roads, start) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
