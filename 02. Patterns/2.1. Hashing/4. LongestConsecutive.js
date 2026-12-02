// LeetCode 128: Longest Consecutive Sequence
// Length of the longest run x, x+1, x+2, ... in an unsorted array.
//
// Chain:
//   brute force -> from every number, search for +1, +2, ... with includes, O(n^3)
//   bottleneck  -> "does current + 1 exist?" is a search,
//                  and walking from the middle of a run repeats work
//   property    -> lookup, plus "only start where num - 1 is missing"
//   fix         -> Set lookups, one walk per run, O(n)
//
// My mistakes (from the Gemini session and VS Code):
// - Sorted version: started runs at 0 instead of 1,
//   added separate runs together, and let a duplicate reset the run.
// - Brute force: while (nums.includes(nums[i] + 1)) never ends.
//   nums[i] never changes inside the loop, so the condition stays true.
//   It has to check current + 1, the value the loop moves.
//   Rule: a while condition must depend on something the body changes.
//
// Why the `continue` line:
//   If num - 1 is in the set, num is in the middle of a run that starts earlier.
//   Skip it. The walk from the real start will count it.
//   So every number gets walked at most once.

// Set: O(n) time, O(n) space.
function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;

  for (const num of set) {
    const hasPrevious = set.has(num - 1);

    if (hasPrevious) {
      continue; // num is not the start of a run
    }

    let length = 1;

    while (set.has(num + length)) {
      length++;
    }

    if (length > best) {
      best = length;
    }
  }

  return best;
}

// Sort: O(n log n) time.
// Sort a copy, then compare each number with the one before it.
function longestConsecutiveSort(nums) {
  if (nums.length === 0) {
    return 0;
  }

  const sorted = [...nums];
  sorted.sort((a, b) => a - b);

  let currentRun = 1;
  let best = 1;

  for (let i = 1; i < sorted.length; i++) {
    const previous = sorted[i - 1];
    const current = sorted[i];

    if (current === previous) {
      continue; // duplicate: it neither extends nor breaks the run
    }

    if (current === previous + 1) {
      currentRun++;
    } else {
      currentRun = 1;
    }

    if (currentRun > best) {
      best = currentRun;
    }
  }

  return best;
}

// Brute force, with my infinite-loop bug fixed.
// The condition checks current, and the body moves current.
function longestConsecutiveBrute(nums) {
  let best = 0;

  for (let i = 0; i < nums.length; i++) {
    let current = nums[i];
    let run = 1;

    while (nums.includes(current + 1)) {
      current += 1;
      run += 1;
    }

    if (run > best) {
      best = run;
    }
  }

  return best;
}

module.exports = { longestConsecutive, longestConsecutiveSort, longestConsecutiveBrute };

// Link: https://leetcode.com/problems/longest-consecutive-sequence/description/
