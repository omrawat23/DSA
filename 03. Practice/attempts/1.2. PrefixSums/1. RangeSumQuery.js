// LeetCode 303 · Range Sum Query - Immutable (Easy)
// https://leetcode.com/problems/range-sum-query-immutable/
//
// 1. IN PLAIN WORDS
//   You get an array once. Then many questions: "sum from index left to right?"
//   Traps: both ends are included. The array never changes ("immutable").
//
// 2. EXAMPLES   nums = [-2, 0, 3, -5, 2, -1]
//   sumRange(0, 2)  ->  1   -2 + 0 + 3
//   sumRange(2, 5)  -> -1   3 - 5 + 2 - 1
//   sumRange(3, 3)  -> -5   a range of one
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 303

// Move 2: the dumbest thing that works
class Brute {
  constructor(nums) {
    // "TODO" delete the throw line below when you start
    throw new Error("TODO");
  }

  sumRange(left, right) {
  }
}

// Move 5: the fast one, built from the property
class Best {
  constructor(nums) {
    // "TODO" delete the throw line below when you start
    throw new Error("TODO");
  }

  sumRange(left, right) {
  }
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { Brute, Best };
