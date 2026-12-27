// LeetCode 322 · Coin Change (Min Number of Coins) (Medium)
// https://leetcode.com/problems/coin-change/
// On your AlgoExpert list: number 24
//
// 1. IN PLAIN WORDS
//   What's the smallest number of coins that adds up to amount? Impossible -> -1.
//
// 2. EXAMPLES
//   11, [1, 2, 5]  -> 3   5 + 5 + 1
//   6, [1, 3, 4]   -> 2   3 + 3. Taking the biggest first gives 4 + 1 + 1
//   3, [2]         -> -1
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 322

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
