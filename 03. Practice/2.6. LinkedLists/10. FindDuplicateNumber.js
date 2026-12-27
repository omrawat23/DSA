// LeetCode 287 · Find the Duplicate Number (Medium)
// https://leetcode.com/problems/find-the-duplicate-number/
//
// 1. IN PLAIN WORDS
//   The list has n + 1 numbers, each from 1 to n. One value appears more than once. Find it without
//   changing the list and with O(1) memory.
//
// 2. EXAMPLES
//   [1, 3, 4, 2, 2]  -> 2
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Comparing every pair. A Set is fast but needs memory.
//
// 4. THE PROPERTY
//   Read nums[i] as "from i, go to nums[i]". Two positions hold the same value, so two arrows end at
//   the same place: that place is the START of a loop. No arrow goes to 0, so we start there.
//   Find Loop (LC 142) gives the answer.

// ---------------------------------------------------------------
// WAY 1 · Every pair
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function duplicateBrute(nums) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) {
        return nums[i];
      }
    }
  }
}

// ---------------------------------------------------------------
// WAY 2 · Binary search the value
// time: O(n log n)   space: O(1)
// ---------------------------------------------------------------
// Count the numbers that are <= middle. More than middle of them? The duplicate is there.
function duplicateSearch(nums) {
  let low = 1;
  let high = nums.length - 1;

  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    let count = 0;

    for (const num of nums) {
      if (num <= middle) {
        count++;
      }
    }

    if (count > middle) {
      high = middle;
    } else {
      low = middle + 1;
    }
  }

  return low;
}

// ---------------------------------------------------------------
// WAY 3 · Slow and fast (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function findDuplicate(nums) {
  let slow = 0;
  let fast = 0;

  // Step 1: meet inside the loop
  while (true) {
    slow = nums[slow];
    fast = nums[nums[fast]];
    //> slow, fast

    if (slow === fast) {
      break;
    }
  }

  // Step 2: from the start and from the meeting point, one step each
  let start = 0;

  while (start !== slow) {
    start = nums[start];
    slow = nums[slow];
  }

  return start;
}

// DRY RUN of findDuplicate   (your own input: npm run dry 287 ...)
//   input: [1,3,4,2,2]
//
//   slow | fast
//   -----|-----
//   1    | 3
//   3    | 4
//   2    | 4
//   4    | 4
//
//   answer: 2

// COMPARE
//   way                       time         space   right when
//   Every pair                O(n^2)       O(1)    say it first
//   Binary search the value   O(n log n)   O(1)    easier to invent
//   Slow and fast             O(n)         O(1)    the default answer
//
// REMEMBER
//   Values that are legal positions form a linked list. A repeated value is a loop entrance.

module.exports = { duplicateBrute, duplicateSearch, findDuplicate };
