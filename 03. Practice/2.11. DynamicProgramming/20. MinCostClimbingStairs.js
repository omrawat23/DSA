// LeetCode 746 · Min Cost Climbing Stairs (Easy)
// https://leetcode.com/problems/min-cost-climbing-stairs/
//
// 1. IN PLAIN WORDS
//   Standing on step i costs cost[i], then you go up 1 or 2. Start on step 0 or 1. What's the cheapest
//   way to get past the last step?
//
// 2. EXAMPLES
//   [10, 15, 20]  -> 15   start on step 1 and jump over the end
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying both moves at every step.
//
// 4. THE PROPERTY
//   To arrive at step i you came from i - 1 or i - 2, and you paid for the step you came FROM.

// ---------------------------------------------------------------
// WAY 1 · Recursion
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function stairsCostBrute(cost, step = cost.length) {
  if (step <= 1) {
    return 0; // starting here is free
  }

  const fromOneBelow = stairsCostBrute(cost, step - 1) + cost[step - 1];
  const fromTwoBelow = stairsCostBrute(cost, step - 2) + cost[step - 2];

  return Math.min(fromOneBelow, fromTwoBelow);
}

// ---------------------------------------------------------------
// WAY 2 · Two variables (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function minCostStairs(cost) {
  let twoBelow = 0;
  let oneBelow = 0;

  // The top is one past the last step
  for (let step = 2; step <= cost.length; step++) {
    const fromOne = oneBelow + cost[step - 1];
    const fromTwo = twoBelow + cost[step - 2];
    const best = Math.min(fromOne, fromTwo);
    //> step, fromOne, fromTwo, best

    twoBelow = oneBelow;
    oneBelow = best;
  }

  return oneBelow;
}

// DRY RUN of minCostStairs   (your own input: npm run dry 746 ...)
//   input: [10,15,20]
//
//   step | fromOne | fromTwo | best
//   -----|---------|---------|-----
//   2    | 15      | 10      | 10
//   3    | 30      | 15      | 15
//
//   answer: 15

// COMPARE
//   way             time     space   right when
//   Recursion       O(2^n)   O(n)    say it first
//   Two variables   O(n)     O(1)    the default answer
//
// REMEMBER
//   Climbing Stairs with min in place of +.

module.exports = { stairsCostBrute, minCostStairs };
