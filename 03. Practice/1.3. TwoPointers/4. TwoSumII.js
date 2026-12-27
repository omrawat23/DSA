// LeetCode 167 · Two Sum II - Input Array Is Sorted (Medium)
// https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
//
// 1. IN PLAIN WORDS
//   Two Sum on a sorted list, using O(1) extra memory.
//   Traps: positions count from 1, so add 1 to each. Exactly one answer exists.
//
// 2. EXAMPLES
//   [2, 7, 11, 15], 9  -> [1, 2]
//   [2, 3, 4], 6       -> [1, 3]
//   [-1, 0], -1        -> [1, 2]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Checking every pair throws away what each comparison tells you.
//   In [2, 7, 11, 15] with target 9: if 2 + 15 is too big, then 15 is too big
//   with EVERYTHING, because 2 is the smallest number there is.
//
// 4. THE PROPERTY
//   Sorted, so one comparison removes one number for good.
//     sum too big   -> the largest is useless even with the smallest -> drop it
//     sum too small -> the smallest is useless even with the largest -> drop it
//   n numbers, one dropped per step -> O(n).

// ---------------------------------------------------------------
// WAY 1 · Every pair                          O(n^2) time, O(1) space
// ---------------------------------------------------------------
function twoSumIIBrute(numbers, target) {
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      const sum = numbers[i] + numbers[j];

      if (sum === target) {
        return [i + 1, j + 1];
      }
    }
  }

  return [];
}

// ---------------------------------------------------------------
// WAY 2 · Binary search for the partner  O(n log n) time, O(1) space
// ---------------------------------------------------------------
// The inner loop searches a sorted list, and that is binary search's job.
function twoSumIIBinary(numbers, target) {
  for (let i = 0; i < numbers.length; i++) {
    const need = target - numbers[i];

    // Search only to the right of i
    let low = i + 1;
    let high = numbers.length - 1;

    while (low <= high) {
      const middle = Math.floor((low + high) / 2);

      if (numbers[middle] === need) {
        return [i + 1, middle + 1];
      }

      if (numbers[middle] < need) {
        low = middle + 1;
      } else {
        high = middle - 1;
      }
    }
  }

  return [];
}

// ---------------------------------------------------------------
// WAY 3 · Map, as in Two Sum                    O(n) time, O(n) space
// ---------------------------------------------------------------
// Fast, but it breaks the O(1) memory rule and ignores that the list is sorted.
function twoSumIIMap(numbers, target) {
  const seen = new Map();

  for (let i = 0; i < numbers.length; i++) {
    const need = target - numbers[i];

    if (seen.has(need)) {
      return [seen.get(need) + 1, i + 1];
    }

    seen.set(numbers[i], i);
  }

  return [];
}

// ---------------------------------------------------------------
// WAY 4 · Two pointers (write this one)         O(n) time, O(1) space
// ---------------------------------------------------------------
function twoSumII(numbers, target) {
  // Step 1: smallest and largest
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    // Step 2: one comparison
    const sum = numbers[left] + numbers[right];
    //> left, right, leftValue: numbers[left], rightValue: numbers[right], sum, target

    if (sum === target) {
      return [left + 1, right + 1]; // positions count from 1
    }

    // Step 3: drop the number that can't be part of any answer
    if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return [];
}

// DRY RUN of twoSumII   (your own input: npm run dry 167 ...)
//   input: [1,3,4,5,7,11], 9
//
//   left | right | leftValue | rightValue | sum | target
//   -----|-------|-----------|------------|-----|-------
//   0    | 5     | 1         | 11         | 12  | 9
//   0    | 4     | 1         | 7          | 8   | 9
//   1    | 4     | 3         | 7          | 10  | 9
//   1    | 3     | 3         | 5          | 8   | 9
//   2    | 3     | 4         | 5          | 9   | 9
//
//   answer: [3, 4]

// COMPARE
//   way            time         space   right when
//   every pair     O(n^2)       O(1)    say it first
//   binary search  O(n log n)   O(1)    a natural first use of "sorted"
//   Map            O(n)         O(n)    the list is NOT sorted
//   two pointers   O(n)         O(1)    the default answer
//
// FOLLOW-UPS
//   Could we skip past the answer?  No. A number is dropped only when it fails with its best
//                                   possible partner, so an answer's number is never dropped.
//   Three numbers?                  Fix one, run this on the rest (LC 15).
//
// REMEMBER
//   Unsorted -> think Map. Sorted -> think two pointers.
//   brute force -> ignoring what a comparison says -> each one drops a number -> two pointers
//   Your old bugs: no branch for sum === target (endless loop), and forgetting the + 1.

module.exports = { twoSumIIBrute, twoSumIIBinary, twoSumIIMap, twoSumII };
