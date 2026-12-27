// LeetCode 1365 · How Many Numbers Are Smaller Than the Current Number (Easy)
// https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/
//
// 1. IN PLAIN WORDS
//   For each number, count how many numbers in the list are smaller than it.
//   Values are between 0 and 100. Equal numbers don't count.
//
// 2. EXAMPLES
//   [8, 1, 2, 2, 3]  -> [4, 0, 1, 1, 3]
//   [7, 7]           -> [0, 0]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Compare every number with every other. Equal numbers even redo identical work.
//
// 4. THE PROPERTY
//   In sorted order, the first position of a number IS how many are smaller.
//   Then "what's my first position?" is a lookup -> Map.
//
// FROM YOUR NOTION
//   you had both the double loop and the sorted-rank version.

// ---------------------------------------------------------------
// WAY 1 · Compare with everyone
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function smallerNumbersBrute(nums) {
  const result = [];

  for (const current of nums) {
    let count = 0;

    for (const other of nums) {
      if (other < current) {
        count++;
      }
    }

    result.push(count);
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Sort, remember first positions (write this one)
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function smallerNumbersThanCurrent(nums) {
  // Step 1: sort a copy, because we still need the original order
  const sorted = [...nums];
  sorted.sort((a, b) => a - b);

  // Step 2: value -> its FIRST position
  const rank = new Map();

  for (let i = 0; i < sorted.length; i++) {
    if (!rank.has(sorted[i])) {
      rank.set(sorted[i], i);
    }
    //> i, value: sorted[i], rank
  }

  // Step 3: look each number up
  const result = [];

  for (const num of nums) {
    result.push(rank.get(num));
  }

  return result;
}

// DRY RUN of smallerNumbersThanCurrent   (your own input: npm run dry 1365 ...)
//   input: [8,1,2,2,3]
//
//   i | value | rank
//   --|-------|---------------------
//   0 | 1     | {1→0}
//   1 | 2     | {1→0, 2→1}
//   2 | 2     | {1→0, 2→1}
//   3 | 3     | {1→0, 2→1, 3→3}
//   4 | 8     | {1→0, 2→1, 3→3, 8→4}
//
//   answer: [4, 0, 1, 1, 3]

// ---------------------------------------------------------------
// WAY 3 · Count, then running total
// time: O(n + 101)   space: O(101)
// ---------------------------------------------------------------
// The number of values below v is a prefix sum over the counts.
function smallerNumbersCount(nums) {
  const count = new Array(101).fill(0);

  for (const num of nums) {
    count[num]++;
  }

  const smaller = new Array(101).fill(0);

  for (let v = 1; v <= 100; v++) {
    smaller[v] = smaller[v - 1] + count[v - 1];
  }

  const result = [];

  for (const num of nums) {
    result.push(smaller[num]);
  }

  return result;
}

// COMPARE
//   way                              time         space    right when
//   Compare with everyone            O(n^2)       O(1)     small lists
//   Sort, remember first positions   O(n log n)   O(n)     any values
//   Count, then running total        O(n + 101)   O(101)   values have a small known range
//
// REMEMBER
//   First position in sorted order = how many are smaller.

module.exports = { smallerNumbersBrute, smallerNumbersThanCurrent, smallerNumbersCount };
