// Build a Nested Tree From a Flat Array (Medium)
//
// 1. IN PLAIN WORDS
//   Rows are { id, parentId, name } in any order. Return the rows without a parent (parentId null) as a
//   list, where each row gets a children list. Leaves get []. Don't change the input.
//   Here, a row whose parent is missing goes to the top level. Ask about that in an interview.
//
// 2. EXAMPLES
//   2 under 1, 1 at the top, 3 under 2  -> [1 with children [2 with children [3]]]
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check flat-to-tree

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
