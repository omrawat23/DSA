// Pattern Matcher (Hard)
// On your AlgoExpert list: number 70
//
// 1. IN PLAIN WORDS
//   The pattern contains only x and y. Which texts can replace x and y so that the pattern becomes
//   the string? Return [x, y], or [] if impossible. A letter missing from the pattern gives "".
//   A letter that is present can't be empty. If several answers work, take the shortest x.
//
// 2. EXAMPLES
//   "xxyxxy", "gogopowerrangergogopowerranger"  -> ["go", "powerranger"]
//   "yxx", "abaa"                               -> ["a", "ab"]
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check pattern-matcher

// Move 2: the dumbest thing that works
function brute(pattern, text) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(pattern, text) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
