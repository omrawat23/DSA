// Lowest Common Manager (Hard)
// On your AlgoExpert list: number 61
//
// 1. IN PLAIN WORDS
//   A company tree: each person is { value, reports: [...] }. Find the lowest person who has both
//   given people below them. A person counts as being below themselves.
//
// 2. EXAMPLES
//   0 manages 1 and 2, 1 manages 3 and 4:  people 3 and 4 -> 1,  people 3 and 2 -> 0
//
// NOTE: top is a person { value, reports }. a and b are people. Return the manager.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check lowest-manager

// Move 2: the dumbest thing that works
function brute(top, a, b) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(top, a, b) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
