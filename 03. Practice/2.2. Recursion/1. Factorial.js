// Factorial (Easy)
//
// 1. IN PLAIN WORDS
//   n! = n * (n - 1) * ... * 1, and 0! = 1.
//
// 2. EXAMPLES
//   5  -> 120
//   0  -> 1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Nothing is slow. This is the smallest example of recursion.
//
// 4. THE PROPERTY
//   n! is n times a smaller copy of the same problem, and the smallest copy (0!) is known.
//   Those are the two parts of every recursion: a base case, and a step towards it.
//
// FROM YOUR NOTION
//   this covers your two factorial pages and the examples on your Recursion page.

// ---------------------------------------------------------------
// WAY 1 · Loop
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function factorialLoop(n) {
  let result = 1;

  for (let i = 2; i <= n; i++) {
    result *= i;
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Recursion (write this one)
// time: O(n)   space: O(n) call stack
// ---------------------------------------------------------------
function factorial(n) {
  // Base case: the answer we simply know. Without it the calls never stop
  if (n === 0) {
    return 1;
  }

  // Trust that the smaller problem gets solved, then use its answer
  const smaller = factorial(n - 1);
  //> n, smaller, result: n * smaller

  return n * smaller;
}

// DRY RUN of factorial   (your own input: npm run dry factorial ...)
//   input: 5
//
//   n | smaller | result
//   --|---------|-------
//   1 | 1       | 1
//   2 | 1       | 2
//   3 | 2       | 6
//   4 | 6       | 24
//   5 | 24      | 120
//
//   answer: 120

// COMPARE
//   way         time   space             right when
//   Loop        O(n)   O(1)              real code
//   Recursion   O(n)   O(n) call stack   learning recursion
//
// REMEMBER
//   Base case, smaller problem, combine. The table fills from 1 upwards, because the
//   deepest call finishes first.

module.exports = { factorialLoop, factorial };
