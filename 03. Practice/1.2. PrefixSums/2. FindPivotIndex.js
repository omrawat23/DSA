// LeetCode 724 · Find Pivot Index (Easy)
// https://leetcode.com/problems/find-pivot-index/
//
// 1. IN PLAIN WORDS
//   Find the first index where the sum of everything on its left equals the
//   sum of everything on its right. No such index -> -1.
//   Traps: the pivot itself is on neither side. An empty side sums to 0.
//          Several pivots? Return the leftmost.
//
// 2. EXAMPLES
//   [1, 7, 3, 6, 5, 6]  -> 3    1 + 7 + 3 = 11 = 5 + 6
//   [1, 2, 3]           -> -1
//   [2, 1, -1]          -> 0    left is empty (0), right is 1 - 1 = 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each index, add up the left side and the right side from scratch.
//   Moving one step only shifts ONE number from right to left, yet we re-add everything.
//
// 4. THE PROPERTY
//   left + pivot + right = total, and total never changes.
//   So right = total - left - pivot. Knowing left is enough.

// ---------------------------------------------------------------
// WAY 1 · Add both sides at each index        O(n^2) time, O(1) space
// ---------------------------------------------------------------
function pivotIndexBrute(nums) {
  for (let i = 0; i < nums.length; i++) {
    let leftSum = 0;
    let rightSum = 0;

    for (let j = 0; j < i; j++) {
      leftSum += nums[j];
    }

    for (let j = i + 1; j < nums.length; j++) {
      rightSum += nums[j];
    }

    if (leftSum === rightSum) {
      return i;
    }
  }

  return -1;
}

// ---------------------------------------------------------------
// WAY 2 · Prefix array                          O(n) time, O(n) space
// ---------------------------------------------------------------
// Straight from Range Sum Query: each side is a range, so each is one lookup.
function pivotIndexPrefix(nums) {
  const prefix = [0]; // prefix[i] = sum before index i

  for (let i = 0; i < nums.length; i++) {
    prefix.push(prefix[i] + nums[i]);
  }

  const total = prefix[nums.length];

  for (let i = 0; i < nums.length; i++) {
    const leftSum = prefix[i];
    const rightSum = total - prefix[i + 1];

    if (leftSum === rightSum) {
      return i;
    }
  }

  return -1;
}

// ---------------------------------------------------------------
// WAY 3 · Running left sum (write this one)     O(n) time, O(1) space
// ---------------------------------------------------------------
// We only ever read the prefix at i, so one variable can replace the array.
function pivotIndex(nums) {
  // Step 1: the total, which never changes
  let total = 0;

  for (const num of nums) {
    total += num;
  }

  // Step 2: nothing is to the left of index 0
  let leftSum = 0;

  for (let i = 0; i < nums.length; i++) {
    // Step 3: whatever isn't left or pivot is right
    const rightSum = total - leftSum - nums[i];
    //> i, num: nums[i], leftSum, rightSum, equal: leftSum === rightSum

    if (leftSum === rightSum) {
      return i; // going left to right, so the first hit is the leftmost
    }

    // Step 4: add nums[i] AFTER the check. It's left of the next index, not of itself
    leftSum += nums[i];
  }

  return -1;
}

// DRY RUN of pivotIndex   (your own input: npm run dry 724 ...)
//   input: [1,7,3,6,5,6]
//
//   i | num | leftSum | rightSum | equal
//   --|-----|---------|----------|------
//   0 | 1   | 0       | 27       | false
//   1 | 7   | 1       | 20       | false
//   2 | 3   | 8       | 17       | false
//   3 | 6   | 11      | 11       | true
//
//   answer: 3

// COMPARE
//   way            time     space   right when
//   add both sides O(n^2)   O(1)    never; shows the waste
//   prefix array   O(n)     O(n)    you'll ask for other ranges too
//   running sum    O(n)     O(1)    the default answer
//
// FOLLOW-UPS
//   Why not two pointers from both ends?  Negatives: a bigger side can still shrink later.
//   LC 1991 is this same problem.
//
// REMEMBER
//   If the total is fixed, one side gives you the other.
//   brute force -> re-adding both sides -> right = total - left - pivot -> running sum

module.exports = { pivotIndexBrute, pivotIndexPrefix, pivotIndex };
