// LeetCode 57 · Insert Interval (Medium)
// https://leetcode.com/problems/insert-interval/
//
// 1. IN PLAIN WORDS
//   The intervals are sorted and don't overlap. Add a new one and join what overlaps.
//
// 2. EXAMPLES
//   [[1, 3], [6, 9]], [2, 5]  -> [[1, 5], [6, 9]]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Adding it at the end, sorting and merging everything ignores that the list is sorted.
//
// 4. THE PROPERTY
//   Every interval is in one of three zones: completely before the new one, touching it, completely after.

// ---------------------------------------------------------------
// WAY 1 · Add, sort, merge
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function insertBrute(intervals, added) {
  const all = [...intervals, added];
  all.sort((a, b) => a[0] - b[0]);
  const result = [];

  for (const [start, end] of all) {
    const last = result[result.length - 1];

    if (last !== undefined && start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      result.push([start, end]);
    }
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Three zones (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function insertInterval(intervals, added) {
  const result = [];
  let [start, end] = added;
  let i = 0;

  // Zone 1: ends before the new one starts
  while (i < intervals.length && intervals[i][1] < start) {
    result.push(intervals[i]);
    i++;
  }

  // Zone 2: touches it, so the new one swallows it
  while (i < intervals.length && intervals[i][0] <= end) {
    start = Math.min(start, intervals[i][0]);
    end = Math.max(end, intervals[i][1]);
    //> swallows: intervals[i], grownTo: [start, end]
    i++;
  }

  result.push([start, end]);

  // Zone 3: the rest
  while (i < intervals.length) {
    result.push(intervals[i]);
    i++;
  }

  return result;
}

// DRY RUN of insertInterval   (your own input: npm run dry 57 ...)
//   input: [[1,3],[6,9]], [2,5]
//
//   swallows | grownTo
//   ---------|--------
//   [1, 3]   | [1, 5]
//
//   answer: [[1, 5], [6, 9]]

// COMPARE
//   way                time         space   right when
//   Add, sort, merge   O(n log n)   O(n)    you have Merge Intervals already
//   Three zones        O(n)         O(n)    the default answer
//
// REMEMBER
//   Before, touching, after.

module.exports = { insertBrute, insertInterval };
