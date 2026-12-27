// LeetCode 121 · Best Time to Buy and Sell Stock (Easy)
// https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
//
// 1. IN PLAIN WORDS
//   One buy and one later sell. What is the biggest profit?
//   Traps: buy BEFORE you sell, so max - min of the array is wrong.
//          No profit possible -> 0, never negative.
//
// 2. EXAMPLES
//   [7, 1, 5, 3, 6, 4]  -> 5   buy at 1, sell at 6
//   [7, 6, 4, 3, 1]     -> 0   only falls, so don't trade
//   [2, 4, 1]           -> 2   the lowest price (1) comes too late to use
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 121

// Move 2: the dumbest thing that works
function brute(prices) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(prices) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
