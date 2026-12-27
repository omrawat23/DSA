// LeetCode 283 · Move Zeroes (Easy)
// https://leetcode.com/problems/move-zeroes/
// Also read: https://allahabadi.dev/blogs/dsa-interview-questions/move-zeroes-javascript/
//
// 1. IN PLAIN WORDS
//   Push all zeros to the end. The other numbers keep their order.
//   Traps: change the SAME array, don't return a new one.
//
// 2. EXAMPLES
//   [0, 1, 0, 3, 12]  -> [1, 3, 12, 0, 0]
//   [0]               -> [0]
//   [1, 2]            -> [1, 2]   nothing to do
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Cut out each zero and push it to the end. Every cut shifts everything after
//   it by one place, so the same numbers get moved again and again.
//
// 4. THE PROPERTY
//   A non-zero's final position is just "how many non-zeros came before it".
//   One pointer reads, a second remembers the next free position. Both only move forward.

// ---------------------------------------------------------------
// WAY 1 · Cut and push                        O(n^2) time, O(1) space
// ---------------------------------------------------------------
function moveZeroesSplice(nums) {
  let i = 0;
  let checked = 0;
  const n = nums.length;

  while (checked < n) {
    if (nums[i] === 0) {
      nums.splice(i, 1); // everything after i shifts left
      nums.push(0);
      // don't move i: a new number just slid into this place
    } else {
      i++;
    }

    checked++;
  }
}

// ---------------------------------------------------------------
// WAY 2 · Second array, then copy back         O(n) time, O(n) space
// ---------------------------------------------------------------
function moveZeroesCopy(nums) {
  const result = [];

  // Step 1: non-zeros in order
  for (const num of nums) {
    if (num !== 0) {
      result.push(num);
    }
  }

  // Step 2: pad with zeros
  while (result.length < nums.length) {
    result.push(0);
  }

  // Step 3: write into the original. nums = result would only repoint the variable
  for (let i = 0; i < nums.length; i++) {
    nums[i] = result[i];
  }
}

// ---------------------------------------------------------------
// WAY 3 · Write, then fill                     O(n) time, O(1) space
// ---------------------------------------------------------------
function moveZeroesFill(nums) {
  // Step 1: pack the non-zeros at the front
  let write = 0;

  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      nums[write] = nums[read];
      write++;
    }
  }

  // Step 2: what's left holds old copies, so overwrite it with zeros
  for (let i = write; i < nums.length; i++) {
    nums[i] = 0;
  }
}

// ---------------------------------------------------------------
// WAY 4 · Swap forward (write this one)         O(n) time, O(1) space
// ---------------------------------------------------------------
// Between write and read there are only zeros, so a swap sends a zero back
// and brings a non-zero forward. No second loop.
function moveZeroes(nums) {
  // Step 1: write = where the next non-zero belongs
  let write = 0;

  // Step 2: read looks at every number, starting at 0
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      // Step 3: swap through a temp variable
      const temp = nums[write];
      nums[write] = nums[read];
      nums[read] = temp;

      // Step 4: that position is settled
      write++;
    }
    //> read, numsAfter: nums, write
  }
}

// DRY RUN of moveZeroes   (your own input: npm run dry 283 ...)
//   input: [0,1,0,3,12]
//
//   read | numsAfter        | write
//   -----|------------------|------
//   0    | [0, 1, 0, 3, 12] | 0
//   1    | [1, 0, 0, 3, 12] | 1
//   2    | [1, 0, 0, 3, 12] | 1
//   3    | [1, 3, 0, 0, 12] | 2
//   4    | [1, 3, 12, 0, 0] | 3
//
//   answer: [1, 3, 12, 0, 0]

// COMPARE
//   way            time     space   right when
//   cut and push   O(n^2)   O(1)    never; splice hides a loop
//   second array   O(n)     O(n)    in place isn't required
//   write + fill   O(n)     O(1)    easiest to get right
//   swap           O(n)     O(1)    one pass; the default answer
//
// FOLLOW-UPS
//   Can I swap from both ends?  No, that breaks the order of the non-zeros.
//   Zeros to the front?         Run the same thing from right to left.
//
// REMEMBER
//   Read/write pointers: read explores, write marks the next free position.
//   brute force -> shifting repeatedly -> final position is known -> read/write pointers
//   Your old bug: starting the read pointer at 1, which skips index 0.

module.exports = { moveZeroesSplice, moveZeroesCopy, moveZeroesFill, moveZeroes };
