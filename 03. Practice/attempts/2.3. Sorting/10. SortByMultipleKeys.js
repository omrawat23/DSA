// Sort Objects by Multiple Keys (Easy)
//
// 1. IN PLAIN WORDS
//   Rows are { name, status, date }. Return a new list sorted by status in the order open, hold, done.
//   On a tie, newest date first. If that ties as well, name from A to Z.
//
// 2. EXAMPLES
//   Dev done 03-12, Amy open 03-09, Bob done 03-12, Eve open 03-09  -> Amy, Eve, Bob, Dev
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check sort-multiple-keys

// Move 2: the dumbest thing that works
function brute(rows) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(rows) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
