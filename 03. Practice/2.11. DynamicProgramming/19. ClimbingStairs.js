// LeetCode 70 · Climbing Stairs (Easy)
// https://leetcode.com/problems/climbing-stairs/
//
// 1. IN PLAIN WORDS
//   You climb 1 or 2 steps at a time. In how many ways can you reach step n?
//
// 2. EXAMPLES
//   3  -> 3   1+1+1, 1+2, 2+1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   ways(n - 1) and ways(n - 2) both ask for ways(n - 3), and so on: the calls double.
//
// 4. THE PROPERTY
//   The LAST move was 1 step or 2 steps. So ways(n) = ways(n - 1) + ways(n - 2): Fibonacci.

// ---------------------------------------------------------------
// WAY 1 · Recursion
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function climbBrute(n) {
  if (n <= 1) {
    return 1; // one way to stand still
  }

  return climbBrute(n - 1) + climbBrute(n - 2);
}

// ---------------------------------------------------------------
// WAY 2 · Table
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function climbTable(n) {
  const ways = [1, 1];

  for (let step = 2; step <= n; step++) {
    ways.push(ways[step - 1] + ways[step - 2]);
  }

  return ways[n];
}

// ---------------------------------------------------------------
// WAY 3 · Two variables (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function climbStairs(n) {
  let previous = 1; // ways to reach step 0
  let current = 1; // ways to reach step 1

  for (let step = 2; step <= n; step++) {
    const next = previous + current;
    previous = current;
    current = next;
    //> step, ways: current
  }

  return current;
}

// DRY RUN of climbStairs   (your own input: npm run dry 70 ...)
//   input: 6
//
//   step | ways
//   -----|-----
//   2    | 2
//   3    | 3
//   4    | 5
//   5    | 8
//   6    | 13
//
//   answer: 13

// COMPARE
//   way             time     space   right when
//   Recursion       O(2^n)   O(n)    say it first
//   Table           O(n)     O(n)    seeing all the values
//   Two variables   O(n)     O(1)    the default answer
//
// REMEMBER
//   "How many ways" -> add up the ways over every possible last move.

module.exports = { climbBrute, climbTable, climbStairs };
