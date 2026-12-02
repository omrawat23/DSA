// LeetCode 42: Trapping Rain Water
// How much water sits on top of the bars?
//
//   water above i = min(tallest bar on the left, tallest bar on the right) - height[i]
//
// Pattern: opposite ends
//   Move the side with the shorter bar.
//   If height[left] < height[right], the right side already has a bar
//   at least that tall, so leftMax alone decides the water at left.
//
// (Skipped in the Gemini session; written here from the steps it gave.)

// O(n) time, O(1) space.
function trap(height) {
  let left = 0;
  let right = height.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  let water = 0;

  while (left < right) {
    if (height[left] < height[right]) {
      // Work on the left side
      if (height[left] >= leftMax) {
        leftMax = height[left]; // new tallest bar, holds no water itself
      } else {
        water += leftMax - height[left];
      }

      left++;
    } else {
      // Work on the right side
      if (height[right] >= rightMax) {
        rightMax = height[right]; // new tallest bar, holds no water itself
      } else {
        water += rightMax - height[right];
      }

      right--;
    }
  }

  return water;
}

module.exports = { trap };

// Link: https://leetcode.com/problems/trapping-rain-water/description/
