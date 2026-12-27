// LeetCode 543 · Diameter of Binary Tree (Easy)
// https://leetcode.com/problems/diameter-of-binary-tree/
//
// 1. IN PLAIN WORDS
//   The longest path between any two nodes, counted in links. It doesn't have to pass the root.
//
// 2. EXAMPLES
//   1 (2 (4, 5), 3)  -> 3   4, 2, 1, 3
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Measuring the depth of both sides again for every node.
//
// 4. THE PROPERTY
//   The longest path THROUGH a node is depth(left) + depth(right). The depth recursion already
//   knows both numbers, so note the best sum on the way.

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

function diameterBrute(root) {
  if (root === null) {
    return 0;
  }

  const throughMe = depthOf(root.left) + depthOf(root.right);

  return Math.max(throughMe, diameterBrute(root.left), diameterBrute(root.right));
}

// ---------------------------------------------------------------
// WAY 2 · One pass (write this one)
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function diameter(root) {
  let best = 0;

  function depth(node) {
    if (node === null) {
      return 0;
    }

    const left = depth(node.left);
    const right = depth(node.right);

    best = Math.max(best, left + right); // the answer, on the side
    //> node: node.value, left, right, best

    return 1 + Math.max(left, right); // what my parent needs
  }

  depth(root);

  return best;
}

// DRY RUN of diameter   (your own input: npm run dry 543 ...)
//   input: [1,2,3,4,5]
//
//   node | left | right | best
//   -----|------|-------|-----
//   4    | 0    | 0     | 0
//   5    | 0    | 0     | 0
//   2    | 1    | 1     | 2
//   3    | 0    | 0     | 2
//   1    | 2    | 1     | 3
//
//   answer: 3

// COMPARE
//   way                     time              space       right when
//   Depth from every node   O(n^2) at worst   O(height)   say it first
//   One pass                O(n)              O(height)   the default answer
//
// REMEMBER
//   Return one thing (depth), record another (best). The same trick as Maximum Path Sum.

module.exports = { diameterBrute, diameter };
