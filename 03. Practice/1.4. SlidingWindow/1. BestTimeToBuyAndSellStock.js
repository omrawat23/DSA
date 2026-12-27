// LeetCode 121 · Best Time to Buy and Sell Stock (Easy)
// https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
// Also read: https://allahabadi.dev/blogs/dsa-interview-questions/best-time-to-buy-and-sell-stock-javascript/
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
// 3. WHY THE FIRST IDEA IS SLOW
//   Try every buy day with every sell day. For a fixed sell day, the search over
//   buy days only answers: "what was the cheapest day so far?"
//
// 4. THE PROPERTY
//   "Cheapest so far" is one number, updated in O(1) as the day moves forward.
//   As a window: left = buy day, right = today. When today is cheaper than the buy
//   day, left jumps to today, because every later sale does better from here.

// ---------------------------------------------------------------
// WAY 1 · Every buy and sell pair             O(n^2) time, O(1) space
// ---------------------------------------------------------------
function maxProfitBrute(prices) {
  let best = 0;

  for (let buy = 0; buy < prices.length; buy++) {
    for (let sell = buy + 1; sell < prices.length; sell++) {
      const profit = prices[sell] - prices[buy];
      best = Math.max(best, profit);
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Precompute the best sale             O(n) time, O(n) space
// ---------------------------------------------------------------
// For each buy day, the best sale is the highest price from that day on.
function maxProfitArray(prices) {
  const n = prices.length;
  const highestFrom = new Array(n).fill(0);
  let highest = 0;

  // Step 1: walk backwards, carrying the highest price
  for (let i = n - 1; i >= 0; i--) {
    highest = Math.max(highest, prices[i]);
    highestFrom[i] = highest;
  }

  // Step 2: buy on each day, sell at the best later price
  let best = 0;

  for (let i = 0; i < n; i++) {
    const profit = highestFrom[i] - prices[i];
    best = Math.max(best, profit);
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 3 · Daily changes (Kadane)                O(n) time, O(1) space
// ---------------------------------------------------------------
// Holding from day 2 to day 5 earns the changes of days 3, 4 and 5 added up.
// So find the best contiguous stretch of daily changes.
function maxProfitChanges(prices) {
  let current = 0; // profit of the trade we're holding
  let best = 0;

  for (let i = 1; i < prices.length; i++) {
    const change = prices[i] - prices[i - 1];

    // A trade that has gone below 0 is worse than starting fresh
    current = Math.max(0, current + change);
    best = Math.max(best, current);
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 4 · Window: buy day and today (write this one) O(n) time, O(1) space
// ---------------------------------------------------------------
function maxProfit(prices) {
  // Step 1: buy on day 0 to begin with
  let left = 0;
  let best = 0;

  // Step 2: today moves forward one day at a time
  for (let right = 1; right < prices.length; right++) {
    const profit = prices[right] - prices[left];
    //> right, today: prices[right], left, buyPrice: prices[left], profit, bestBefore: best

    if (profit < 0) {
      // Step 3: today is cheaper than my buy day, so buy today instead
      left = right;
    } else {
      // Step 4: selling today is allowed, is it the best yet?
      best = Math.max(best, profit);
    }
  }

  return best;
}

// DRY RUN of maxProfit   (your own input: npm run dry 121 ...)
//   input: [7,1,5,3,6,4]
//
//   right | today | left | buyPrice | profit | bestBefore
//   ------|-------|------|----------|--------|-----------
//   1     | 1     | 0    | 7        | -6     | 0
//   2     | 5     | 1    | 1        | 4      | 0
//   3     | 3     | 1    | 1        | 2      | 4
//   4     | 6     | 1    | 1        | 5      | 4
//   5     | 4     | 1    | 1        | 3      | 5
//
//   answer: 5

// COMPARE
//   way             time     space   right when
//   every pair      O(n^2)   O(1)    say it first
//   best sale array O(n)     O(n)    a stepping stone, "precompute the answer"
//   daily changes   O(n)     O(1)    shows the link to Maximum Subarray (LC 53)
//   window          O(n)     O(1)    the default answer; left always holds the cheapest day
//
// FOLLOW-UPS
//   As many trades as you like (LC 122)?  Add up every rise.
//   At most two trades (LC 123)?          Four running values, one per buy and sell.
//   Works on live prices?                 Yes, it never looks ahead or goes back.
//
// FROM YOUR NOTION
//   Your first two versions are right. The third (left/right) returns 0 for [7, 1, 5, 3, 6, 4]
//   instead of 5: its else belongs to "profit > max", so left never moves to a cheaper day.
//   It must belong to the outer if: when prices[right] is lower, set left = right.

// REMEMBER
//   For each sell day, only the cheapest earlier day matters.
//   brute force -> re-searching the cheapest day -> carry it along -> one pass

module.exports = { maxProfitBrute, maxProfitArray, maxProfitChanges, maxProfit };
