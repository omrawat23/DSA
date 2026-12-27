// LeetCode 252 · Meeting Rooms (Easy)
// https://leetcode.com/problems/meeting-rooms/
//
// 1. IN PLAIN WORDS
//   Can one person attend all meetings? Back to back is fine.
//
// 2. EXAMPLES
//   [[0, 30], [5, 10]]  -> false
//   [[7, 10], [2, 4]]   -> true
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Comparing every pair of meetings.
//
// 4. THE PROPERTY
//   After sorting by start, a clash always shows up between two neighbours.

// ---------------------------------------------------------------
// WAY 1 · Every pair
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function canAttendBrute(meetings) {
  for (let i = 0; i < meetings.length; i++) {
    for (let j = i + 1; j < meetings.length; j++) {
      const overlap = meetings[i][0] < meetings[j][1] && meetings[j][0] < meetings[i][1];

      if (overlap) {
        return false;
      }
    }
  }

  return true;
}

// ---------------------------------------------------------------
// WAY 2 · Sort, compare neighbours (write this one)
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function canAttend(meetings) {
  const sorted = [...meetings];
  sorted.sort((a, b) => a[0] - b[0]);

  for (let i = 1; i < sorted.length; i++) {
    //> previousEnd: sorted[i - 1][1], start: sorted[i][0]

    if (sorted[i][0] < sorted[i - 1][1]) {
      return false;
    }
  }

  return true;
}

// DRY RUN of canAttend   (your own input: npm run dry 252 ...)
//   input: [[0,30],[5,10]]
//
//   previousEnd | start
//   ------------|------
//   30          | 5
//
//   answer: false

// COMPARE
//   way                        time         space   right when
//   Every pair                 O(n^2)       O(1)    say it first
//   Sort, compare neighbours   O(n log n)   O(n)    the default answer
//
// REMEMBER
//   Two intervals overlap when each starts before the other ends.

module.exports = { canAttendBrute, canAttend };
