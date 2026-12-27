// LeetCode 230 · Kth Smallest Element in a BST (Medium)
// https://leetcode.com/problems/kth-smallest-element-in-a-bst/
//
// 1. IN PLAIN WORDS
//   Return the kth smallest value of a binary search tree. k starts at 1.
//
// 2. EXAMPLES
//   3 (1 (none, 2), 4), k = 1  -> 1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Collecting and sorting all the values ignores the BST rule.
//
// 4. THE PROPERTY
//   In-order (left, node, right) visits a BST in sorted order. So stop at the kth visit.

// ---------------------------------------------------------------
// WAY 1 · Collect and sort
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function kthSmallestSort(root, k) {
  const values = [];

  function visit(node) {
    if (node === null) {
      return;
    }

    values.push(node.value);
    visit(node.left);
    visit(node.right);
  }

  visit(root);
  values.sort((a, b) => a - b);

  return values[k - 1];
}

// ---------------------------------------------------------------
// WAY 2 · In-order with a stack, stop early (write this one)
// time: O(height + k)   space: O(height)
// ---------------------------------------------------------------
function kthSmallest(root, k) {
  const stack = [];
  let node = root;
  let visited = 0;

  while (true) {
    // Step 1: as far left as possible
    while (node !== null) {
      stack.push(node);
      node = node.left;
    }

    // Step 2: this is the next smallest value
    node = stack.pop();
    visited++;
    //> visited, value: node.value, k

    if (visited === k) {
      return node.value;
    }

    // Step 3: continue on its right
    node = node.right;
  }
}

// DRY RUN of kthSmallest   (your own input: npm run dry 230 ...)
//   input: [3,1,4,null,2], 1
//
//   visited | value | k
//   --------|-------|--
//   1       | 1     | 1
//
//   answer: 1

// COMPARE
//   way                                 time            space       right when
//   Collect and sort                    O(n log n)      O(n)        not a BST
//   In-order with a stack, stop early   O(height + k)   O(height)   the default answer
//
// REMEMBER
//   BST + order -> in-order traversal. A stack lets you stop whenever you like.

module.exports = { kthSmallestSort, kthSmallest };
