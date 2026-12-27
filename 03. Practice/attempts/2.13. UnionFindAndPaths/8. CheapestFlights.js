// LeetCode 787 · Cheapest Flights Within K Stops (Medium)
// https://leetcode.com/problems/cheapest-flights-within-k-stops/
//
// 1. IN PLAIN WORDS
//   Flights are [from, to, price]. What's the cheapest way from start to end with at most k stops in
//   between? -1 if there is none.
//
// 2. EXAMPLES
//   3 cities, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0 to 2, k = 1  -> 200
//   the same with k = 0                                               -> 500
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 787

// Move 2: the dumbest thing that works
function brute(n, flights, start, end, k) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(n, flights, start, end, k) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
