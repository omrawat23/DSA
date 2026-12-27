// LeetCode 26 · Remove Duplicates from Sorted Array (Easy)
// https://leetcode.com/problems/remove-duplicates-from-sorted-array/
//
// 1. IN PLAIN WORDS
//   The array is sorted. Put each distinct value once at the front, in order,
//   and return how many there are (k). What lies after the first k is ignored.
//   Traps: return the count, not the array. Change the array in place.
//
// 2. EXAMPLES
//   [1, 1, 2]                 -> 2, array starts [1, 2]
//   [0, 0, 1, 1, 1, 2, 2, 3]  -> 4, array starts [0, 1, 2, 3]
//   [7]                       -> 1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Cut out each repeat. Every cut shifts the whole tail left by one.
//   A Set fixes the time but spends memory on "have I seen this?"
//
// 4. THE PROPERTY
//   Sorted means equal values sit together. "Have I seen this value?" becomes
//   "is it equal to the last one I kept?" One comparison, no memory.

// ---------------------------------------------------------------
// WAY 1 · Cut out repeats                     O(n^2) time, O(1) space
// ---------------------------------------------------------------
function removeDuplicatesSplice(nums) {
  let i = 1;

  while (i < nums.length) {
    if (nums[i] === nums[i - 1]) {
      nums.splice(i, 1); // the tail shifts, so stay at i
    } else {
      i++;
    }
  }

  return nums.length;
}

// ---------------------------------------------------------------
// WAY 2 · Set, then copy back                  O(n) time, O(n) space
// ---------------------------------------------------------------
// Ignores the "sorted" hint. It's what you'd do on an unsorted array.
function removeDuplicatesSet(nums) {
  const unique = new Set(nums); // a Set keeps insertion order
  let write = 0;

  for (const value of unique) {
    nums[write] = value;
    write++;
  }

  return unique.size;
}

// ---------------------------------------------------------------
// WAY 3 · Read/write pointers (write this one)  O(n) time, O(1) space
// ---------------------------------------------------------------
function removeDuplicates(nums) {
  if (nums.length === 0) {
    return 0;
  }

  // Step 1: the first value is always kept, so writing starts at 1
  let write = 1;

  for (let read = 1; read < nums.length; read++) {
    // Step 2: compare with the last value we KEPT
    const lastKept = nums[write - 1];
    //> read, value: nums[read], lastKept, isNew: nums[read] !== lastKept, write, numsBefore: nums

    // Step 3: something new gets the next free position
    if (nums[read] !== lastKept) {
      nums[write] = nums[read];
      write++;
    }
  }

  // Step 4: write is also the number of values kept
  return write;
}

// DRY RUN of removeDuplicates   (your own input: npm run dry 26 ...)
//   input: [0,0,1,1,2]
//
//   read | value | lastKept | isNew | write | numsBefore
//   -----|-------|----------|-------|-------|----------------
//   1    | 0     | 0        | false | 1     | [0, 0, 1, 1, 2]
//   2    | 1     | 0        | true  | 1     | [0, 0, 1, 1, 2]
//   3    | 1     | 1        | false | 2     | [0, 1, 1, 1, 2]
//   4    | 2     | 1        | true  | 2     | [0, 1, 1, 1, 2]
//
//   answer: [0, 1, 2]

// COMPARE
//   way           time     space   right when
//   cut out       O(n^2)   O(1)    never; splice hides a loop
//   Set           O(n)     O(n)    the array isn't sorted
//   read/write    O(n)     O(1)    the default answer
//
// FOLLOW-UPS
//   Allow each value twice (LC 80)?  Compare with nums[write - 2] and start at 2.
//   Remove a given value (LC 27)?    Keep when nums[read] !== val.
//
// REMEMBER
//   Sorted + "seen before?" = compare with the last kept value.
//   brute force -> shifting the tail -> repeats are neighbours -> read/write pointers
//   Your old bug: returning nothing. The answer is the count.

module.exports = { removeDuplicatesSplice, removeDuplicatesSet, removeDuplicates };
