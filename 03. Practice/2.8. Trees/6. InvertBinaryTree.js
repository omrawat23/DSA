// LeetCode 226 · Invert Binary Tree (Easy)
// https://leetcode.com/problems/invert-binary-tree/
// On your AlgoExpert list: number 21
//
// 1. IN PLAIN WORDS
//   Mirror the tree: swap left and right at every node.
//
// 2. EXAMPLES
//   4 (2 (1, 3), 7 (6, 9))  -> 4 (7 (9, 6), 2 (3, 1))
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Nothing to speed up: every node has to be touched once.
//
// 4. THE PROPERTY
//   A mirrored tree is: swap my two children, and mirror each of them. A tree is made of
//   smaller trees, so almost every tree problem is a small recursion.

// ---------------------------------------------------------------
// WAY 1 · Recursion (write this one)
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function invertTree(node) {
  if (node === null) {
    return null;
  }

  // Hold both children before changing anything
  const left = node.left;
  const right = node.right;

  node.left = invertTree(right);
  node.right = invertTree(left);

  return node;
}

// ---------------------------------------------------------------
// WAY 2 · Queue, level by level
// time: O(n)   space: O(width)
// ---------------------------------------------------------------
function invertTreeQueue(root) {
  const queue = [root];

  // The queue grows while we read it, and for...of keeps going
  for (const node of queue) {
    if (node === null) {
      continue;
    }

    const temp = node.left;
    node.left = node.right;
    node.right = temp;

    queue.push(node.left);
    queue.push(node.right);
  }

  return root;
}

// COMPARE
//   way                     time   space       right when
//   Recursion               O(n)   O(height)   the default answer
//   Queue, level by level   O(n)   O(width)    very deep trees
//
// REMEMBER
//   Base case null, do my part, trust the recursion with the children.

module.exports = { invertTree, invertTreeQueue };
