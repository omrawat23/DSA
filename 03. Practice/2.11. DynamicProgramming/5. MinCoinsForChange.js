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
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every first coin and recursing solves the same smaller amounts again and again.
//
// 4. THE PROPERTY
//   The last coin is one of the coins. So best(a) = 1 + the smallest best(a - coin).
//   Greedy fails here (second example), so every coin has to be tried.

// ---------------------------------------------------------------
// WAY 1 · Try every last coin
// time: exponential   space: O(amount)
// ---------------------------------------------------------------
function fewest(amount, coins) {
  if (amount === 0) {
    return 0;
  }

  let best = Infinity;

  for (const coin of coins) {
    if (coin <= amount) {
      best = Math.min(best, 1 + fewest(amount - coin, coins));
    }
  }

  return best;
}

function coinChangeBrute(amount, coins) {
  const best = fewest(amount, coins);

  if (best === Infinity) {
    return -1;
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Breadth-first over amounts
// time: O(coins * amount)   space: O(amount)
// ---------------------------------------------------------------
// Amounts are places, each coin is a step. Fewest coins = fewest steps.
function coinChangeBfs(amount, coins) {
  const visited = new Set([0]);
  let level = [0];
  let steps = 0;

  while (level.length > 0) {
    if (visited.has(amount)) {
      return steps;
    }

    const nextLevel = [];

    for (const total of level) {
      for (const coin of coins) {
        const next = total + coin;

        if (next <= amount && !visited.has(next)) {
          visited.add(next);
          nextLevel.push(next);
        }
      }
    }

    level = nextLevel;
    steps++;
  }

  return -1;
}

// ---------------------------------------------------------------
// WAY 3 · Table (write this one)
// time: O(coins * amount)   space: O(amount)
// ---------------------------------------------------------------
function coinChange(amount, coins) {
  // best[a] = fewest coins for a. Infinity = not possible (yet)
  const best = new Array(amount + 1).fill(Infinity);
  best[0] = 0;

  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin > a) {
        continue;
      }

      // This coin, plus the best way to pay the rest
      const withCoin = 1 + best[a - coin];
      best[a] = Math.min(best[a], withCoin);
    }
    //> a, best: best[a]
  }

  if (best[amount] === Infinity) {
    return -1;
  }

  return best[amount];
}

// DRY RUN of coinChange   (your own input: npm run dry 322 ...)
//   input: 6, [1,3,4]
//
//   a | best
//   --|-----
//   1 | 1
//   2 | 2
//   3 | 1
//   4 | 1
//   5 | 2
//   6 | 2
//
//   answer: 2

// COMPARE
//   way                          time                space       right when
//   Try every last coin          exponential         O(amount)   say it first
//   Breadth-first over amounts   O(coins * amount)   O(amount)   seeing it as a shortest path
//   Table                        O(coins * amount)   O(amount)   the default answer
//
// REMEMBER
//   Ask "what was the LAST step?" and try each possibility.

module.exports = { coinChangeBrute, coinChangeBfs, coinChange };
