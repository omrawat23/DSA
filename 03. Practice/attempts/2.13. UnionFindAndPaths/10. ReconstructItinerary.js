// LeetCode 332 · Reconstruct Itinerary (Hard)
// https://leetcode.com/problems/reconstruct-itinerary/
//
// 1. IN PLAIN WORDS
//   Use every ticket [from, to] exactly once, starting at "JFK". If several routes work, return the first
//   one in alphabetical order. A route always exists.
//
// 2. EXAMPLES
//   [JFK, KUL], [JFK, NRT], [NRT, JFK]  -> JFK, NRT, JFK, KUL
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 332

// Move 2: the dumbest thing that works
function brute(tickets) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(tickets) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
