// LeetCode 1802 · Maximum Value at a Given Index (Medium)
// https://leetcode.com/problems/maximum-value-at-a-given-index-in-a-bounded-array/
//
// 1. IN PLAIN WORDS
//   Build an array of n positive whole numbers. Neighbours differ by at most 1 and the total is
//   at most maxSum. What's the largest value possible at the given index?
//
// 2. EXAMPLES
//   n = 4, index = 2, maxSum = 6   -> 2   1, 2, 2, 1
//   n = 6, index = 1, maxSum = 10  -> 3   2, 3, 2, 1, 1, 1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Try a peak of 1, 2, 3... and add up the cheapest array for each.
//
// 4. THE PROPERTY
//   The cheapest array is a mountain: the peak, then one less per step, never below 1.
//   A higher peak always costs more -> F/T flips once -> binary search the peak.
//   And a run like 5 + 4 + 3 has a formula, so the cost takes O(1).
//
// FROM YOUR NOTION
//   this is your solution. The formula is split into named pieces here.

// ---------------------------------------------------------------
// WAY 1 · Raise the peak
// time: O(n * answer)   space: O(1)
// ---------------------------------------------------------------
function maxValueBrute(n, index, maxSum) {
  let peak = 1;

  while (true) {
    let total = 0;

    for (let i = 0; i < n; i++) {
      const distance = Math.abs(i - index);
      total += Math.max(1, peak + 1 - distance); // the cost of a peak one higher
    }

    if (total > maxSum) {
      return peak;
    }

    peak++;
  }
}

// ---------------------------------------------------------------
// WAY 2 · Binary search the peak (write this one)
// time: O(log maxSum)   space: O(1)
// ---------------------------------------------------------------
// Cost of "count" cells next to the peak on one side.
function sideCost(peak, count) {
  const falling = Math.min(count, peak - 1); // cells that are peak-1, peak-2, ...
  const ones = count - falling; // the rest are all 1

  const first = peak - 1;
  const last = peak - falling;
  const fallingSum = ((first + last) * falling) / 2; // average * how many

  return fallingSum + ones;
}

function maxValue(n, index, maxSum) {
  let low = 1;
  let high = maxSum;

  while (low < high) {
    // Round UP: with low = middle below, rounding down could loop forever
    const middle = Math.ceil((low + high) / 2);

    const leftCells = index;
    const rightCells = n - index - 1;
    const total = middle + sideCost(middle, leftCells) + sideCost(middle, rightCells);
    //> low, high, peak: middle, total, fits: total <= maxSum

    if (total <= maxSum) {
      low = middle; // fits, but try higher
    } else {
      high = middle - 1;
    }
  }

  return low;
}

// DRY RUN of maxValue   (your own input: npm run dry 1802 ...)
//   input: 4, 2, 6
//
//   low | high | peak | total | fits
//   ----|------|------|-------|------
//   1   | 6    | 4    | 12    | false
//   1   | 3    | 2    | 5     | true
//   2   | 3    | 3    | 8     | false
//
//   answer: 2

// COMPARE
//   way                      time            space   right when
//   Raise the peak           O(n * answer)   O(1)    say it first
//   Binary search the peak   O(log maxSum)   O(1)    the default answer
//
// REMEMBER
//   "Largest x that works": low = middle, and round the middle up.

module.exports = { maxValueBrute, maxValue };
