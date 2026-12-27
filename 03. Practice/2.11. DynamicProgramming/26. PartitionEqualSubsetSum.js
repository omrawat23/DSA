// LeetCode 416 · Partition Equal Subset Sum (Medium)
// https://leetcode.com/problems/partition-equal-subset-sum/
//
// 1. IN PLAIN WORDS
//   Can the numbers be split into two groups with the same sum?
//
// 2. EXAMPLES
//   [1, 5, 11, 5]  -> true   11 and 1 + 5 + 5
//   [1, 2, 3, 5]   -> false
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every group: 2^n.
//
// 4. THE PROPERTY
//   One group must reach exactly half of the total. Which sums are reachable? A new number adds itself
//   to every sum reached so far. That's the knapsack with true/false.

// ---------------------------------------------------------------
// WAY 1 · Left group or right group
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function partitionSumBrute(nums, index = 0, difference = 0) {
  if (index === nums.length) {
    return difference === 0;
  }

  return (
    partitionSumBrute(nums, index + 1, difference + nums[index]) ||
    partitionSumBrute(nums, index + 1, difference - nums[index])
  );
}

// ---------------------------------------------------------------
// WAY 2 · Reachable sums (write this one)
// time: O(n * total)   space: O(total)
// ---------------------------------------------------------------
function canPartition(nums) {
  let total = 0;

  for (const num of nums) {
    total += num;
  }

  if (total % 2 === 1) {
    return false; // whole numbers can't make half of an odd total
  }

  const half = total / 2;
  let sums = new Set([0]);

  for (const num of nums) {
    // Write into a new Set, or the same number could be used twice
    const nextSums = new Set(sums);

    for (const sum of sums) {
      if (sum + num <= half) {
        nextSums.add(sum + num);
      }
    }

    sums = nextSums;
    //> num, reachable: sums, half
  }

  return sums.has(half);
}

// DRY RUN of canPartition   (your own input: npm run dry 416 ...)
//   input: [1,5,4,2]
//
//   num | reachable             | half
//   ----|-----------------------|-----
//   1   | {0, 1}                | 6
//   5   | {0, 1, 5, 6}          | 6
//   4   | {0, 1, 5, 6, 4}       | 6
//   2   | {0, 1, 5, 6, 4, 2, 3} | 6
//
//   answer: true

// COMPARE
//   way                         time           space      right when
//   Left group or right group   O(2^n)         O(n)       say it first
//   Reachable sums              O(n * total)   O(total)   the default answer
//
// REMEMBER
//   "Two equal groups" -> "can I reach half?" -> knapsack.

module.exports = { partitionSumBrute, canPartition };
