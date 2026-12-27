// LeetCode 110 · Balanced Binary Tree (Easy)
// https://leetcode.com/problems/balanced-binary-tree/
//
// 1. IN PLAIN WORDS
//   Is it true for EVERY node that its two sides differ in depth by at most 1?
//
// 2. EXAMPLES
//   3 (9, 20 (15, 7))        -> true
//   1 (2 (3 (4, 4), 3), 2)   -> false
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Measuring depths again for each node on the way down.
//
// 4. THE PROPERTY
//   Work from the bottom up. A side that is already broken can report -1, and that travels to the top.

// ---------------------------------------------------------------
// WAY 1 · Depth from every node
// time: O(n^2) at worst   space: O(height)
// ---------------------------------------------------------------
function depthOf(node) {
  if (node === null) {
    return 0;
  }

  return 1 + Math.max(depthOf(node.left), depthOf(node.right));
}

function isBalancedBrute(root) {
  if (root === null) {
    return true;
  }

  const gap = Math.abs(depthOf(root.left) - depthOf(root.right));

  return gap <= 1 && isBalancedBrute(root.left) && isBalancedBrute(root.right);
}

// ---------------------------------------------------------------
// WAY 2 · Bottom up with a signal (write this one)
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function isBalanced(root) {
  // Returns the depth, or -1 if something below is out of balance
  function check(node) {
    if (node === null) {
      return 0;
    }

    const left = check(node.left);
    const right = check(node.right);
    //> node: node.value, left, right

    if (left === -1 || right === -1 || Math.abs(left - right) > 1) {
      return -1;
    }

    return 1 + Math.max(left, right);
  }

  return check(root) !== -1;
}

// DRY RUN of isBalanced   (your own input: npm run dry 110 ...)
//   input: [3,9,20,null,null,15,7]
//
//   node | left | right
//   -----|------|------
//   9    | 0    | 0
//   15   | 0    | 0
//   7    | 0    | 0
//   20   | 1    | 1
//   3    | 1    | 2
//
//   answer: true

// COMPARE
//   way                       time              space       right when
//   Depth from every node     O(n^2) at worst   O(height)   say it first
//   Bottom up with a signal   O(n)              O(height)   the default answer
//
// REMEMBER
//   An impossible value such as -1 can carry "broken" upwards.

module.exports = { isBalancedBrute, isBalanced };
