// Disk Stacking (Hard)
// On your AlgoExpert list: number 53
//
// 1. IN PLAIN WORDS
//   Boxes are [width, depth, height]. A box may stand on another only if it is strictly smaller
//   in ALL three. No turning. What's the tallest tower?
//
// 2. EXAMPLES
//   [[2, 1, 2], [3, 2, 3], [2, 2, 8], [2, 3, 4], [1, 3, 1], [4, 4, 5]]  -> 10
//   The best tower is 2 + 3 + 5.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check disk-stacking

// Move 2: the dumbest thing that works
function brute(boxes) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(boxes) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
