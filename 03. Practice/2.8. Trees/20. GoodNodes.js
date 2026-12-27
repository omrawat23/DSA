// LeetCode 1448 · Count Good Nodes in Binary Tree (Medium)
// https://leetcode.com/problems/count-good-nodes-in-binary-tree/
//
// 1. IN PLAIN WORDS
//   A node is good if no node on the way from the root to it is bigger. Count the good nodes.
//
// 2. EXAMPLES
//   3 (1 (3), 4 (1, 5))  -> 4   3, 3, 4, 5
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Checking the whole path again for each node.
//
// 4. THE PROPERTY
//   Of the path above, only the largest value matters. Pass it down.

// ---------------------------------------------------------------
// WAY 1 · Carry the whole path
// time: O(n * height)   space: O(height)
// ---------------------------------------------------------------
function goodNodesBrute(root) {
  let count = 0;

  function visit(node, path) {
    if (node === null) {
      return;
    }

    if (path.every((value) => value <= node.value)) {
      count++;
    }

    const longer = [...path, node.value];
    visit(node.left, longer);
    visit(node.right, longer);
  }

  visit(root, []);

  return count;
}

// ---------------------------------------------------------------
// WAY 2 · Carry the maximum (write this one)
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function goodNodes(node, maxAbove = -Infinity) {
  if (node === null) {
    return 0;
  }

  let good = 0;

  if (node.value >= maxAbove) {
    good = 1;
  }
  //> node: node.value, maxAbove, good

  const max = Math.max(maxAbove, node.value);

  return good + goodNodes(node.left, max) + goodNodes(node.right, max);
}

// DRY RUN of goodNodes   (your own input: npm run dry 1448 ...)
//   input: [3,1,4,3,null,1,5]
//
//   node | maxAbove  | good
//   -----|-----------|-----
//   3    | -Infinity | 1
//   1    | 3         | 0
//   3    | 3         | 1
//   4    | 3         | 1
//   1    | 4         | 0
//   5    | 4         | 1
//
//   answer: 4

// COMPARE
//   way                    time            space       right when
//   Carry the whole path   O(n * height)   O(height)   say it first
//   Carry the maximum      O(n)            O(height)   the default answer
//
// REMEMBER
//   Ask: what is the least I must know about the path above me?

module.exports = { goodNodesBrute, goodNodes };
