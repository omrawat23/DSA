// Min, Max and Largest Difference (Easy)
//
// 1. IN PLAIN WORDS
//   Return the difference between the largest and smallest number. Empty list -> null.
//
// 2. EXAMPLES
//   [2, 9, 1, 5, 7]  -> 8   9 - 1
//   [4]              -> 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Comparing every pair is wasteful: the best pair always uses the max and the min.
//
// 4. THE PROPERTY
//   Both can be carried along in a single pass.
//
// FROM YOUR NOTION
//   this covers your pages Min and Max element and largest difference.
//   Buying before selling is a different problem: see Best Time to Buy and Sell Stock.

// ---------------------------------------------------------------
// WAY 1 · Every pair
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function largestDifferenceBrute(nums) {
  if (nums.length === 0) {
    return null;
  }

  let best = 0;

  for (const a of nums) {
    for (const b of nums) {
      best = Math.max(best, a - b);
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Carry min and max (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function largestDifference(nums) {
  if (nums.length === 0) {
    return null;
  }

  // Start from a real element, not 0, or negative lists go wrong
  let min = nums[0];
  let max = nums[0];

  for (const num of nums) {
    if (num < min) {
      min = num;
    }

    if (num > max) {
      max = num;
    }
    //> num, min, max
  }

  return max - min;
}

// DRY RUN of largestDifference   (your own input: npm run dry largest-difference ...)
//   input: [2,9,1,5,7]
//
//   num | min | max
//   ----|-----|----
//   2   | 2   | 2
//   9   | 2   | 9
//   1   | 1   | 9
//   5   | 1   | 9
//   7   | 1   | 9
//
//   answer: 8

// COMPARE
//   way                 time     space   right when
//   Every pair          O(n^2)   O(1)    say it first
//   Carry min and max   O(n)     O(1)    the default answer
//
// REMEMBER
//   Start min and max from the first element. JS trap: Math.max(...huge) can overflow the stack.

module.exports = { largestDifferenceBrute, largestDifference };
