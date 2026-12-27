// LeetCode 435 · Non-overlapping Intervals (Medium)
// https://leetcode.com/problems/non-overlapping-intervals/
//
// 1. IN PLAIN WORDS
//   What's the smallest number of intervals to remove so that none overlap? Touching is fine.
//
// 2. EXAMPLES
//   [[1, 2], [2, 3], [3, 4], [1, 3]]  -> 1   remove [1, 3]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every group to keep: 2^n.
//
// 4. THE PROPERTY
//   Remove as few as possible = keep as many as possible. Always keep the one that ENDS first: it
//   leaves the most room for the others.

// ---------------------------------------------------------------
// WAY 1 · Keep or remove
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function overlapBrute(intervals) {
  const sorted = [...intervals];
  sorted.sort((a, b) => a[0] - b[0]);

  function mostKept(index, lastEnd) {
    if (index === sorted.length) {
      return 0;
    }

    let best = mostKept(index + 1, lastEnd); // remove it

    if (sorted[index][0] >= lastEnd) {
      best = Math.max(best, 1 + mostKept(index + 1, sorted[index][1])); // keep it
    }

    return best;
  }

  return sorted.length - mostKept(0, -Infinity);
}

// ---------------------------------------------------------------
// WAY 2 · Earliest end first (write this one)
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function eraseOverlap(intervals) {
  const sorted = [...intervals];
  sorted.sort((a, b) => a[1] - b[1]); // by END

  let lastEnd = -Infinity;
  let removed = 0;

  for (const [start, end] of sorted) {
    const fits = start >= lastEnd;

    if (fits) {
      lastEnd = end;
    } else {
      removed++;
    }
    //> interval: [start, end], fits, lastEnd, removed
  }

  return removed;
}

// DRY RUN of eraseOverlap   (your own input: npm run dry 435 ...)
//   input: [[1,2],[2,3],[3,4],[1,3]]
//
//   interval | fits  | lastEnd | removed
//   ---------|-------|---------|--------
//   [1, 2]   | true  | 2       | 0
//   [2, 3]   | true  | 3       | 0
//   [1, 3]   | false | 3       | 1
//   [3, 4]   | true  | 4       | 1
//
//   answer: 1

// COMPARE
//   way                  time         space   right when
//   Keep or remove       O(2^n)       O(n)    say it first
//   Earliest end first   O(n log n)   O(n)    the default answer
//
// REMEMBER
//   Merging -> sort by start. Choosing as many as possible -> sort by end.

module.exports = { overlapBrute, eraseOverlap };
