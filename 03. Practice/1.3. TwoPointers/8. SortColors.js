// LeetCode 75 · Sort Colors (Medium, optional)
// https://leetcode.com/problems/sort-colors/
//
// 1. IN PLAIN WORDS
//   The array holds only 0s, 1s and 2s. Sort it in place, without sort().
//   Traps: change the same array. The follow-up wants ONE pass and O(1) memory.
//
// 2. EXAMPLES
//   [2, 0, 2, 1, 1, 0]  -> [0, 0, 1, 1, 2, 2]
//   [2, 0, 1]           -> [0, 1, 2]
//   [1]                 -> [1]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   A general sort compares pairs to learn who goes first. With three known
//   values there's nothing to learn: 0 is always first and 2 is always last.
//
// 4. THE PROPERTY
//   Each value knows its own region without comparing it to others:
//     0 -> front    2 -> back    1 -> whatever is left in the middle

function swap(nums, i, j) {
  const temp = nums[i];
  nums[i] = nums[j];
  nums[j] = temp;
}

// ---------------------------------------------------------------
// WAY 1 · Bubble sort                         O(n^2) time, O(1) space
// ---------------------------------------------------------------
function sortColorsBubble(nums) {
  for (let end = nums.length - 1; end > 0; end--) {
    // Each round floats the largest remaining value to the end
    for (let i = 0; i < end; i++) {
      if (nums[i] > nums[i + 1]) {
        swap(nums, i, i + 1);
      }
    }
  }
}

// ---------------------------------------------------------------
// WAY 2 · Count, then rewrite           O(n) time, O(1) space, two passes
// ---------------------------------------------------------------
function sortColorsCount(nums) {
  // Step 1: how many of each? The value is the index
  const count = [0, 0, 0];

  for (const num of nums) {
    count[num]++;
  }

  // Step 2: write that many 0s, then 1s, then 2s
  let write = 0;

  for (let color = 0; color <= 2; color++) {
    for (let i = 0; i < count[color]; i++) {
      nums[write] = color;
      write++;
    }
  }
}

// ---------------------------------------------------------------
// WAY 3 · Move Zeroes, twice            O(n) time, O(1) space, two passes
// ---------------------------------------------------------------
// Pack the 0s at the front, then pack the 1s after them. The 2s are left over.
function sortColorsTwoPass(nums) {
  let write = 0;

  for (let color = 0; color <= 1; color++) {
    for (let read = write; read < nums.length; read++) {
      if (nums[read] === color) {
        swap(nums, read, write);
        write++;
      }
    }
  }
}

// ---------------------------------------------------------------
// WAY 4 · Three regions (write this one)  O(n) time, O(1) space, one pass
// ---------------------------------------------------------------
// Known as the Dutch national flag algorithm. These regions stay true throughout:
//   before low     all 0
//   low to mid-1   all 1
//   mid to high    not looked at yet
//   after high     all 2
function sortColors(nums) {
  let low = 0;
  let mid = 0;
  let high = nums.length - 1;

  // Step 1: go on while something hasn't been looked at. <=, because high itself hasn't
  while (mid <= high) {
    //> low, mid, high, value: nums[mid], numsBefore: nums
    if (nums[mid] === 0) {
      // Step 2: a 0 goes to the front. What comes back is a 1 (or itself),
      // already looked at, so mid can move on
      swap(nums, low, mid);
      low++;
      mid++;
    } else if (nums[mid] === 1) {
      // Step 3: a 1 is already in the middle
      mid++;
    } else {
      // Step 4: a 2 goes to the back. What comes back is UNKNOWN,
      // so mid stays and looks at it next
      swap(nums, mid, high);
      high--;
    }
  }
}

// DRY RUN of sortColors   (your own input: npm run dry 75 ...)
//   input: [2,0,2,1,1,0]
//
//   low | mid | high | value | numsBefore
//   ----|-----|------|-------|-------------------
//   0   | 0   | 5    | 2     | [2, 0, 2, 1, 1, 0]
//   0   | 0   | 4    | 0     | [0, 0, 2, 1, 1, 2]
//   1   | 1   | 4    | 0     | [0, 0, 2, 1, 1, 2]
//   2   | 2   | 4    | 2     | [0, 0, 2, 1, 1, 2]
//   2   | 2   | 3    | 1     | [0, 0, 1, 1, 2, 2]
//   2   | 3   | 3    | 1     | [0, 0, 1, 1, 2, 2]
//
//   answer: [0, 0, 1, 1, 2, 2]

// COMPARE
//   way             time     space   passes   right when
//   bubble sort     O(n^2)   O(1)    many     never
//   count           O(n)     O(1)    2        plain numbers; simplest
//   pack twice      O(n)     O(1)    2        items carry other data, not just a colour
//   three regions   O(n)     O(1)    1        the follow-up answer
//
// FOLLOW-UPS
//   k colours?   Counting: O(n + k).
//   Used where?  Quicksort uses these three regions to handle repeated values.
//
// REMEMBER
//   After swapping with low, move mid. After swapping with high, DON'T.
//   brute force -> comparing known values -> each value knows its region -> three pointers

module.exports = { sortColorsBubble, sortColorsCount, sortColorsTwoPass, sortColors };
