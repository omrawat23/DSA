// Max Sum Increasing Subsequence (Hard)
// On your AlgoExpert list: number 48
//
// 1. IN PLAIN WORDS
//   Among all strictly rising sequences (skipping allowed), what's the largest SUM?
//
// 2. EXAMPLES
//   [10, 70, 20, 30, 50, 11, 30]  -> 110   10, 20, 30, 50
//   [-5, -2]                      -> -2    at least one number
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Take or skip each number: 2^n.
//
// 4. THE PROPERTY
//   "Best sum ENDING here" = this number + the best sum ending at a smaller number before it, if
//   that helps. The same skeleton as the longest increasing subsequence.

// ---------------------------------------------------------------
// WAY 1 · Try every subsequence
// time: O(n * 2^n)   space: O(n)
// ---------------------------------------------------------------
function maxSumIncreasingBrute(nums) {
  let best = -Infinity;

  for (let mask = 1; mask < 2 ** nums.length; mask++) {
    let sum = 0;
    let last = -Infinity;
    let rising = true;

    for (let i = 0; i < nums.length; i++) {
      if ((mask & (1 << i)) === 0) {
        continue;
      }

      if (nums[i] <= last) {
        rising = false;
        break;
      }

      sum += nums[i];
      last = nums[i];
    }

    if (rising) {
      best = Math.max(best, sum);
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Best sum ending here (write this one)
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function maxSumIncreasing(nums) {
  const sums = []; // sums[i] = best rising sum that ends with nums[i]
  let best = -Infinity;

  for (let i = 0; i < nums.length; i++) {
    let sum = nums[i]; // start fresh here

    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        sum = Math.max(sum, sums[j] + nums[i]);
      }
    }

    sums.push(sum);
    best = Math.max(best, sum);
    //> num: nums[i], bestSumEndingHere: sum, best
  }

  return best;
}

// DRY RUN of maxSumIncreasing   (your own input: npm run dry max-sum-increasing ...)
//   input: [10,70,20,30,50,11,30]
//
//   num | bestSumEndingHere | best
//   ----|-------------------|-----
//   10  | 10                | 10
//   70  | 80                | 80
//   20  | 30                | 80
//   30  | 60                | 80
//   50  | 110               | 110
//   11  | 21                | 110
//   30  | 60                | 110
//
//   answer: 110

// COMPARE
//   way                     time         space   right when
//   Try every subsequence   O(n * 2^n)   O(n)    say it first
//   Best sum ending here    O(n^2)       O(n)    the default answer
//
// FOLLOW-UPS
//   The sequence itself? Store which j gave the best sum, then follow those links back.
//
// REMEMBER
//   Learn the skeleton once: for each i, look back at every compatible j.

module.exports = { maxSumIncreasingBrute, maxSumIncreasing };
