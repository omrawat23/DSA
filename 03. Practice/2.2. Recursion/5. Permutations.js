// LeetCode 46 · Permutations (Medium)
// https://leetcode.com/problems/permutations/
// On your AlgoExpert list: number 33
//
// 1. IN PLAIN WORDS
//   List every order of the given different numbers.
//
// 2. EXAMPLES
//   [1, 2, 3]  -> 6 orders: 123 132 213 231 312 321
//
// 3. WHY THE FIRST IDEA IS SLOW
//   There are n! answers, so no algorithm is fast. The goal is to not waste more than that.
//
// 4. THE PROPERTY
//   Choose a first number, then solve the same problem for the rest. Afterwards undo
//   the choice and try the next one. Choose, explore, undo is called backtracking.

// ---------------------------------------------------------------
// WAY 1 · Build new arrays
// time: O(n * n!) and many copies   space: O(n * n!)
// ---------------------------------------------------------------
function permutationsCopy(nums) {
  if (nums.length === 0) {
    return [[]]; // one way to order nothing
  }

  const result = [];

  for (let i = 0; i < nums.length; i++) {
    const others = nums.filter((_, index) => index !== i);

    for (const order of permutationsCopy(others)) {
      result.push([nums[i], ...order]);
    }
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Backtracking with a used set (write this one)
// time: O(n * n!)   space: O(n) + output
// ---------------------------------------------------------------
function permutations(nums) {
  const result = [];
  const path = [];
  const used = new Set();

  function explore() {
    // Base case: every number is placed
    if (path.length === nums.length) {
      result.push([...path]); // a COPY, because path keeps changing
      //> found: path
      return;
    }

    for (const num of nums) {
      if (used.has(num)) {
        continue;
      }

      // Choose
      path.push(num);
      used.add(num);

      // Explore
      explore();

      // Undo
      path.pop();
      used.delete(num);
    }
  }

  explore();

  return result;
}

// DRY RUN of permutations   (your own input: npm run dry 46 ...)
//   input: [1,2,3]
//
//   found
//   ---------
//   [1, 2, 3]
//   [1, 3, 2]
//   [2, 1, 3]
//   [2, 3, 1]
//   [3, 1, 2]
//   [3, 2, 1]
//
//   answer: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]

// ---------------------------------------------------------------
// WAY 3 · Swap in place
// time: O(n * n!)   space: O(n) + output
// ---------------------------------------------------------------
// Positions before "start" are decided. Swap each remaining number into "start".
function permutationsSwap(nums) {
  const array = [...nums];
  const result = [];

  function swap(i, j) {
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }

  function explore(start) {
    if (start === array.length) {
      result.push([...array]);
      return;
    }

    for (let i = start; i < array.length; i++) {
      swap(start, i);
      explore(start + 1);
      swap(start, i); // undo
    }
  }

  explore(0);

  return result;
}

// COMPARE
//   way                            time                        space           right when
//   Build new arrays               O(n * n!) and many copies   O(n * n!)       easiest to read
//   Backtracking with a used set   O(n * n!)                   O(n) + output   the default answer
//   Swap in place                  O(n * n!)                   O(n) + output   no used set
//
// FOLLOW-UPS
//   Repeated numbers (LC 47)? Sort, and skip a number equal to the one just tried at this position.
//
// REMEMBER
//   Choose, explore, undo. Save a copy of the path, never the path itself.

module.exports = { permutationsCopy, permutations, permutationsSwap };
