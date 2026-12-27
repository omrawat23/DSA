// LeetCode 34 · Search for Range (First and Last Position) (Medium)
// https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/
// On your AlgoExpert list: number 64
//
// 1. IN PLAIN WORDS
//   The list is sorted and may contain repeats. Return the first and last index of target,
//   or [-1, -1].
//
// 2. EXAMPLES
//   [5, 7, 7, 8, 8, 10], 8  -> [3, 4]
//   [5, 7, 7, 8, 8, 10], 6  -> [-1, -1]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Finding one copy and walking outwards is O(n) when all the numbers are equal.
//
// 4. THE PROPERTY
//   "Is nums[i] >= target?" gives F F F T T T along the list. The first T is the first
//   position. The first T for target + 1 is one step past the last position.

// ---------------------------------------------------------------
// WAY 1 · Scan
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function searchRangeBrute(nums, target) {
  return [nums.indexOf(target), nums.lastIndexOf(target)];
}

// ---------------------------------------------------------------
// WAY 2 · Two boundary searches (write this one)
// time: O(log n)   space: O(1)
// ---------------------------------------------------------------
// The first index whose value is >= target. If there is none, nums.length.
function firstAtLeast(nums, target) {
  let low = 0;
  let high = nums.length;

  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    //> lookingFor: target, low, high, middle, value: nums[middle]

    if (nums[middle] >= target) {
      high = middle; // could be the first one, so keep it
    } else {
      low = middle + 1;
    }
  }

  return low;
}

function searchRange(nums, target) {
  const first = firstAtLeast(nums, target);

  // Past the end, or a different number: target isn't there
  if (first === nums.length || nums[first] !== target) {
    return [-1, -1];
  }

  const last = firstAtLeast(nums, target + 1) - 1;

  return [first, last];
}

// DRY RUN of searchRange   (your own input: npm run dry 34 ...)
//   input: [5,7,7,8,8,10], 8
//
//   lookingFor | low | high | middle | value
//   -----------|-----|------|--------|------
//   8          | 0   | 6    | 3      | 8
//   8          | 0   | 3    | 1      | 7
//   8          | 2   | 3    | 2      | 7
//   9          | 0   | 6    | 3      | 8
//   9          | 4   | 6    | 5      | 10
//   9          | 4   | 5    | 4      | 8
//
//   answer: [3, 4]

// COMPARE
//   way                     time       space   right when
//   Scan                    O(n)       O(1)    say it first
//   Two boundary searches   O(log n)   O(1)    the default answer
//
// REMEMBER
//   Learn "first index where the answer turns true". It solves most binary search problems.

module.exports = { searchRangeBrute, searchRange };
