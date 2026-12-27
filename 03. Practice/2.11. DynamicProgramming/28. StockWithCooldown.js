// LeetCode 309 · Best Time to Buy and Sell Stock With Cooldown (Medium)
// https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/
//
// 1. IN PLAIN WORDS
//   Trade as often as you like, one share at a time. After selling you must wait one day before buying.
//
// 2. EXAMPLES
//   [1, 2, 3, 0, 2]  -> 3   buy 1, sell 2, wait, buy 0, sell 2
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Buy, sell or wait on each day: exponential.
//
// 4. THE PROPERTY
//   At the end of each day you're in one of three states: holding, just sold, or free. Each state
//   follows from yesterday's states.

// ---------------------------------------------------------------
// WAY 1 · Recursion
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function cooldownBrute(prices, day = 0, holding = false) {
  if (day >= prices.length) {
    return 0;
  }

  const wait = cooldownBrute(prices, day + 1, holding);

  if (holding) {
    // Sell, and skip tomorrow
    return Math.max(wait, prices[day] + cooldownBrute(prices, day + 2, false));
  }

  return Math.max(wait, cooldownBrute(prices, day + 1, true) - prices[day]);
}

// ---------------------------------------------------------------
// WAY 2 · Three states (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function maxProfitCooldown(prices) {
  let holding = -Infinity; // I own a share
  let sold = -Infinity; // I sold today
  let free = 0; // I own nothing and may buy tomorrow

  for (const price of prices) {
    // All three read YESTERDAY's values, so compute first and assign after
    const nextHolding = Math.max(holding, free - price);
    const nextSold = holding + price;
    const nextFree = Math.max(free, sold); // the cooldown is over

    holding = nextHolding;
    sold = nextSold;
    free = nextFree;
    //> price, holding, sold, free
  }

  return Math.max(sold, free);
}

// DRY RUN of maxProfitCooldown   (your own input: npm run dry 309 ...)
//   input: [1,2,3,0,2]
//
//   price | holding | sold      | free
//   ------|---------|-----------|-----
//   1     | -1      | -Infinity | 0
//   2     | -1      | 1         | 0
//   3     | -1      | 2         | 1
//   0     | 1       | -1        | 2
//   2     | 1       | 3         | 2
//
//   answer: 3

// COMPARE
//   way            time     space   right when
//   Recursion      O(2^n)   O(n)    say it first
//   Three states   O(n)     O(1)    the default answer
//
// REMEMBER
//   Draw the states and the arrows between them. The code is one line per state.

module.exports = { cooldownBrute, maxProfitCooldown };
