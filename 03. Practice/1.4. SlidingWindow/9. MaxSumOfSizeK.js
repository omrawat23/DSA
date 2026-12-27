// Maximum Sum of K Numbers in a Row (Easy)
//
// 1. IN PLAIN WORDS
//   Find the biggest sum of exactly k neighbours. Return null if the list is shorter than k.
//
// 2. EXAMPLES
//   [1, 2, 5, 2, 8, 1, 5], 2  -> 10   2 + 8
//   [1, 2, 5, 2, 8, 1, 5], 4  -> 17   2 + 5 + 2 + 8
//   [1], 2                    -> null
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Add up all k numbers for every start. Neighbouring windows share k - 1 of them.
//
// 4. THE PROPERTY
//   The next window = this one, minus the number leaving, plus the number entering.
//
// FROM YOUR NOTION
//   this is your Sliding Window Pattern page. It's the simplest window: fixed size, never shrinks.

// ---------------------------------------------------------------
// WAY 1 · Add up every window
// time: O(n * k)   space: O(1)
// ---------------------------------------------------------------
function maxSumBrute(nums, k) {
  if (nums.length < k) {
    return null;
  }

  let best = -Infinity; // not 0, because all the sums may be negative

  for (let start = 0; start + k <= nums.length; start++) {
    let sum = 0;

    for (let i = start; i < start + k; i++) {
      sum += nums[i];
    }

    best = Math.max(best, sum);
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Slide the window (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function maxSumOfSizeK(nums, k) {
  if (nums.length < k) {
    return null;
  }

  // Step 1: the first window
  let sum = 0;

  for (let i = 0; i < k; i++) {
    sum += nums[i];
  }

  let best = sum;

  // Step 2: slide. nums[right] enters, nums[right - k] leaves
  for (let right = k; right < nums.length; right++) {
    const entering = nums[right];
    const leaving = nums[right - k];

    sum = sum + entering - leaving;
    best = Math.max(best, sum);
    //> right, entering, leaving, sum, best
  }

  return best;
}

// DRY RUN of maxSumOfSizeK   (your own input: npm run dry max-sum-k ...)
//   input: [1,2,5,2,8,1,5], 2
//
//   right | entering | leaving | sum | best
//   ------|----------|---------|-----|-----
//   2     | 5        | 1       | 7   | 7
//   3     | 2        | 2       | 7   | 7
//   4     | 8        | 5       | 10  | 10
//   5     | 1        | 2       | 9   | 10
//   6     | 5        | 8       | 6   | 10
//
//   answer: 10

// COMPARE
//   way                   time       space   right when
//   Add up every window   O(n * k)   O(1)    say it first
//   Slide the window      O(n)       O(1)    the default answer
//
// REMEMBER
//   Fixed-size window: add one, remove one, compare.

module.exports = { maxSumBrute, maxSumOfSizeK };
