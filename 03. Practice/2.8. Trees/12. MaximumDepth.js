// LeetCode 104 · Maximum Depth of Binary Tree (Easy)
// https://leetcode.com/problems/maximum-depth-of-binary-tree/
//
// 1. IN PLAIN WORDS
//   How many levels does the tree have?
//
// 2. EXAMPLES
//   3 with children 9 and 20, and 20 has 15 and 7  -> 3
//   an empty tree                                  -> 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Listing every path from the root and measuring it repeats the shared upper part.
//
// 4. THE PROPERTY
//   My depth is 1 plus the deeper of my two sides. An empty tree has depth 0.

// ---------------------------------------------------------------
// WAY 1 · Level by level
// time: O(n)   space: O(width)
// ---------------------------------------------------------------
function maxDepthLevels(root) {
  if (root === null) {
    return 0;
  }

  let level = [root];
  let depth = 0;

  while (level.length > 0) {
    depth++;
    const nextLevel = [];

    for (const node of level) {
      if (node.left !== null) {
        nextLevel.push(node.left);
      }

      if (node.right !== null) {
        nextLevel.push(node.right);
      }
    }

    level = nextLevel;
  }

  return depth;
}

// ---------------------------------------------------------------
// WAY 2 · Recursion (write this one)
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function maxDepth(node) {
  if (node === null) {
    return 0;
  }

  const left = maxDepth(node.left);
  const right = maxDepth(node.right);
  //> node: node.value, left, right, returns: 1 + Math.max(left, right)

  return 1 + Math.max(left, right);
}

// DRY RUN of maxDepth   (your own input: npm run dry 104 ...)
//   input: [3,9,20,null,null,15,7]
//
//   node | left | right | returns
//   -----|------|-------|--------
//   9    | 0    | 0     | 1
//   15   | 0    | 0     | 1
//   7    | 0    | 0     | 1
//   20   | 1    | 1     | 2
//   3    | 1    | 2     | 3
//
//   answer: 3

// COMPARE
//   way              time   space       right when
//   Level by level   O(n)   O(width)    very deep trees
//   Recursion        O(n)   O(height)   the default answer
//
// REMEMBER
//   The smallest "ask both children, combine" problem. Most tree problems grow out of it.

module.exports = { maxDepthLevels, maxDepth };
