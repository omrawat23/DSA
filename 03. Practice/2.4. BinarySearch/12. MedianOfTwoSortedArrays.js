// LeetCode 4 · Median of Two Sorted Arrays (Hard)
// https://leetcode.com/problems/median-of-two-sorted-arrays/
//
// 1. IN PLAIN WORDS
//   Return the median of two sorted lists together. Goal: O(log(n + m)).
//
// 2. EXAMPLES
//   [1, 3], [2]     -> 2
//   [1, 2], [3, 4]  -> 2.5
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Merging everything only to read the middle.
//
// 4. THE PROPERTY
//   The median splits all numbers into a small half and a big half. If the small half takes i numbers
//   from a, it must take half - i from b. The split is right when nothing in the small half is bigger
//   than anything in the big half. Too many from a? Move left. That's a yes/no question -> binary search on i.

// ---------------------------------------------------------------
// WAY 1 · Merge
// time: O((n + m) log(n + m))   space: O(n + m)
// ---------------------------------------------------------------
function medianBrute(a, b) {
  const all = [...a, ...b];
  all.sort((x, y) => x - y);

  const middle = Math.floor(all.length / 2);

  if (all.length % 2 === 1) {
    return all[middle];
  }

  return (all[middle - 1] + all[middle]) / 2;
}

// ---------------------------------------------------------------
// WAY 2 · Walk to the middle
// time: O(n + m)   space: O(1)
// ---------------------------------------------------------------
function medianWalk(a, b) {
  const total = a.length + b.length;
  const middle = Math.floor(total / 2);
  let i = 0;
  let j = 0;
  let previous = 0;
  let current = 0;

  // Take the smaller front, middle + 1 times, without storing the merged list
  for (let step = 0; step <= middle; step++) {
    previous = current;

    if (j === b.length || (i < a.length && a[i] <= b[j])) {
      current = a[i];
      i++;
    } else {
      current = b[j];
      j++;
    }
  }

  if (total % 2 === 1) {
    return current;
  }

  return (previous + current) / 2;
}

// ---------------------------------------------------------------
// WAY 3 · Binary search the split (write this one)
// time: O(log(min(n, m)))   space: O(1)
// ---------------------------------------------------------------
// Outside the list: a value that can never be in the way
function valueAt(nums, index) {
  if (index < 0) {
    return -Infinity;
  }

  if (index >= nums.length) {
    return Infinity;
  }

  return nums[index];
}

function findMedian(first, second) {
  // Search in the shorter list, so "half - i" is always a legal position
  let a = first;
  let b = second;

  if (a.length > b.length) {
    a = second;
    b = first;
  }

  const total = a.length + b.length;
  const half = Math.floor((total + 1) / 2); // size of the small half
  let low = 0;
  let high = a.length;

  while (true) {
    const i = Math.floor((low + high) / 2); // from a
    const j = half - i; // from b

    // The four numbers around the cut
    const aLeft = valueAt(a, i - 1);
    const aRight = valueAt(a, i);
    const bLeft = valueAt(b, j - 1);
    const bRight = valueAt(b, j);
    //> i, j, aLeft, aRight, bLeft, bRight

    if (aLeft > bRight) {
      high = i - 1; // took too many from a
    } else if (bLeft > aRight) {
      low = i + 1; // took too few from a
    } else {
      const smallMax = Math.max(aLeft, bLeft);

      if (total % 2 === 1) {
        return smallMax;
      }

      const bigMin = Math.min(aRight, bRight);

      return (smallMax + bigMin) / 2;
    }
  }
}

// DRY RUN of findMedian   (your own input: npm run dry 4 ...)
//   input: [1,3,8,9], [2,4,5,6,7]
//
//   i | j | aLeft | aRight | bLeft | bRight
//   --|---|-------|--------|-------|-------
//   2 | 3 | 3     | 8      | 5     | 6
//
//   answer: 5

// COMPARE
//   way                       time                    space      right when
//   Merge                     O((n + m) log(n + m))   O(n + m)   say it first
//   Walk to the middle        O(n + m)                O(1)       a good, simple answer
//   Binary search the split   O(log(min(n, m)))       O(1)       the required answer
//
// REMEMBER
//   Search the size of the cut, not a value. Check the four numbers next to it.

module.exports = { medianBrute, medianWalk, findMedian };
