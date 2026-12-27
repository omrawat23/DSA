// Disk Stacking (Hard)
// On your AlgoExpert list: number 53
//
// 1. IN PLAIN WORDS
//   Boxes are [width, depth, height]. A box may stand on another only if it is strictly smaller
//   in ALL three. No turning. What's the tallest tower?
//
// 2. EXAMPLES
//   [[2, 1, 2], [3, 2, 3], [2, 2, 8], [2, 3, 4], [1, 3, 1], [4, 4, 5]]  -> 10
//   The best tower is 2 + 3 + 5.
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every group of boxes: 2^n.
//
// 4. THE PROPERTY
//   Sorted by height, a box can only stand on boxes that come LATER in the list. That order
//   turns it into Max Sum Increasing Subsequence, with "smaller in all three" as the rule.

// ---------------------------------------------------------------
// Helpers (used by several ways)
// ---------------------------------------------------------------
function fitsOn(top, bottom) {
  return top[0] < bottom[0] && top[1] < bottom[1] && top[2] < bottom[2];
}

// ---------------------------------------------------------------
// WAY 1 · Try every box next
// time: O(n!) at worst   space: O(n)
// ---------------------------------------------------------------
function diskStackingBrute(boxes) {
  // The tallest tower that can stand on this box, including the box itself
  function tallestFrom(bottom) {
    let best = 0;

    for (const box of boxes) {
      if (fitsOn(box, bottom)) {
        best = Math.max(best, tallestFrom(box));
      }
    }

    return bottom[2] + best;
  }

  let best = 0;

  for (const box of boxes) {
    best = Math.max(best, tallestFrom(box));
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Sort, then best tower ending here (write this one)
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function diskStacking(boxes) {
  // Step 1: small boxes first, so everything that fits on box i comes before i
  const sorted = [...boxes];
  sorted.sort((a, b) => a[2] - b[2]);

  const tallest = []; // tallest[i] = best tower with box i at the bottom
  let best = 0;

  for (let i = 0; i < sorted.length; i++) {
    const height = sorted[i][2];
    let tower = height;

    // Step 2: put the best compatible tower on top of box i
    for (let j = 0; j < i; j++) {
      if (fitsOn(sorted[j], sorted[i])) {
        tower = Math.max(tower, tallest[j] + height);
      }
    }

    tallest.push(tower);
    best = Math.max(best, tower);
    //> bottomBox: sorted[i], tower, best
  }

  return best;
}

// DRY RUN of diskStacking   (your own input: npm run dry disk-stacking ...)
//   input: [[2,1,2],[3,2,3],[2,2,8],[2,3,4],[1,3,1],[4,4,5]]
//
//   bottomBox | tower | best
//   ----------|-------|-----
//   [1, 3, 1] | 1     | 1
//   [2, 1, 2] | 2     | 2
//   [3, 2, 3] | 5     | 5
//   [2, 3, 4] | 4     | 5
//   [4, 4, 5] | 10    | 10
//   [2, 2, 8] | 8     | 10
//
//   answer: 10

// COMPARE
//   way                                 time             space   right when
//   Try every box next                  O(n!) at worst   O(n)    say it first
//   Sort, then best tower ending here   O(n^2)           O(n)    the default answer
//
// REMEMBER
//   If "fits" has a direction, sort first. Then it's a subsequence problem.

module.exports = { diskStackingBrute, diskStacking };
