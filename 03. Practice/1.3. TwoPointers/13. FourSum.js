// LeetCode 18 · 4Sum (Four Number Sum) (Medium)
// https://leetcode.com/problems/4sum/
// On your AlgoExpert list: number 41
//
// 1. IN PLAIN WORDS
//   Find every set of four numbers that adds up to target, without repeated sets.
//
// 2. EXAMPLES
//   [1, 0, -1, 0, -2, 2], 0  -> [-2,-1,1,2] [-2,0,0,2] [-1,0,0,1]
//   [2, 2, 2, 2, 2], 8       -> [2,2,2,2]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Four nested loops, O(n^4).
//
// 4. THE PROPERTY
//   3Sum fixed one number and searched for two. Here, fix two and search for two.
//   Or see it as pair + pair: "have I seen a pair that adds up to target - this pair?"

// ---------------------------------------------------------------
// WAY 1 · Four loops
// time: O(n^4)   space: O(n)
// ---------------------------------------------------------------
function fourSumBrute(nums, target) {
  const sorted = [...nums];
  sorted.sort((a, b) => a - b);

  const n = sorted.length;
  const seen = new Set();
  const result = [];

  for (let a = 0; a < n; a++) {
    for (let b = a + 1; b < n; b++) {
      for (let c = b + 1; c < n; c++) {
        for (let d = c + 1; d < n; d++) {
          const group = [sorted[a], sorted[b], sorted[c], sorted[d]];
          const sum = group[0] + group[1] + group[2] + group[3];
          const key = group.join(",");

          if (sum === target && !seen.has(key)) {
            seen.add(key);
            result.push(group);
          }
        }
      }
    }
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Fix two, two pointers (write this one)
// time: O(n^3)   space: O(n)
// ---------------------------------------------------------------
function fourSum(nums, target) {
  const sorted = [...nums];
  sorted.sort((a, b) => a - b);

  const n = sorted.length;
  const result = [];

  for (let a = 0; a < n - 3; a++) {
    if (a > 0 && sorted[a] === sorted[a - 1]) {
      continue; // same first number, same groups
    }

    for (let b = a + 1; b < n - 2; b++) {
      if (b > a + 1 && sorted[b] === sorted[b - 1]) {
        continue; // same second number
      }

      let left = b + 1;
      let right = n - 1;

      while (left < right) {
        const sum = sorted[a] + sorted[b] + sorted[left] + sorted[right];
        //> fixed: [sorted[a], sorted[b]], leftValue: sorted[left], rightValue: sorted[right], sum

        if (sum < target) {
          left++;
        } else if (sum > target) {
          right--;
        } else {
          result.push([sorted[a], sorted[b], sorted[left], sorted[right]]);
          left++;
          right--;

          while (left < right && sorted[left] === sorted[left - 1]) {
            left++; // same third number
          }
        }
      }
    }
  }

  return result;
}

// DRY RUN of fourSum   (your own input: npm run dry 18 ...)
//   input: [1,0,-1,0,-2,2], 0
//
//   fixed    | leftValue | rightValue | sum
//   ---------|-----------|------------|----
//   [-2, -1] | 0         | 2          | -1
//   [-2, -1] | 0         | 2          | -1
//   [-2, -1] | 1         | 2          | 0
//   [-2, 0]  | 0         | 2          | 0
//   [-1, 0]  | 0         | 2          | 1
//   [-1, 0]  | 0         | 1          | 0
//   [0, 0]   | 1         | 2          | 3
//
//   answer: [[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]

// ---------------------------------------------------------------
// WAY 3 · Pair + pair in a Map
// time: O(n^2) average   space: O(n^2)
// ---------------------------------------------------------------
// Store every pair to the LEFT of i, then look for partners using pairs that
// start at i. That order builds each group of positions once. The Set removes
// groups with equal values. (Many equal sums can make it slower than O(n^2).)
function fourSumPairs(nums, target) {
  const pairsBySum = new Map();
  const seen = new Set();
  const result = [];

  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      const need = target - nums[i] - nums[j];
      const pairs = pairsBySum.get(need) || [];

      for (const pair of pairs) {
        const group = [pair[0], pair[1], nums[i], nums[j]];
        group.sort((a, b) => a - b);
        const key = group.join(",");

        if (!seen.has(key)) {
          seen.add(key);
          result.push(group);
        }
      }
    }

    // Now i may serve as the second number of a pair
    for (let h = 0; h < i; h++) {
      const sum = nums[h] + nums[i];

      if (!pairsBySum.has(sum)) {
        pairsBySum.set(sum, []);
      }

      pairsBySum.get(sum).push([nums[h], nums[i]]);
    }
  }

  return result;
}

// COMPARE
//   way                     time             space    right when
//   Four loops              O(n^4)           O(n)     say it first
//   Fix two, two pointers   O(n^3)           O(n)     the default answer
//   Pair + pair in a Map    O(n^2) average   O(n^2)   the numbers are all different (AlgoExpert)
//
// REMEMBER
//   k numbers: fix k - 2 of them, then two pointers.

module.exports = { fourSumBrute, fourSum, fourSumPairs };
