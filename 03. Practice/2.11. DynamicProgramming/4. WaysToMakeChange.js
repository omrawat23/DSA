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
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every combination reaches the same "amount left, coins left" many times.
//
// 4. THE PROPERTY
//   Add the coins one at a time. With a new coin, the ways to make a gain the ways to make
//   a - coin. Handling one coin completely before the next prevents counting 1+5 and 5+1 twice.

// ---------------------------------------------------------------
// WAY 1 · Use this coin again, or move on
// time: exponential   space: O(amount)
// ---------------------------------------------------------------
function changeBrute(amount, coins, index = 0) {
  if (amount === 0) {
    return 1; // exactly paid
  }

  if (amount < 0 || index === coins.length) {
    return 0;
  }

  const useIt = changeBrute(amount - coins[index], coins, index);
  const moveOn = changeBrute(amount, coins, index + 1);

  return useIt + moveOn;
}

// ---------------------------------------------------------------
// WAY 2 · Table, coin by coin (write this one)
// time: O(coins * amount)   space: O(amount)
// ---------------------------------------------------------------
function change(amount, coins) {
  // ways[a] = ways to make a with the coins handled so far
  const ways = new Array(amount + 1).fill(0);
  ways[0] = 1; // one way to pay nothing

  for (const coin of coins) {
    for (let a = coin; a <= amount; a++) {
      // Finish any way of making a - coin by adding this coin
      ways[a] += ways[a - coin];
    }
    //> coin, ways
  }

  return ways[amount];
}

// DRY RUN of change   (your own input: npm run dry 518 ...)
//   input: 5, [1,2,5]
//
//   coin | ways
//   -----|-------------------
//   1    | [1, 1, 1, 1, 1, 1]
//   2    | [1, 1, 2, 2, 3, 3]
//   5    | [1, 1, 2, 2, 3, 4]
//
//   answer: 4

// COMPARE
//   way                               time                space       right when
//   Use this coin again, or move on   exponential         O(amount)   say it first
//   Table, coin by coin               O(coins * amount)   O(amount)   the default answer
//
// FOLLOW-UPS
//   Swap the two loops and you count ordered ways instead (LC 377).
//
// REMEMBER
//   Coins outside, amounts inside -> combinations. The other way round -> orders.

module.exports = { changeBrute, change };
