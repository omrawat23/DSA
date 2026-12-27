// LeetCode 981 · Time Based Key-Value Store (Medium)
// https://leetcode.com/problems/time-based-key-value-store/
//
// 1. IN PLAIN WORDS
//   set(key, value, time) stores a value. get(key, time) returns the value with the latest time that is
//   not after the asked time, or "". Times in set always rise.
//
// 2. EXAMPLES
//   set("a", "x", 1), get("a", 3) -> "x", set("a", "y", 4), get("a", 4) -> "y", get("a", 0) -> ""
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 981

// Move 2: the dumbest thing that works
class Brute {
  constructor() {
    // "TODO" delete the throw line below when you start
    throw new Error("TODO");
  }

  set(key, value, time) {
  }

  get(key, time) {
  }
}

// Move 5: the fast one, built from the property
class Best {
  constructor() {
    // "TODO" delete the throw line below when you start
    throw new Error("TODO");
  }

  set(key, value, time) {
  }

  get(key, time) {
  }
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { Brute, Best };
