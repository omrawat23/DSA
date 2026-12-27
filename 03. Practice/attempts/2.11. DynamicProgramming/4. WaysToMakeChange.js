// LeetCode 518 · Coin Change II (Ways to Make Change) (Medium)
// https://leetcode.com/problems/coin-change-ii/
// On your AlgoExpert list: number 23
//
// 1. IN PLAIN WORDS
//   In how many ways can the coins add up to amount? Each coin can be used any number of times.
//   The order doesn't matter: 1 + 5 and 5 + 1 are one way.
//
// 2. EXAMPLES
//   5, [1, 2, 5]  -> 4   5, 2+2+1, 2+1+1+1, 1+1+1+1+1
//   0, [7]        -> 1   use nothing
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 518

// Move 2: the dumbest thing that works
function brute(amount, coins) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(amount, coins) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
