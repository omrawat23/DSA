// LeetCode 78 · Subsets (Powerset) (Medium)
// https://leetcode.com/problems/subsets/
// On your AlgoExpert list: number 34
//
// 1. IN PLAIN WORDS
//   List every subset of the given different numbers, including the empty one.
//
// 2. EXAMPLES
//   [1, 2]  -> [], [1], [2], [1, 2]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   There are 2^n answers. That number is the clue.
//
// 4. THE PROPERTY
//   Each number makes one yes/no decision: in or out. Two choices, n times, is 2^n.

// ---------------------------------------------------------------
// WAY 1 · Grow the list
// time: O(n * 2^n)   space: O(n * 2^n)
// ---------------------------------------------------------------
// Every subset so far appears twice: without the new number, and with it.
function subsetsGrow(nums) {
  const subsets = [[]];

  for (const num of nums) {
    const count = subsets.length; // fixed now, because the list grows below

    for (let i = 0; i < count; i++) {
      const withNum = [...subsets[i], num];
      subsets.push(withNum);
    }
  }

  return subsets;
}

// ---------------------------------------------------------------
// WAY 2 · Backtracking: in or out (write this one)
// time: O(n * 2^n)   space: O(n) + output
// ---------------------------------------------------------------
function subsets(nums) {
  const result = [];
  const path = [];

  function decide(index) {
    // Base case: every number has been decided
    if (index === nums.length) {
      result.push([...path]);
      //> found: path
      return;
    }

    // Decision 1: leave it out
    decide(index + 1);

    // Decision 2: take it, then undo
    path.push(nums[index]);
    decide(index + 1);
    path.pop();
  }

  decide(0);

  return result;
}

// DRY RUN of subsets   (your own input: npm run dry 78 ...)
//   input: [1,2]
//
//   found
//   ------
//   []
//   [2]
//   [1]
//   [1, 2]
//
//   answer: [[], [2], [1], [1, 2]]

// ---------------------------------------------------------------
// WAY 3 · Count in binary
// time: O(n * 2^n)   space: O(n) + output
// ---------------------------------------------------------------
// The numbers 0 to 2^n - 1 written in binary ARE all the in/out decisions.
function subsetsBits(nums) {
  const result = [];
  const total = 2 ** nums.length;

  for (let mask = 0; mask < total; mask++) {
    const subset = [];

    for (let i = 0; i < nums.length; i++) {
      const isTaken = (mask & (1 << i)) !== 0;

      if (isTaken) {
        subset.push(nums[i]);
      }
    }

    result.push(subset);
  }

  return result;
}

// COMPARE
//   way                       time         space           right when
//   Grow the list             O(n * 2^n)   O(n * 2^n)      simplest, no recursion
//   Backtracking: in or out   O(n * 2^n)   O(n) + output   the default answer
//   Count in binary           O(n * 2^n)   O(n) + output   n is small (up to about 20)
//
// REMEMBER
//   Order matters -> permutations, n!. In or out -> subsets, 2^n.

module.exports = { subsetsGrow, subsets, subsetsBits };
