// Smallest Difference (Medium)
// On your AlgoExpert list: number 16
//
// 1. IN PLAIN WORDS
//   Two lists of numbers. Pick one from each so they are as close as possible. Return the difference.
//
// 2. EXAMPLES
//   [-1, 5, 10, 20, 28, 3], [26, 134, 135, 15, 17]  -> 2   28 and 26
//   [1, 4], [4]                                     -> 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Compare every number in one list with every number in the other.
//
// 4. THE PROPERTY
//   Sort both. If a < b, moving b up only makes the gap bigger, so a is finished: move a.
//   Each comparison finishes one number -> two pointers.

// ---------------------------------------------------------------
// WAY 1 · Every pair
// time: O(n * m)   space: O(1)
// ---------------------------------------------------------------
function smallestDifferenceBrute(first, second) {
  let best = Infinity;

  for (const a of first) {
    for (const b of second) {
      const gap = Math.abs(a - b);
      best = Math.min(best, gap);
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Sort both, two pointers (write this one)
// time: O(n log n + m log m)   space: O(n + m)
// ---------------------------------------------------------------
function smallestDifference(first, second) {
  // Step 1: sort copies
  const a = [...first];
  const b = [...second];
  a.sort((x, y) => x - y);
  b.sort((x, y) => x - y);

  let i = 0;
  let j = 0;
  let best = Infinity;

  while (i < a.length && j < b.length) {
    // Step 2: measure this pair
    const gap = Math.abs(a[i] - b[j]);
    best = Math.min(best, gap);
    //> aValue: a[i], bValue: b[j], gap, best

    if (gap === 0) {
      return 0; // can't be beaten
    }

    // Step 3: the smaller number is finished. Later partners are only further away
    if (a[i] < b[j]) {
      i++;
    } else {
      j++;
    }
  }

  return best;
}

// DRY RUN of smallestDifference   (your own input: npm run dry smallest-difference ...)
//   input: [-1,5,10,20,28,3], [26,134,135,15,17]
//
//   aValue | bValue | gap | best
//   -------|--------|-----|-----
//   -1     | 15     | 16  | 16
//   3      | 15     | 12  | 12
//   5      | 15     | 10  | 10
//   10     | 15     | 5   | 5
//   20     | 15     | 5   | 5
//   20     | 17     | 3   | 3
//   20     | 26     | 6   | 3
//   28     | 26     | 2   | 2
//   28     | 134    | 106 | 2
//
//   answer: 2

// COMPARE
//   way                       time                   space      right when
//   Every pair                O(n * m)               O(1)       small lists
//   Sort both, two pointers   O(n log n + m log m)   O(n + m)   the default answer
//
// REMEMBER
//   Two sorted lists: move the smaller one, because it has met its best partner.

module.exports = { smallestDifferenceBrute, smallestDifference };
