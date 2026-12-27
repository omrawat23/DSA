// Union Find (Medium)
//
// 1. IN PLAIN WORDS
//   Start with n separate places, 0 to n - 1. union(a, b) connects two groups and returns false if they
//   were connected already. connected(a, b) asks. groups() counts the groups.
//
// 2. EXAMPLES
//   n = 4: union(0, 1), union(1, 2): connected(0, 2) -> true, groups() -> 2
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check union-find

// Move 2: the dumbest thing that works
class Brute {
  constructor(n) {
    // "TODO" delete the throw line below when you start
    throw new Error("TODO");
  }

  union(a, b) {
  }

  connected(a, b) {
  }

  groups() {
  }
}

// Move 5: the fast one, built from the property
class Best {
  constructor(n) {
    // "TODO" delete the throw line below when you start
    throw new Error("TODO");
  }

  union(a, b) {
  }

  connected(a, b) {
  }

  groups() {
  }
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { Brute, Best };
