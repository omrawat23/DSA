// LeetCode 448 · Find All Numbers Disappeared in an Array (Easy)
// https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/
//
// 1. IN PLAIN WORDS
//   The list has n numbers, each from 1 to n. Some repeat. List the ones from 1 to n that never appear.
//
// 2. EXAMPLES
//   [4, 3, 2, 7, 8, 2, 3, 1]  -> [5, 6]
//   [1, 1]                    -> [2]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each number from 1 to n, scan the whole list for it.
//
// 4. THE PROPERTY
//   "Is it here?" is a lookup -> Set. And because every value is 1..n, each value
//   can point at a position in the list itself. The list can be its own memory.
//
// FROM YOUR NOTION
//   you had the object version and the clever negative-marking version (way 3).

// ---------------------------------------------------------------
// WAY 1 · Search for each number
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function findDisappearedBrute(nums) {
  const missing = [];

  for (let number = 1; number <= nums.length; number++) {
    if (!nums.includes(number)) {
      missing.push(number);
    }
  }

  return missing;
}

// ---------------------------------------------------------------
// WAY 2 · Set
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function findDisappearedSet(nums) {
  const seen = new Set(nums);
  const missing = [];

  for (let number = 1; number <= nums.length; number++) {
    if (!seen.has(number)) {
      missing.push(number);
    }
  }

  return missing;
}

// ---------------------------------------------------------------
// WAY 3 · Mark positions with a minus sign (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function findDisappearedNumbers(nums) {
  // Step 1: value v marks position v - 1 by making it negative
  for (let i = 0; i < nums.length; i++) {
    // abs, because an earlier step may already have flipped this one
    const value = Math.abs(nums[i]);
    const position = value - 1;

    // abs again, so a repeated value doesn't flip it back to positive
    nums[position] = -Math.abs(nums[position]);
    //> i, value, marks: position, nums
  }

  // Step 2: a position nobody marked is a missing value
  const missing = [];

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > 0) {
      missing.push(i + 1);
    }
  }

  return missing;
}

// DRY RUN of findDisappearedNumbers   (your own input: npm run dry 448 ...)
//   input: [4,3,2,7,8,2,3,1]
//
//   i | value | marks | nums
//   --|-------|-------|-------------------------------
//   0 | 4     | 3     | [4, 3, 2, -7, 8, 2, 3, 1]
//   1 | 3     | 2     | [4, 3, -2, -7, 8, 2, 3, 1]
//   2 | 2     | 1     | [4, -3, -2, -7, 8, 2, 3, 1]
//   3 | 7     | 6     | [4, -3, -2, -7, 8, 2, -3, 1]
//   4 | 8     | 7     | [4, -3, -2, -7, 8, 2, -3, -1]
//   5 | 2     | 1     | [4, -3, -2, -7, 8, 2, -3, -1]
//   6 | 3     | 2     | [4, -3, -2, -7, 8, 2, -3, -1]
//   7 | 1     | 0     | [-4, -3, -2, -7, 8, 2, -3, -1]
//
//   answer: [5, 6]

// COMPARE
//   way                                time     space   right when
//   Search for each number             O(n^2)   O(1)    say it first
//   Set                                O(n)     O(n)    clearest
//   Mark positions with a minus sign   O(n)     O(1)    no extra memory allowed
//
// REMEMBER
//   Values from 1 to n can double as positions, so the array can remember for you.

module.exports = { findDisappearedBrute, findDisappearedSet, findDisappearedNumbers };
