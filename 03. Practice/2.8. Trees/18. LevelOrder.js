// LeetCode 102 · Binary Tree Level Order Traversal (Medium)
// https://leetcode.com/problems/binary-tree-level-order-traversal/
//
// 1. IN PLAIN WORDS
//   Return the values level by level, each level as its own list.
//
// 2. EXAMPLES
//   3 (9, 20 (15, 7))  -> [[3], [9, 20], [15, 7]]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Walking down from the root again for each level.
//
// 4. THE PROPERTY
//   BFS visits level by level anyway. The queue length at the start of a round is exactly the size of
//   the current level.

// ---------------------------------------------------------------
// WAY 1 · Recursion with a depth
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function levelOrderDfs(root) {
  const levels = [];

  function visit(node, depth) {
    if (node === null) {
      return;
    }

    if (levels.length === depth) {
      levels.push([]); // the first node this deep
    }

    levels[depth].push(node.value);
    visit(node.left, depth + 1);
    visit(node.right, depth + 1);
  }

  visit(root, 0);

  return levels;
}

// ---------------------------------------------------------------
// WAY 2 · Queue, one level per round (write this one)
// time: O(n)   space: O(width)
// ---------------------------------------------------------------
function levelOrder(root) {
  const levels = [];
  let level = [];

  if (root !== null) {
    level.push(root);
  }

  while (level.length > 0) {
    const values = [];
    const nextLevel = [];

    for (const node of level) {
      values.push(node.value);

      if (node.left !== null) {
        nextLevel.push(node.left);
      }

      if (node.right !== null) {
        nextLevel.push(node.right);
      }
    }

    levels.push(values);
    //> level: values, waiting: nextLevel.map((n) => n.value)
    level = nextLevel;
  }

  return levels;
}

// DRY RUN of levelOrder   (your own input: npm run dry 102 ...)
//   input: [3,9,20,null,null,15,7]
//
//   level   | waiting
//   --------|--------
//   [3]     | [9, 20]
//   [9, 20] | [15, 7]
//   [15, 7] | []
//
//   answer: [[3], [9, 20], [15, 7]]

// COMPARE
//   way                          time   space       right when
//   Recursion with a depth       O(n)   O(height)   you already write a DFS
//   Queue, one level per round   O(n)   O(width)    the default answer
//
// REMEMBER
//   One round of the loop = one level.

module.exports = { levelOrderDfs, levelOrder };
