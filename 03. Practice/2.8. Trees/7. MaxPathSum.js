// LeetCode 124 · Binary Tree Maximum Path Sum (Hard)
// https://leetcode.com/problems/binary-tree-maximum-path-sum/
// On your AlgoExpert list: number 47
//
// 1. IN PLAIN WORDS
//   A path goes from node to node along the links and never uses a node twice. It can start and
//   end anywhere. Find the largest sum.
//
// 2. EXAMPLES
//   1 with children 2 and 3                      -> 6    2, 1, 3
//   -10 with children 9 and 20, and 20 has 15, 7  -> 42   15, 20, 7
//   -3                                           -> -3   a path needs at least one node
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each node as the top of the path, measure the best way down on both sides. Those ways
//   down get measured again for every node above.
//
// 4. THE PROPERTY
//   Every path has ONE highest node: best way down left + node + best way down right.
//   One recursion can return the best way down, while noting the best full path beside it.

// ---------------------------------------------------------------
// WAY 1 · Measure from every node
// time: O(n^2) at worst   space: O(height)
// ---------------------------------------------------------------
function bestDown(node) {
  if (node === null) {
    return 0;
  }

  const best = Math.max(bestDown(node.left), bestDown(node.right), 0);

  return node.value + best;
}

function maxPathSumBrute(root) {
  if (root === null) {
    return -Infinity;
  }

  const left = Math.max(0, bestDown(root.left));
  const right = Math.max(0, bestDown(root.right));
  const throughMe = left + root.value + right;

  return Math.max(throughMe, maxPathSumBrute(root.left), maxPathSumBrute(root.right));
}

// ---------------------------------------------------------------
// WAY 2 · One pass (write this one)
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function maxPathSum(root) {
  let best = -Infinity;

  // Returns the best sum of a path that starts here and goes DOWN one side
  function down(node) {
    if (node === null) {
      return 0;
    }

    // A side with a negative sum is better left out
    const left = Math.max(0, down(node.left));
    const right = Math.max(0, down(node.right));

    // Case 1: the path turns around here. It's complete, so only note it
    const throughMe = left + node.value + right;
    best = Math.max(best, throughMe);

    // Case 2: the path continues to my parent, so it can use only one side
    const goingUp = node.value + Math.max(left, right);
    //> node: node.value, left, right, throughMe, goingUp, best

    return goingUp;
  }

  down(root);

  return best;
}

// DRY RUN of maxPathSum   (your own input: npm run dry 124 ...)
//   input: [-10,9,20,null,null,15,7]
//
//   node | left | right | throughMe | goingUp | best
//   -----|------|-------|-----------|---------|-----
//   9    | 0    | 0     | 9         | 9       | 9
//   15   | 0    | 0     | 15        | 15      | 15
//   7    | 0    | 0     | 7         | 7       | 15
//   20   | 15   | 7     | 42        | 35      | 42
//   -10  | 9    | 35    | 34        | 25      | 42
//
//   answer: 42

// COMPARE
//   way                       time              space       right when
//   Measure from every node   O(n^2) at worst   O(height)   say it first
//   One pass                  O(n)              O(height)   the default answer
//
// FOLLOW-UPS
//   The longest path (LC 543, diameter)? The same shape with lengths instead of sums.
//
// REMEMBER
//   Return what the parent can use. Record the full answer on the side.

module.exports = { maxPathSumBrute, maxPathSum };
