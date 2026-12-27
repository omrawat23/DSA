// LeetCode 380 · Insert Delete GetRandom O(1) (Medium, optional)
// https://leetcode.com/problems/insert-delete-getrandom-o1/
//
// 1. IN PLAIN WORDS
//   Build a collection with no repeats and three operations:
//     insert(val)   add it; false if it was already there
//     remove(val)   delete it; false if it wasn't there
//     getRandom()   any stored value, all equally likely
//   Trap: ALL three must be O(1) on average.
//
// 2. EXAMPLE
//   insert(1) -> true    remove(2) -> false   insert(2) -> true
//   getRandom() -> 1 or 2                     remove(1) -> true
//   insert(2) -> false   getRandom() -> 2
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 380

// Move 2: the dumbest thing that works
class Brute {
  constructor() {
    // "TODO" delete the throw line below when you start
    throw new Error("TODO");
  }

  insert(val) {
  }

  remove(val) {
  }

  getRandom() {
  }
}

// Move 5: the fast one, built from the property
class Best {
  constructor() {
    // "TODO" delete the throw line below when you start
    throw new Error("TODO");
  }

  insert(val) {
  }

  remove(val) {
  }

  getRandom() {
  }
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { Brute, Best };
