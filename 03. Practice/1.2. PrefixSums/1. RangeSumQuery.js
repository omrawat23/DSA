// LeetCode 303 · Range Sum Query - Immutable (Easy)
// https://leetcode.com/problems/range-sum-query-immutable/
//
// 1. IN PLAIN WORDS
//   You get an array once. Then many questions: "sum from index left to right?"
//   Traps: both ends are included. The array never changes ("immutable").
//
// 2. EXAMPLES   nums = [-2, 0, 3, -5, 2, -1]
//   sumRange(0, 2)  ->  1   -2 + 0 + 3
//   sumRange(2, 5)  -> -1   3 - 5 + 2 - 1
//   sumRange(3, 3)  -> -5   a range of one
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Add the range up for every question. nums[3] gets added again in every
//   question that covers it. The loop only answers: "what does this stretch total?"
//
// 4. THE PROPERTY
//   A stretch is a difference of two totals that both start at 0:
//
//     [ ------- total up to right ------- ]
//     [ total before left ][ what I want  ]
//
//   So work out the totals from 0 once. After that each question is one subtraction.

// ---------------------------------------------------------------
// WAY 1 · Add it up every time      build O(1), each query O(n), space O(1)
// ---------------------------------------------------------------
class NumArrayBrute {
  constructor(nums) {
    this.nums = nums;
  }

  sumRange(left, right) {
    let sum = 0;

    for (let i = left; i <= right; i++) {
      sum += this.nums[i];
    }

    return sum;
  }
}

// ---------------------------------------------------------------
// WAY 2 · Store every answer    build O(n^2), each query O(1), space O(n^2)
// ---------------------------------------------------------------
// Precompute all ranges. Queries are instant, but the table is huge.
class NumArrayTable {
  constructor(nums) {
    this.table = []; // table[left][right] = sum of that range

    for (let left = 0; left < nums.length; left++) {
      const row = new Array(nums.length).fill(0);
      let sum = 0;

      for (let right = left; right < nums.length; right++) {
        sum += nums[right];
        row[right] = sum;
      }

      this.table.push(row);
    }
  }

  sumRange(left, right) {
    return this.table[left][right];
  }
}

// ---------------------------------------------------------------
// WAY 3 · Prefix sums (write this one)
//                               build O(n), each query O(1), space O(n)
// ---------------------------------------------------------------
// prefix[i] = sum of the first i numbers = everything BEFORE index i.
class NumArray {
  constructor(nums) {
    // Step 1: the first 0 numbers sum to 0. This spare slot means left = 0
    // needs no special case
    this.prefix = [0];

    // Step 2: each total is the previous total plus one number
    for (let i = 0; i < nums.length; i++) {
      const total = this.prefix[i] + nums[i];
      this.prefix.push(total);
      //> i, num: nums[i], prefix: this.prefix
    }
  }

  sumRange(left, right) {
    // Step 3: everything up to and including right...
    const throughRight = this.prefix[right + 1];

    // Step 4: ...minus everything before left
    const beforeLeft = this.prefix[left];

    return throughRight - beforeLeft;
  }
}

// DRY RUN of NumArray   (your own input: npm run dry 303 ...)
//   input: [-2,0,3,-5,2,-1]
//
//   i | num | prefix
//   --|-----|---------------------------
//   0 | -2  | [0, -2]
//   1 | 0   | [0, -2, -2]
//   2 | 3   | [0, -2, -2, 1]
//   3 | -5  | [0, -2, -2, 1, -4]
//   4 | 2   | [0, -2, -2, 1, -4, -2]
//   5 | -1  | [0, -2, -2, 1, -4, -2, -3]

// COMPARE (q = number of queries)
//   way          total time    space    right when
//   add up       O(n * q)      O(1)     one or two queries
//   full table   O(n^2 + q)    O(n^2)   tiny array; shows "precompute" taken too far
//   prefix sums  O(n + q)      O(n)     the default answer
//
// FOLLOW-UPS
//   The array changes between queries (LC 307)?  Fenwick tree or segment tree, O(log n) each.
//   A grid instead of a list?                    2D prefix sums (LC 304).
//   Works for max too?  No. You can subtract a sum back out, but not a max.
//
// REMEMBER
//   sum(left..right) = prefix[right + 1] - prefix[left]
//   brute force -> re-adding the same numbers -> a range is a difference of totals -> prefix sums

module.exports = { NumArrayBrute, NumArrayTable, NumArray };
