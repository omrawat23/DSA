// LeetCode 509 · Fibonacci (Easy)
// https://leetcode.com/problems/fibonacci-number/
// On your AlgoExpert list: number 6
//
// 1. IN PLAIN WORDS
//   0, 1, 1, 2, 3, 5, 8... Each number is the sum of the two before it. Return number n.
//
// 2. EXAMPLES
//   10  -> 55
//   0   -> 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   fib(5) asks for fib(4) and fib(3), and fib(4) asks for fib(3) again. The calls double at
//   each level, and almost all of them were answered already.
//
// 4. THE PROPERTY
//   The same subproblem comes back, so solve it once and store it. That's all dynamic
//   programming is: recursion that refuses to repeat itself.
//
// FROM YOUR NOTION
//   this covers your pages Fibonacci series and Fibonacci up to a given number. For the whole
//   sequence, return the table from way 3.

// ---------------------------------------------------------------
// WAY 1 · Plain recursion
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function fibBrute(n) {
  if (n <= 1) {
    return n;
  }

  return fibBrute(n - 1) + fibBrute(n - 2);
}

// ---------------------------------------------------------------
// WAY 2 · Recursion with a memory
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function fibMemo(n, memo = new Map()) {
  if (n <= 1) {
    return n;
  }

  if (memo.has(n)) {
    return memo.get(n); // answered before
  }

  const answer = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  memo.set(n, answer);

  return answer;
}

// ---------------------------------------------------------------
// WAY 3 · Fill a table
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function fibTable(n) {
  const table = [0, 1];

  for (let i = 2; i <= n; i++) {
    table.push(table[i - 1] + table[i - 2]);
  }

  return table[n];
}

// ---------------------------------------------------------------
// WAY 4 · Two variables (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function fib(n) {
  // Each step reads only the last two entries, so the table isn't needed
  let current = 0;
  let next = 1;

  for (let i = 0; i < n; i++) {
    //> i, current, next
    const sum = current + next;
    current = next;
    next = sum;
  }

  return current;
}

// DRY RUN of fib   (your own input: npm run dry 509 ...)
//   input: 6
//
//   i | current | next
//   --|---------|-----
//   0 | 0       | 1
//   1 | 1       | 1
//   2 | 1       | 2
//   3 | 2       | 3
//   4 | 3       | 5
//   5 | 5       | 8
//
//   answer: 8

// COMPARE
//   way                       time     space   right when
//   Plain recursion           O(2^n)   O(n)    seeing the problem
//   Recursion with a memory   O(n)     O(n)    top-down: easy to write
//   Fill a table              O(n)     O(n)    bottom-up: no recursion
//   Two variables             O(n)     O(1)    the default answer
//
// REMEMBER
//   The path for every DP problem: recursion -> memo -> table -> only the rows you need.

module.exports = {
  fibBrute,
  fibMemo,
  fibTable,
  fib,
};
