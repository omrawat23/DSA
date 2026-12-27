// LeetCode 743 · Network Delay Time (Dijkstra) (Medium)
// https://leetcode.com/problems/network-delay-time/
//
// 1. IN PLAIN WORDS
//   Places 1 to n and one-way roads [from, to, time]. A signal starts at k. When has everyone received
//   it? -1 if someone never does.
//
// 2. EXAMPLES
//   [[2, 1, 1], [2, 3, 1], [3, 4, 1]], n = 4, k = 2  -> 2
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 743

// Move 2: the dumbest thing that works
function brute(roads, n, k) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(roads, n, k) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
