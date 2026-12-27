// LeetCode 84 · Largest Rectangle in Histogram (Hard)
// https://leetcode.com/problems/largest-rectangle-in-histogram/
//
// 1. IN PLAIN WORDS
//   Bars of width 1 stand side by side. Find the largest rectangle that fits inside them.
//
// 2. EXAMPLES
//   [2, 1, 5, 6, 2, 3]  -> 10   bars 5 and 6, height 5
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For every bar, walk left and right as long as the bars are high enough.
//
// 4. THE PROPERTY
//   The best rectangle has the full height of some bar. It ends at the first LOWER bar on each side.
//   "Next lower one" is the monotonic stack from Daily Temperatures, turned upside down.

// ---------------------------------------------------------------
// WAY 1 · Spread out from every bar
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function rectangleBrute(heights) {
  let best = 0;

  for (let i = 0; i < heights.length; i++) {
    let left = i;
    let right = i;

    while (left > 0 && heights[left - 1] >= heights[i]) {
      left--;
    }

    while (right < heights.length - 1 && heights[right + 1] >= heights[i]) {
      right++;
    }

    const area = heights[i] * (right - left + 1);
    best = Math.max(best, area);
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Monotonic stack (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function largestRectangle(heights) {
  const stack = []; // indexes of bars that can still grow, from low to high
  let best = 0;

  // One extra step with height 0 finishes every bar that is left
  for (let i = 0; i <= heights.length; i++) {
    let height = 0;

    if (i < heights.length) {
      height = heights[i];
    }

    // Bar i is lower, so taller bars on the stack end right here
    while (stack.length > 0 && heights[stack[stack.length - 1]] > height) {
      const bar = stack.pop();

      // The one below it on the stack is the first lower bar on its left
      let lowerLeft = -1;

      if (stack.length > 0) {
        lowerLeft = stack[stack.length - 1];
      }

      const width = i - lowerLeft - 1;
      const area = heights[bar] * width;
      best = Math.max(best, area);
      //> endsAt: i, height: heights[bar], width, area, best
    }

    stack.push(i);
  }

  return best;
}

// DRY RUN of largestRectangle   (your own input: npm run dry 84 ...)
//   input: [2,1,5,6,2,3]
//
//   endsAt | height | width | area | best
//   -------|--------|-------|------|-----
//   1      | 2      | 1     | 2    | 2
//   4      | 6      | 1     | 6    | 6
//   4      | 5      | 2     | 10   | 10
//   6      | 3      | 1     | 3    | 10
//   6      | 2      | 4     | 8    | 10
//   6      | 1      | 6     | 6    | 10
//
//   answer: 10

// COMPARE
//   way                         time     space   right when
//   Spread out from every bar   O(n^2)   O(1)    say it first
//   Monotonic stack             O(n)     O(n)    the default answer
//
// REMEMBER
//   Next lower on both sides decides the width. A 0 at the end empties the stack.

module.exports = { rectangleBrute, largestRectangle };
