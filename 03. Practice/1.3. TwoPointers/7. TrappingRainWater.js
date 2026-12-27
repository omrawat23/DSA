// LeetCode 42 · Trapping Rain Water (Hard)
// https://leetcode.com/problems/trapping-rain-water/
//
// 1. IN PLAIN WORDS
//   Each number is a bar one unit wide. After rain, how much water stays on top?
//   Traps: total water, not the biggest pool. Water runs off both outer edges.
//
// 2. EXAMPLES
//   [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]  -> 6
//   [4, 2, 0, 3, 2, 5]                    -> 9
//   [1, 2, 3]                             -> 0   a staircase holds nothing
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Think about ONE column. Water above it rises to the lower of the tallest bar
//   on its left and the tallest bar on its right:
//     water above i = min(tallestLeft, tallestRight) - height[i]
//   Finding those two bars by scanning, for every column, repeats nearly the same scan.
//
// 4. THE PROPERTIES
//   a) "Tallest so far" can be carried along -> precompute both sides (way 2).
//   b) You only need the SMALLER of the two. If the left bar is lower than the
//      right bar, the left side decides the level, whatever lies between (way 4).

// ---------------------------------------------------------------
// WAY 1 · Scan both sides per column          O(n^2) time, O(1) space
// ---------------------------------------------------------------
function trapBrute(height) {
  let water = 0;

  for (let i = 0; i < height.length; i++) {
    let tallestLeft = 0;
    let tallestRight = 0;

    // Both scans include i itself, so the result is never negative
    for (let j = 0; j <= i; j++) {
      tallestLeft = Math.max(tallestLeft, height[j]);
    }

    for (let j = i; j < height.length; j++) {
      tallestRight = Math.max(tallestRight, height[j]);
    }

    const level = Math.min(tallestLeft, tallestRight);
    water += level - height[i];
  }

  return water;
}

// ---------------------------------------------------------------
// WAY 2 · Precompute the tallest bars           O(n) time, O(n) space
// ---------------------------------------------------------------
// Prefix sums with max in place of +. Learn this one first.
function trapArrays(height) {
  const n = height.length;

  if (n === 0) {
    return 0;
  }

  const tallestLeft = new Array(n).fill(0);
  const tallestRight = new Array(n).fill(0);

  // Step 1: tallest from the left edge up to i
  tallestLeft[0] = height[0];

  for (let i = 1; i < n; i++) {
    tallestLeft[i] = Math.max(tallestLeft[i - 1], height[i]);
  }

  // Step 2: tallest from i to the right edge
  tallestRight[n - 1] = height[n - 1];

  for (let i = n - 2; i >= 0; i--) {
    tallestRight[i] = Math.max(tallestRight[i + 1], height[i]);
  }

  // Step 3: apply the formula to each column
  let water = 0;

  for (let i = 0; i < n; i++) {
    const level = Math.min(tallestLeft[i], tallestRight[i]);
    const above = level - height[i];
    //> i, height: height[i], tallestLeft: tallestLeft[i], tallestRight: tallestRight[i], above
    water += above;
  }

  return water;
}

// DRY RUN of trapArrays   (your own input: npm run dry 42 ...)
//   input: [4,2,0,3,2,5]
//
//   i | height | tallestLeft | tallestRight | above
//   --|--------|-------------|--------------|------
//   0 | 4      | 4           | 5            | 0
//   1 | 2      | 4           | 5            | 2
//   2 | 0      | 4           | 5            | 4
//   3 | 3      | 4           | 5            | 1
//   4 | 2      | 4           | 5            | 2
//   5 | 5      | 5           | 5            | 0
//
//   answer: 9

// ---------------------------------------------------------------
// WAY 3 · Stack of falling bars                 O(n) time, O(n) space
// ---------------------------------------------------------------
// Fill water in horizontal layers instead of columns. Keep bars waiting for a
// taller bar on their right. When one comes, the waiting bar is a pool's floor.
function trapStack(height) {
  const stack = []; // indexes; their heights never rise from bottom to top
  let water = 0;

  for (let right = 0; right < height.length; right++) {
    // A bar taller than the one on top closes a pool
    while (stack.length > 0 && height[right] > height[stack[stack.length - 1]]) {
      const floor = stack.pop();

      if (stack.length === 0) {
        break; // no left wall, so the water runs off
      }

      const left = stack[stack.length - 1];
      const width = right - left - 1;
      const rim = Math.min(height[left], height[right]);
      const depth = rim - height[floor];

      water += width * depth;
    }

    stack.push(right);
  }

  return water;
}

// ---------------------------------------------------------------
// WAY 4 · Two pointers (write this one)         O(n) time, O(1) space
// ---------------------------------------------------------------
function trap(height) {
  // Step 1: work inward from both edges, each side knowing its tallest so far
  let left = 0;
  let right = height.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  let water = 0;

  while (left < right) {
    // Step 2: handle the lower side. The other side already has a bar at least
    // as tall, so this side's own maximum decides the level
    if (height[left] < height[right]) {
      leftMax = Math.max(leftMax, height[left]);
      const above = leftMax - height[left];
      //> side: "left", index: left, height: height[left], sideMax: leftMax, above

      water += above;
      left++;
    } else {
      rightMax = Math.max(rightMax, height[right]);
      const above = rightMax - height[right];
      //> side: "right", index: right, height: height[right], sideMax: rightMax, above

      water += above;
      right--;
    }
  }

  // Step 3: the pointers meet on the tallest bar, which holds no water
  return water;
}

// DRY RUN of trap   (your own input: npm run dry 42 ...)
//   input: [4,2,0,3,2,5]
//
//   side | index | height | sideMax | above
//   -----|-------|--------|---------|------
//   left | 0     | 4      | 4       | 0
//   left | 1     | 2      | 4       | 2
//   left | 2     | 0      | 4       | 4
//   left | 3     | 3      | 4       | 1
//   left | 4     | 2      | 4       | 2
//
//   answer: 9

// COMPARE
//   way            time     space   right when
//   scan both      O(n^2)   O(1)    say it first; it contains the formula
//   two arrays     O(n)     O(n)    easiest to explain correctly
//   stack          O(n)     O(n)    practice for "next greater" problems (LC 84)
//   two pointers   O(n)     O(1)    the best final answer
//
// FOLLOW-UPS
//   A grid instead of a row (LC 407)?  Heap from the border inward; same "lowest wall" idea.
//   Differs from LC 11 how?            There you pick two walls. Here every bar counts.
//
// REMEMBER
//   Solve one column: min(tallest left, tallest right) - own height.
//   brute force -> re-scanning for the tallest -> carry the max, lower side decides -> two pointers

module.exports = { trapBrute, trapArrays, trapStack, trap };
