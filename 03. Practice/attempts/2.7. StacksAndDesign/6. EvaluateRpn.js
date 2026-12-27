// LeetCode 150 · Evaluate Reverse Polish Notation (Medium)
// https://leetcode.com/problems/evaluate-reverse-polish-notation/
//
// 1. IN PLAIN WORDS
//   Numbers come first, then the operator that uses the last two results. Division cuts towards 0.
//
// 2. EXAMPLES
//   ["2", "1", "+", "3", "*"]   -> 9   (2 + 1) * 3
//   ["4", "13", "5", "/", "+"]  -> 6   4 + (13 / 5)
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 150

// Move 2: the dumbest thing that works
function brute(tokens) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(tokens) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
