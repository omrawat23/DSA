// LeetCode 15 · 3Sum (Medium)
// https://leetcode.com/problems/3sum/
// Also read: https://allahabadi.dev/blogs/dsa-interview-questions/3sum-javascript/
//
// 1. IN PLAIN WORDS
//   Find every set of three numbers that adds up to 0. Return the values.
//   Traps: no repeated triplets, though a value may be used twice if it's in the
//          list twice ([-1, -1, 2]). Any order is fine.
//
// 2. EXAMPLES
//   [-1, 0, 1, 2, -1, -4]  -> [[-1, -1, 2], [-1, 0, 1]]
//   [0, 1, 1]              -> []
//   [0, 0, 0, 0]           -> [[0, 0, 0]]   once, not four times
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Three nested loops. Once two numbers are chosen, the third is already decided:
//   it must be -(a + b). The innermost loop only answers "is it in here?"
//
// 4. THE PROPERTY
//   Fix ONE number a. What remains is "find two that add up to -a", which is Two Sum.
//   Sort first and you get two things for free:
//     - Two Sum II, with no extra memory
//     - equal values sit together, so skipping repeats is one comparison

// ---------------------------------------------------------------
// WAY 1 · Three loops + a Set for repeats     O(n^3) time, O(n^2) space
// ---------------------------------------------------------------
function threeSumBrute(nums) {
  const sorted = [...nums];
  sorted.sort((a, b) => a - b); // so equal triplets look identical

  const seen = new Set();
  const result = [];

  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length; j++) {
      for (let k = j + 1; k < sorted.length; k++) {
        const sum = sorted[i] + sorted[j] + sorted[k];

        if (sum !== 0) {
          continue;
        }

        const triplet = [sorted[i], sorted[j], sorted[k]];
        const key = triplet.join(",");

        if (!seen.has(key)) {
          seen.add(key);
          result.push(triplet);
        }
      }
    }
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Fix one, Set for the other two       O(n^2) time, O(n) space
// ---------------------------------------------------------------
// The Two Sum trick inside a loop.
function threeSumSet(nums) {
  const sorted = [...nums];
  sorted.sort((a, b) => a - b);

  const result = [];

  for (let i = 0; i < sorted.length; i++) {
    // Same first number as last time -> same triplets again
    if (i > 0 && sorted[i] === sorted[i - 1]) {
      continue;
    }

    const seen = new Set(); // values passed since i
    const used = new Set(); // third values already reported for this i

    for (let j = i + 1; j < sorted.length; j++) {
      const need = 0 - sorted[i] - sorted[j];

      if (seen.has(need) && !used.has(sorted[j])) {
        result.push([sorted[i], need, sorted[j]]);
        used.add(sorted[j]);
      }

      seen.add(sorted[j]);
    }
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 3 · Sort, fix one, two pointers (write this one)
//                                             O(n^2) time, O(n) space
// ---------------------------------------------------------------
// The O(n) is only the sorted copy.
function threeSum(nums) {
  // Step 1: sort
  const sorted = [...nums];
  sorted.sort((a, b) => a - b);

  const result = [];

  // Step 2: fix the smallest number of the triplet
  for (let i = 0; i < sorted.length - 2; i++) {
    // Step 3: smallest is above 0 -> three positives can't reach 0
    if (sorted[i] > 0) {
      break;
    }

    // Step 4: skip a repeated first number. Look BACK, so [-1, -1, 2] survives
    if (i > 0 && sorted[i] === sorted[i - 1]) {
      continue;
    }

    // Step 5: Two Sum II on the part after i
    let left = i + 1;
    let right = sorted.length - 1;

    while (left < right) {
      const sum = sorted[i] + sorted[left] + sorted[right];
      //> fixed: sorted[i], left, right, leftValue: sorted[left], rightValue: sorted[right], sum

      if (sum < 0) {
        left++;
      } else if (sum > 0) {
        right--;
      } else {
        result.push([sorted[i], sorted[left], sorted[right]]);

        // Step 6: move both. Keeping one would force the other to repeat
        left++;
        right--;

        // Step 7: skip a repeated second number
        while (left < right && sorted[left] === sorted[left - 1]) {
          left++;
        }
      }
    }
  }

  return result;
}

// DRY RUN of threeSum   (your own input: npm run dry 15 ...)
//   input: [-1,0,1,2,-1,-4]
//
//   fixed | left | right | leftValue | rightValue | sum
//   ------|------|-------|-----------|------------|----
//   -4    | 1    | 5     | -1        | 2          | -3
//   -4    | 2    | 5     | -1        | 2          | -3
//   -4    | 3    | 5     | 0         | 2          | -2
//   -4    | 4    | 5     | 1         | 2          | -1
//   -1    | 2    | 5     | -1        | 2          | 0
//   -1    | 3    | 4     | 0         | 1          | 0
//   0     | 4    | 5     | 1         | 2          | 3
//
//   answer: [[-1, -1, 2], [-1, 0, 1]]

// COMPARE
//   way               time     space    right when
//   three loops       O(n^3)   O(n^2)   say it first
//   fix one + Set     O(n^2)   O(n)     you like Two Sum; repeats take more care
//   fix one + 2 ptr   O(n^2)   O(n)     the default answer
//
// FOLLOW-UPS
//   Closest to a target (LC 16)?  Same loops; keep the sum with the smallest distance.
//   Four numbers (LC 18)?         Fix two, then two pointers: O(n^3).
//   JS trap: sort() without a comparator sorts as text: [-1, -4, 0, 10, 2].
//
// REMEMBER
//   Fix one, search with two. Sort so repeats are neighbours.
//   brute force -> third number is already decided -> Two Sum on sorted data -> two pointers

module.exports = { threeSumBrute, threeSumSet, threeSum };
