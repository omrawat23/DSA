// LeetCode 128 · Longest Consecutive Sequence (Medium)
// https://leetcode.com/problems/longest-consecutive-sequence/
// Also read: https://allahabadi.dev/blogs/dsa-interview-questions/longest-consecutive-sequence-javascript/
//
// 1. IN PLAIN WORDS
//   Using the values in the list, how long is the longest run like 4, 5, 6, 7?
//   Traps: the values can be scattered anywhere. Repeats count once. Empty -> 0.
//
// 2. EXAMPLES
//   [100, 4, 200, 1, 3, 2]  -> 4   1, 2, 3, 4
//   [1, 2, 0, 1]            -> 3   0, 1, 2 (the second 1 adds nothing)
//   []                      -> 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   From each number, search the list for num + 1, then num + 2, and so on.
//   Two kinds of waste: each search is a full scan, AND the run 1-2-3-4 is
//   walked again from 2, from 3 and from 4.
//
// 4. THE PROPERTIES
//   a) "Is num + 1 in here?" is a lookup -> Set.
//   b) A run has exactly one start: the number whose num - 1 is missing.
//      Count only from starts and each run is walked once.

// ---------------------------------------------------------------
// WAY 1 · Search the list for each next number  O(n^3) time, O(1) space
// ---------------------------------------------------------------
function longestConsecutiveBrute(nums) {
  let best = 0;

  for (const num of nums) {
    let current = num;
    let length = 1;

    // includes() is itself a loop over the whole array
    while (nums.includes(current + 1)) {
      current++;
      length++;
    }

    best = Math.max(best, length);
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Sort, then scan                O(n log n) time, O(n) space
// ---------------------------------------------------------------
// Sorting puts each run side by side.
function longestConsecutiveSort(nums) {
  if (nums.length === 0) {
    return 0;
  }

  const sorted = [...nums];
  sorted.sort((a, b) => a - b);

  let best = 1;
  let length = 1;

  for (let i = 1; i < sorted.length; i++) {
    const gap = sorted[i] - sorted[i - 1];

    if (gap === 0) {
      continue; // a repeat neither grows nor breaks the run
    }

    if (gap === 1) {
      length++;
    } else {
      length = 1; // the run broke, start again
    }

    best = Math.max(best, length);
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 3 · Map of run lengths                   O(n) time, O(n) space
// ---------------------------------------------------------------
// Add numbers one at a time. A new number can glue the run ending at num - 1
// to the run starting at num + 1. Only the two ENDS of a run need a correct
// length, because only the ends can be touched by a new number.
function longestConsecutiveMap(nums) {
  const runLength = new Map(); // value -> length of its run (trusted at the ends)
  let best = 0;

  for (const num of nums) {
    if (runLength.has(num)) {
      continue; // repeat
    }

    // Step 1: how long are the runs touching me?
    const leftLength = runLength.get(num - 1) || 0;
    const rightLength = runLength.get(num + 1) || 0;

    // Step 2: glue them together through me
    const total = leftLength + 1 + rightLength;
    runLength.set(num, total);

    // Step 3: update both far ends
    runLength.set(num - leftLength, total);
    runLength.set(num + rightLength, total);

    best = Math.max(best, total);
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 4 · Set, count from starts (write this one) O(n) time, O(n) space
// ---------------------------------------------------------------
function longestConsecutive(nums) {
  // Step 1: instant lookups, and repeats disappear
  const values = new Set(nums);
  let best = 0;

  // Step 2: loop over the Set, not nums, so repeats don't re-walk a run
  for (const num of values) {
    const isStart = !values.has(num - 1);
    //> num, "num - 1 exists": values.has(num - 1), isStart, bestBefore: best

    // Step 3: not a start? Its run gets counted from its real start
    if (!isStart) {
      continue;
    }

    // Step 4: walk the run
    let current = num;
    let length = 1;

    while (values.has(current + 1)) {
      current++;
      length++;
    }

    best = Math.max(best, length);
  }

  return best;
}

// DRY RUN of longestConsecutive   (your own input: npm run dry 128 ...)
//   input: [100,4,200,1,3,2]
//
//   num | num - 1 exists | isStart | bestBefore
//   ----|----------------|---------|-----------
//   100 | false          | true    | 0
//   4   | true           | false   | 1
//   200 | false          | true    | 1
//   1   | false          | true    | 1
//   3   | true           | false   | 4
//   2   | true           | false   | 4
//
//   answer: 4

// WHY A LOOP IN A LOOP IS STILL O(n)
//   The while loop runs only from starts, and every number belongs to one run.
//   So all the while loops together take at most n steps.
//
// COMPARE
//   way            time         space   right when
//   search list    O(n^3)       O(1)    never; only shows the waste
//   sort           O(n log n)   O(n)    simple, good first improvement
//   run-length Map O(n)         O(n)    numbers arrive one at a time (a stream)
//   Set + starts   O(n)         O(n)    the default answer
//
// FOLLOW-UPS
//   Return the run itself?  Save the best start, then list best values from it.
//   JS trap: array.includes in place of set.has still passes tests but is much slower.
//
// REMEMBER
//   Find the one place each group can be counted from, and skip the rest.
//   brute force -> search + re-walking runs -> lookup + one start per run -> Set
//   Your old bug: the while condition used nums[i] + 1, which never changes. Use current + 1.

module.exports = {
  longestConsecutiveBrute,
  longestConsecutiveSort,
  longestConsecutiveMap,
  longestConsecutive,
};
