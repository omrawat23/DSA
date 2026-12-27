// LeetCode 188 · Max Profit With K Transactions (Hard)
// https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/
// On your AlgoExpert list: number 75
//
// 1. IN PLAIN WORDS
//   Buy and sell at most k times, holding one share at a time. What's the most you can earn?
//
// 2. EXAMPLES
//   2, [3, 2, 6, 5, 0, 3]        -> 7   2 to 6, then 0 to 3
//   2, [5, 11, 3, 50, 60, 90]    -> 93  6 + 87
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Each day: buy, sell or wait. That's exponential, and paths keep meeting in the same state.
//
// 4. THE PROPERTY
//   The state is small: which trade am I on, and am I holding a share?
//     holding after buying today = money from the trades before - price
//     not holding after selling  = holding + price

// ---------------------------------------------------------------
// WAY 1 · Try everything
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function kProfitBrute(k, prices, day = 0, holding = false) {
  if (day === prices.length || (k === 0 && !holding)) {
    return 0;
  }

  const wait = kProfitBrute(k, prices, day + 1, holding);

  if (holding) {
    const sell = prices[day] + kProfitBrute(k - 1, prices, day + 1, false); // a trade ends
    return Math.max(wait, sell);
  }

  const buy = -prices[day] + kProfitBrute(k, prices, day + 1, true);

  return Math.max(wait, buy);
}

// ---------------------------------------------------------------
// WAY 2 · Two numbers per trade (write this one)
// time: O(n * k)   space: O(k)
// ---------------------------------------------------------------
function kProfit(k, prices) {
  // For trade number t (1 to k):
  //   holding[t] = most money while holding the share of trade t
  //   done[t]    = most money with at most t trades finished
  const holding = new Array(k + 1).fill(-Infinity);
  const done = new Array(k + 1).fill(0);

  for (const price of prices) {
    for (let t = 1; t <= k; t++) {
      // Buy with the money from the trades before, or keep what I hold
      holding[t] = Math.max(holding[t], done[t - 1] - price);

      // Sell, or stay as I am
      done[t] = Math.max(done[t], holding[t] + price);
    }
    //> price, holding: holding.slice(1), done: done.slice(1)
  }

  return done[k];
}

// DRY RUN of kProfit   (your own input: npm run dry 188 ...)
//   input: 2, [3,2,6,5,0,3]
//
//   price | holding  | done
//   ------|----------|-------
//   3     | [-3, -3] | [0, 0]
//   2     | [-2, -2] | [0, 0]
//   6     | [-2, -2] | [4, 4]
//   5     | [-2, -1] | [4, 4]
//   0     | [0, 4]   | [4, 4]
//   3     | [0, 4]   | [4, 7]
//
//   answer: 7

// COMPARE
//   way                     time       space   right when
//   Try everything          O(2^n)     O(n)    say it first
//   Two numbers per trade   O(n * k)   O(k)    the default answer
//
// FOLLOW-UPS
//   k = 1 is LC 121. Unlimited trades (LC 122): add up every rise.
//
// REMEMBER
//   Write down the possible states and how each day moves you between them.

module.exports = { kProfitBrute, kProfit };
