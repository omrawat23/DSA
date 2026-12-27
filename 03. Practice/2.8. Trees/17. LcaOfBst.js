// LeetCode 235 · Lowest Common Ancestor of a BST (Medium)
// https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/
//
// 1. IN PLAIN WORDS
//   In a binary search tree, find the lowest node that has both a and b below it. A node counts as
//   being below itself.
//
// 2. EXAMPLES
//   6 (2 (0, 4), 8 (7, 9)):  2 and 8 -> 6,  2 and 4 -> 2
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Collecting the paths to both nodes and comparing them needs memory.
//
// 4. THE PROPERTY
//   If both values are smaller than the node, both are on the left. Both bigger: right. The first node
//   where they part ways is the answer.

// ---------------------------------------------------------------
// WAY 1 · Two paths
// time: O(height)   space: O(height)
// ---------------------------------------------------------------
function pathTo(root, target) {
  const path = [];
  let node = root;

  while (node !== target) {
    path.push(node);

    if (target.value < node.value) {
      node = node.left;
    } else {
      node = node.right;
    }
  }

  path.push(target);
  return path;
}

function lcaPaths(root, a, b) {
  const pathA = pathTo(root, a);
  const pathB = pathTo(root, b);
  let last = root;

  // The last node that both paths share
  for (let i = 0; i < pathA.length && pathA[i] === pathB[i]; i++) {
    last = pathA[i];
  }

  return last;
}

// ---------------------------------------------------------------
// WAY 2 · Walk until they split (write this one)
// time: O(height)   space: O(1)
// ---------------------------------------------------------------
function lowestCommonAncestor(root, a, b) {
  let node = root;

  while (true) {
    //> node: node.value, a: a.value, b: b.value

    if (a.value < node.value && b.value < node.value) {
      node = node.left;
    } else if (a.value > node.value && b.value > node.value) {
      node = node.right;
    } else {
      return node; // one on each side, or the node is a or b itself
    }
  }
}

// DRY RUN of lowestCommonAncestor   (your own input: npm run dry 235 ...)
//   input: [6,2,8,0,4,7,9], 2, 8
//
//   node | a | b
//   -----|---|--
//   6    | 2 | 8
//
//   answer: 6

// COMPARE
//   way                     time        space       right when
//   Two paths               O(height)   O(height)   say it first
//   Walk until they split   O(height)   O(1)        the default answer
//
// FOLLOW-UPS
//   Not a BST (LC 236)? See Lowest Common Manager.
//
// REMEMBER
//   In a BST, the first split point is the answer.

module.exports = { lcaPaths, lowestCommonAncestor };
