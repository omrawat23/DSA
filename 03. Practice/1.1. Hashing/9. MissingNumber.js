// LeetCode 268 · Missing Number (Easy)
// https://leetcode.com/problems/missing-number/
//
// 1. IN PLAIN WORDS
//   The list holds n different numbers from 0 to n, so exactly one is missing. Find it.
//
// 2. EXAMPLES
//   [3, 0, 1]  -> 2
//   [0, 1]     -> 2   the missing one can be n itself
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each number from 0 to n, scan the list for it.
//   The inner loop only answers: "is this number here?"
//
// 4. THE PROPERTY
//   That's a lookup -> Set. But there's more: we know what the full list adds up to,
//   so the missing number is simply the gap between the two sums.
//
// FROM YOUR NOTION
//   you wrote the sum version (way 3).

// ---------------------------------------------------------------
// WAY 1 · Search for each number
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function missingNumberBrute(nums) {
  for (let number = 0; number <= nums.length; number++) {
    if (!nums.includes(number)) {
      return number;
    }
  }
}

// ---------------------------------------------------------------
// WAY 2 · Set
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function missingNumberSet(nums) {
  const seen = new Set(nums);

  for (let number = 0; number <= nums.length; number++) {
    if (!seen.has(number)) {
      return number;
    }
  }
}

// ---------------------------------------------------------------
// WAY 3 · Expected sum minus real sum (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function missingNumber(nums) {
  // Step 1: 0 + 1 + ... + n has a formula
  const n = nums.length;
  const expected = (n * (n + 1)) / 2;

  // Step 2: what we really have
  let actual = 0;

  for (const num of nums) {
    actual += num;
    //> num, actual, expected, gap: expected - actual
  }

  // Step 3: the gap is the missing number
  return expected - actual;
}

// DRY RUN of missingNumber   (your own input: npm run dry 268 ...)
//   input: [3,0,1]
//
//   num | actual | expected | gap
//   ----|--------|----------|----
//   3   | 3      | 6        | 3
//   0   | 3      | 6        | 3
//   1   | 4      | 6        | 2
//
//   answer: 2

// ---------------------------------------------------------------
// WAY 4 · XOR
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
// x ^ x is 0, so every number that appears both as an index and as a value
// cancels out. Only the missing one is left.
function missingNumberXor(nums) {
  let result = nums.length;

  for (let i = 0; i < nums.length; i++) {
    result = result ^ i;
    result = result ^ nums[i];
  }

  return result;
}

// COMPARE
//   way                           time     space   right when
//   Search for each number        O(n^2)   O(1)    say it first
//   Set                           O(n)     O(n)    several numbers may be missing
//   Expected sum minus real sum   O(n)     O(1)    the default answer
//   XOR                           O(n)     O(1)    the sum could get too big
//
// REMEMBER
//   Known full set, one missing -> compare totals.

module.exports = {
  missingNumberBrute,
  missingNumberSet,
  missingNumber,
  missingNumberXor,
};
