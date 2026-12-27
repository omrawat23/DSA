// LeetCode 540 · Single Element in a Sorted Array (Medium)
// https://leetcode.com/problems/single-element-in-a-sorted-array/
//
// 1. IN PLAIN WORDS
//   Every number appears twice, except one. The list is sorted. Find the single one.
//
// 2. EXAMPLES
//   [1, 1, 2, 3, 3, 4, 4, 8, 8]  -> 2
//   [3, 3, 7, 7, 10, 11, 11]     -> 10
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Scanning pair by pair ignores how regular the list is.
//
// 4. THE PROPERTY
//   Before the single number, pairs start at EVEN indexes: 0-1, 2-3. After it, everything
//   shifts by one. "Is the pair broken here?" goes F F F T T T -> binary search.
//
// FROM YOUR NOTION
//   you solved it by looking at both neighbours and the size of the left part. Forcing the
//   middle to be even removes most of those cases.

// ---------------------------------------------------------------
// WAY 1 · XOR everything
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
// x ^ x is 0, so the pairs cancel out.
function singleXor(nums) {
  let result = 0;

  for (const num of nums) {
    result = result ^ num;
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Binary search on pairs (write this one)
// time: O(log n)   space: O(1)
// ---------------------------------------------------------------
function singleNonDuplicate(nums) {
  let low = 0;
  let high = nums.length - 1;

  while (low < high) {
    let middle = Math.floor((low + high) / 2);

    // Step 1: stand at the start of a pair, which is an even index
    if (middle % 2 === 1) {
      middle--;
    }
    //> low, high, middle, pair: [nums[middle], nums[middle + 1]]

    if (nums[middle] === nums[middle + 1]) {
      low = middle + 2; // still intact, so the single one is further right
    } else {
      high = middle; // broken here or earlier, and middle may be the one
    }
  }

  return nums[low];
}

// DRY RUN of singleNonDuplicate   (your own input: npm run dry 540 ...)
//   input: [1,1,2,3,3,4,4,8,8]
//
//   low | high | middle | pair
//   ----|------|--------|-------
//   0   | 8    | 4      | [3, 4]
//   0   | 4    | 2      | [2, 3]
//   0   | 2    | 0      | [1, 1]
//
//   answer: 2

// COMPARE
//   way                      time       space   right when
//   XOR everything           O(n)       O(1)    the list isn't sorted
//   Binary search on pairs   O(log n)   O(1)    the default answer
//
// REMEMBER
//   Binary search needs a question whose answer flips once. Here: "is the pair broken?"

module.exports = { singleXor, singleNonDuplicate };
