// Implement getElementsByClassName (Medium)
//
// 1. IN PLAIN WORDS
//   An element is { id, classes: [...], children: [...] }. Return every element BELOW the root that has ALL
//   the classes in a string such as "btn primary", from top to bottom of the page.
//
// 2. EXAMPLES
//   root (a .btn (b .btn .primary), c .btn), "btn"  -> a, b, c
//   the same tree, "btn primary"                    -> b
//
// NOTE: root is an element { id, classes, children }. Return the elements.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check class-name

// Move 2: the dumbest thing that works
function brute(root, classNames) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(root, classNames) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
