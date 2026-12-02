// LeetCode 11: Container With Most Water
// Pick two lines that hold the most water.
//
//   area = min(height[left], height[right]) * (right - left)
//
// Pattern: opposite ends
//   Start with the widest pair. Always move the SHORTER line inward.
//
// Why move the shorter one:
//   Every move makes the width smaller.
//   If you move the taller line, the short line is still the cap,
//   so the area can only go down.
//   Only replacing the short line can ever give a bigger area.

// O(n) time, O(1) space.
function maxArea(height) {
  let left = 0;
  let right = height.length - 1;
  let best = 0;

  while (left < right) {
    const width = right - left;
    const waterHeight = Math.min(height[left], height[right]);
    const area = width * waterHeight;

    if (area > best) {
      best = area;
    }

    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }

  return best;
}

module.exports = { maxArea };

// Link: https://leetcode.com/problems/container-with-most-water/description/
