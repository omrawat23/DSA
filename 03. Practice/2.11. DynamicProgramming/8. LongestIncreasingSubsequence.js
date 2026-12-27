// LeetCode 300 · Longest Increasing Subsequence (Medium)
// https://leetcode.com/problems/longest-increasing-subsequence/
// On your AlgoExpert list: number 84
//
// 1. IN PLAIN WORDS
//   The length of the longest strictly rising sequence. Numbers may be skipped, not reordered.
//
// 2. EXAMPLES
//   [10, 9, 2, 5, 3, 7, 101, 18]  -> 4   2, 3, 7, 18
//   [7, 7]                        -> 1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Take or skip each number: 2^n.
//
// 4. THE PROPERTY
//   "Longest one ENDING here" = 1 + the longest one ending at a smaller number before me.
//   Faster: for each length, keep only the SMALLEST possible last number, because it's the
//   easiest to extend. Those last numbers are sorted, so binary search works.

// ---------------------------------------------------------------
// WAY 1 · Take or skip
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function lisBrute(nums, index = 0, last = -Infinity) {
  if (index === nums.length) {
    return 0;
  }

  let best = lisBrute(nums, index + 1, last); // skip

  if (nums[index] > last) {
    const take = 1 + lisBrute(nums, index + 1, nums[index]);
    best = Math.max(best, take);
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Longest ending here
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function lisTable(nums) {
  const longest = []; // longest[i] = longest sequence that ends with nums[i]
  let best = 0;

  for (let i = 0; i < nums.length; i++) {
    let length = 1; // on its own

    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        length = Math.max(length, longest[j] + 1);
      }
    }

    longest.push(length);
    best = Math.max(best, length);
    //> num: nums[i], longestEndingHere: length, best
  }

  return best;
}

// DRY RUN of lisTable   (your own input: npm run dry 300 ...)
//   input: [10,9,2,5,3,7,101,18]
//
//   num | longestEndingHere | best
//   ----|-------------------|-----
//   10  | 1                 | 1
//   9   | 1                 | 1
//   2   | 1                 | 1
//   5   | 2                 | 2
//   3   | 2                 | 2
//   7   | 3                 | 3
//   101 | 4                 | 4
//   18  | 4                 | 4
//
//   answer: 4

// ---------------------------------------------------------------
// WAY 3 · Smallest last numbers + binary search (write this one)
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function lis(nums) {
  // lasts[k] = smallest last number of any rising sequence of length k + 1
  const lasts = [];

  for (const num of nums) {
    // Find the first last-number that is >= num
    let low = 0;
    let high = lasts.length;

    while (low < high) {
      const middle = Math.floor((low + high) / 2);

      if (lasts[middle] >= num) {
        high = middle;
      } else {
        low = middle + 1;
      }
    }

    // num is a better ending for that length. Past the end = a new longest one
    lasts[low] = num;
    //> num, position: low, lasts
  }

  return lasts.length;
}

// DRY RUN of lis   (your own input: npm run dry 300 ...)
//   input: [10,9,2,5,3,7,101,18]
//
//   num | position | lasts
//   ----|----------|---------------
//   10  | 0        | [10]
//   9   | 0        | [9]
//   2   | 0        | [2]
//   5   | 1        | [2, 5]
//   3   | 1        | [2, 3]
//   7   | 2        | [2, 3, 7]
//   101 | 3        | [2, 3, 7, 101]
//   18  | 3        | [2, 3, 7, 18]
//
//   answer: 4

// COMPARE
//   way                                     time         space   right when
//   Take or skip                            O(2^n)       O(n)    say it first
//   Longest ending here                     O(n^2)       O(n)    easiest DP, and you can rebuild the sequence
//   Smallest last numbers + binary search   O(n log n)   O(n)    large inputs
//
// REMEMBER
//   lasts is not the sequence itself; only its length is right.

module.exports = { lisBrute, lisTable, lis };
