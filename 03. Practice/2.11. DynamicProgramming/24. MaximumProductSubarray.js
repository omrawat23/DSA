// LeetCode 152 · Maximum Product Subarray (Medium)
// https://leetcode.com/problems/maximum-product-subarray/
//
// 1. IN PLAIN WORDS
//   Find the largest product of a contiguous stretch.
//
// 2. EXAMPLES
//   [2, 3, -2, 4]  -> 6
//   [-2, 3, -4]    -> 24   two minus signs cancel out
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Every start and every end.
//
// 4. THE PROPERTY
//   Kadane alone fails, because a negative number turns the WORST product into the best one. So carry
//   both: the largest and the smallest product ending here.

// ---------------------------------------------------------------
// WAY 1 · Every start and end
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function maxProductBrute(nums) {
  let best = -Infinity;

  for (let start = 0; start < nums.length; start++) {
    let product = 1;

    for (let end = start; end < nums.length; end++) {
      product *= nums[end];
      best = Math.max(best, product);
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Largest and smallest ending here (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function maxProduct(nums) {
  let largest = nums[0];
  let smallest = nums[0];
  let best = nums[0];

  for (let i = 1; i < nums.length; i++) {
    const num = nums[i];

    // Three options: start again here, or extend either of the two
    const fromLargest = largest * num;
    const fromSmallest = smallest * num;

    // Both products are computed BEFORE largest changes
    largest = Math.max(num, fromLargest, fromSmallest);
    smallest = Math.min(num, fromLargest, fromSmallest);
    best = Math.max(best, largest);
    //> num, largest, smallest, best
  }

  return best;
}

// DRY RUN of maxProduct   (your own input: npm run dry 152 ...)
//   input: [2,3,-2,4]
//
//   num | largest | smallest | best
//   ----|---------|----------|-----
//   3   | 6       | 3        | 6
//   -2  | -2      | -12      | 6
//   4   | 4       | -48      | 6
//
//   answer: 6

// COMPARE
//   way                                time     space   right when
//   Every start and end                O(n^2)   O(1)    say it first
//   Largest and smallest ending here   O(n)     O(1)    the default answer
//
// REMEMBER
//   Signs can flip -> carry the minimum as well as the maximum.

module.exports = { maxProductBrute, maxProduct };
