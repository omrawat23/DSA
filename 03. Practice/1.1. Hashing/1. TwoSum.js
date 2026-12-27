// LeetCode 1 · Two Sum (Easy)
// https://leetcode.com/problems/two-sum/
// Also read: https://allahabadi.dev/blogs/dsa-interview-questions/two-sum-javascript/
//
// 1. IN PLAIN WORDS
//   Exactly two numbers in the list add up to target. Return their POSITIONS.
//   Traps: positions, not values. You can't use one position twice.
//          Equal values at two positions are fine. Negatives are fine.
//
// 2. EXAMPLES
//   [2, 7, 11, 15], 9  -> [0, 1]   2 + 7
//   [3, 2, 4], 6       -> [1, 2]   not [0, 0], that uses index 0 twice
//   [3, 3], 6          -> [0, 1]   same value, two positions
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Take each number, then walk the rest of the list looking for its partner.
//   The inner loop only answers: "is the number I need somewhere in here?"
//
// 4. THE PROPERTY
//   Open question:   "which two add up to 9?"
//   Closed question: "I hold 2. Have I seen a 7?"
//   That is a lookup, and a Map answers a lookup in O(1).

// ---------------------------------------------------------------
// WAY 1 · Try every pair                      O(n^2) time, O(1) space
// ---------------------------------------------------------------
function twoSumBrute(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    // Start at i + 1, so a number is never paired with itself
    for (let j = i + 1; j < nums.length; j++) {
      const sum = nums[i] + nums[j];

      if (sum === target) {
        return [i, j];
      }
    }
  }

  return [];
}

// ---------------------------------------------------------------
// WAY 2 · Sort, then two pointers        O(n log n) time, O(n) space
// ---------------------------------------------------------------
// Sorting gives order, and order lets one comparison rule out a number.
// Sorting also destroys the positions, so carry each index with its value.
function twoSumSort(nums, target) {
  // Step 1: remember where each value came from
  const items = [];

  for (let i = 0; i < nums.length; i++) {
    items.push({ value: nums[i], index: i });
  }

  // Step 2: sort by value
  items.sort((a, b) => a.value - b.value);

  // Step 3: squeeze from both ends
  let left = 0;
  let right = items.length - 1;

  while (left < right) {
    const sum = items[left].value + items[right].value;

    if (sum === target) {
      return [items[left].index, items[right].index];
    }

    if (sum < target) {
      left++; // too small: this left value fails with every partner that remains
    } else {
      right--; // too big: same argument for the right value
    }
  }

  return [];
}

// ---------------------------------------------------------------
// WAY 3 · Map in two passes                   O(n) time, O(n) space
// ---------------------------------------------------------------
// The direct translation of "make lookup instant": index everything, then ask.
function twoSumTwoPass(nums, target) {
  // Pass 1: value -> index
  const indexOf = new Map();

  for (let i = 0; i < nums.length; i++) {
    indexOf.set(nums[i], i);
  }

  // Pass 2: ask for each partner
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];

    // The Map already holds i itself, so rule that out by hand
    if (indexOf.has(need) && indexOf.get(need) !== i) {
      return [i, indexOf.get(need)];
    }
  }

  return [];
}

// ---------------------------------------------------------------
// WAY 4 · Map in one pass (write this one)     O(n) time, O(n) space
// ---------------------------------------------------------------
// The second number of the pair can look back and find the first,
// so the Map only ever needs the numbers already passed.
function twoSum(nums, target) {
  // Step 1: a memory of what we passed, value -> index
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    // Step 2: turn "which two?" into "have I seen this one?"
    const need = target - nums[i];
    //> i, num: nums[i], need, seenBefore: seen, found: seen.has(need)

    // Step 3: ask BEFORE storing, or 3 would match itself when target is 6
    if (seen.has(need)) {
      return [seen.get(need), i];
    }

    // Step 4: store this number for the ones after it
    seen.set(nums[i], i);
  }

  return [];
}

// DRY RUN of twoSum   (your own input: npm run dry 1 ...)
//   input: [3,2,4], 6
//
//   i | num | need | seenBefore | found
//   --|-----|------|------------|------
//   0 | 3   | 3    | {}         | false
//   1 | 2   | 4    | {3→0}      | false
//   2 | 4   | 2    | {3→0, 2→1} | true
//
//   answer: [1, 2]

// COMPARE
//   way            time         space   right when
//   every pair     O(n^2)       O(1)    tiny input; say it first in an interview
//   sort + 2 ptr   O(n log n)   O(n)    you want values, not indices, or it's already sorted
//   Map, 2 passes  O(n)         O(n)    a stepping stone to one pass
//   Map, 1 pass    O(n)         O(n)    the default answer
//
// FOLLOW-UPS
//   Already sorted?     Two pointers, O(1) space (LC 167).
//   Three numbers?      Sort, fix one, two pointers on the rest (LC 15).
//   Every pair?         Keep counts in the Map and don't return early.
//   JS trap: a plain object turns keys into strings and inherits "constructor". Use Map.
//
// REMEMBER
//   "Which two?" becomes "have I seen target - x?". Check, then store.
//   brute force -> searching for a partner -> it's a lookup -> Map
//   Your old bug: starting j at 0 lets an element pair with itself.

module.exports = { twoSumBrute, twoSumSort, twoSumTwoPass, twoSum };
