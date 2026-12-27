// LeetCode 56 · Merge Intervals (Medium)
// https://leetcode.com/problems/merge-intervals/
//
// 1. IN PLAIN WORDS
//   Join all intervals [start, end] that overlap or touch.
//
// 2. EXAMPLES
//   [[1, 3], [2, 6], [8, 10]]  -> [[1, 6], [8, 10]]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Joining any two that overlap, again and again until nothing changes.
//
// 4. THE PROPERTY
//   Sorted by start, an interval can only overlap the LAST one in the result. One comparison decides.

// ---------------------------------------------------------------
// WAY 1 · Join until stable
// time: O(n^3)   space: O(n)
// ---------------------------------------------------------------
function mergeBrute(intervals) {
  const result = intervals.map((interval) => [...interval]);
  let changed = true;

  while (changed) {
    changed = false;

    for (let i = 0; i < result.length && !changed; i++) {
      for (let j = i + 1; j < result.length && !changed; j++) {
        const overlap = result[i][0] <= result[j][1] && result[j][0] <= result[i][1];

        if (overlap) {
          result[i][0] = Math.min(result[i][0], result[j][0]);
          result[i][1] = Math.max(result[i][1], result[j][1]);
          result.splice(j, 1);
          changed = true;
        }
      }
    }
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Sort, compare with the last (write this one)
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function mergeIntervals(intervals) {
  const sorted = [...intervals];
  sorted.sort((a, b) => a[0] - b[0]);

  const result = [];

  for (const [start, end] of sorted) {
    const last = result[result.length - 1];

    if (last !== undefined && start <= last[1]) {
      last[1] = Math.max(last[1], end); // max: the new one may lie inside the old one
    } else {
      result.push([start, end]);
    }
    //> interval: [start, end], result
  }

  return result;
}

// DRY RUN of mergeIntervals   (your own input: npm run dry 56 ...)
//   input: [[1,3],[2,6],[8,10]]
//
//   interval | result
//   ---------|------------------
//   [1, 3]   | [[1, 3]]
//   [2, 6]   | [[1, 6]]
//   [8, 10]  | [[1, 6], [8, 10]]
//
//   answer: [[1, 6], [8, 10]]

// COMPARE
//   way                           time         space   right when
//   Join until stable             O(n^3)       O(n)    say it first
//   Sort, compare with the last   O(n log n)   O(n)    the default answer
//
// REMEMBER
//   Sort by start. Overlap: start <= last end. Then keep the larger end.

module.exports = { mergeBrute, mergeIntervals };
