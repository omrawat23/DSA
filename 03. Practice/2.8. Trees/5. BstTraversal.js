// Tree Traversals (Medium)
// On your AlgoExpert list: number 20
//
// 1. IN PLAIN WORDS
//   Return [inOrder, preOrder, postOrder]. The name says when the node itself is written down:
//     pre = node, left, right    in = left, node, right    post = left, right, node
//
// 2. EXAMPLES
//   2 with children 1 and 3  -> [[1, 2, 3], [2, 1, 3], [1, 3, 2]]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Nothing repeats, each node is visited once. What changes is the order.
//
// 4. THE PROPERTY
//   The walk is always the same. You pass each node three times: before its left side,
//   between the sides, and after its right side. Pick one moment to write it down.
//
// FROM YOUR NOTION
//   your Recursion page has the in-order version.

// ---------------------------------------------------------------
// WAY 1 · Recursion (write this one)
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function traversals(root) {
  const inOrder = [];
  const preOrder = [];
  const postOrder = [];

  function visit(node) {
    if (node === null) {
      return;
    }

    preOrder.push(node.value); // 1st time here
    visit(node.left);
    inOrder.push(node.value); // 2nd time
    visit(node.right);
    postOrder.push(node.value); // 3rd time
    //> finished: node.value, preOrder, inOrder, postOrder
  }

  visit(root);

  return [inOrder, preOrder, postOrder];
}

// DRY RUN of traversals   (your own input: npm run dry tree-traversal ...)
//   input: [2,1,3]
//
//   finished | preOrder  | inOrder   | postOrder
//   ---------|-----------|-----------|----------
//   1        | [2, 1]    | [1]       | [1]
//   3        | [2, 1, 3] | [1, 2, 3] | [1, 3]
//   2        | [2, 1, 3] | [1, 2, 3] | [1, 3, 2]
//
//   answer: [[1, 2, 3], [2, 1, 3], [1, 3, 2]]

// ---------------------------------------------------------------
// WAY 2 · A stack that counts the visits
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function traversalsStack(root) {
  const inOrder = [];
  const preOrder = [];
  const postOrder = [];
  const stack = [{ node: root, visits: 0 }];

  while (stack.length > 0) {
    const top = stack[stack.length - 1];

    if (top.node === null || top.visits === 3) {
      stack.pop();
      continue;
    }

    top.visits++;

    if (top.visits === 1) {
      preOrder.push(top.node.value);
      stack.push({ node: top.node.left, visits: 0 });
    } else if (top.visits === 2) {
      inOrder.push(top.node.value);
      stack.push({ node: top.node.right, visits: 0 });
    } else {
      postOrder.push(top.node.value);
    }
  }

  return [inOrder, preOrder, postOrder];
}

// COMPARE
//   way                              time   space       right when
//   Recursion                        O(n)   O(height)   the default answer
//   A stack that counts the visits   O(n)   O(height)   very deep trees
//
// REMEMBER
//   In-order = sorted for a BST. Pre-order copies a tree. Post-order needs the children first.

module.exports = { traversals, traversalsStack };
