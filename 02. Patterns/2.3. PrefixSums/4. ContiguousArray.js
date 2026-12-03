// LeetCode 525: Contiguous Array
// Longest contiguous subarray with as many 0s as 1s.
//
// Chain:
//   brute force -> every start, every end, count zeros and ones, O(n^2)
//   bottleneck  -> recounting overlapping slices
//   property    -> count 1 as +1 and 0 as -1. If the running balance is the same
//                  at two indexes, the slice between them is balanced.
//   fix         -> Map of balance -> FIRST index it appeared, O(n)
//
// Not attempted by me yet: written up from the Gemini session.
// Same trick as Subarray Sum Equals K (looking for sum 0),
// but it stores the earliest index instead of a count, because it wants the LONGEST.
//
// Why firstSeen.set(0, -1):
//   balance 0 "happens" just before index 0. A balanced slice from index 0 to i
//   then has length i - (-1) = i + 1.
// Why never overwrite an index:
//   a later index would make every future slice shorter.

// Balance + first-seen Map: O(n) time, O(n) space.
function findMaxLength(nums) {
  const firstSeen = new Map();
  firstSeen.set(0, -1);

  let balance = 0;
  let maxLen = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 1) {
      balance += 1;
    } else {
      balance -= 1;
    }

    if (firstSeen.has(balance)) {
      const length = i - firstSeen.get(balance);

      if (length > maxLen) {
        maxLen = length;
      }
    } else {
      firstSeen.set(balance, i); // only the first time
    }
  }

  return maxLen;
}

// Brute force: O(n^2) time.
function findMaxLengthBrute(nums) {
  let maxLen = 0;

  for (let i = 0; i < nums.length; i++) {
    let zeros = 0;
    let ones = 0;

    for (let j = i; j < nums.length; j++) {
      if (nums[j] === 0) {
        zeros++;
      } else {
        ones++;
      }

      if (zeros === ones) {
        const length = j - i + 1;

        if (length > maxLen) {
          maxLen = length;
        }
      }
    }
  }

  return maxLen;
}

module.exports = { findMaxLength, findMaxLengthBrute };

// Link: https://leetcode.com/problems/contiguous-array/description/
