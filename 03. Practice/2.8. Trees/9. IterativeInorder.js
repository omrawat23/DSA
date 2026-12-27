// LeetCode 94 · Iterative In-order Traversal (Easy)
// https://leetcode.com/problems/binary-tree-inorder-traversal/
// On your AlgoExpert list: number 74
//
// 1. IN PLAIN WORDS
//   List the values as left, node, right, without recursion.
//
// 2. EXAMPLES
//   1 with right child 2, which has left child 3  -> [1, 3, 2]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Recursion is already O(n) time. It hides O(height) memory in the call stack.
//
// 4. THE PROPERTY
//   The call stack only remembers "nodes I still have to come back to". Keep that stack yourself.
//   Or keep nothing: leave a temporary link in the tree to find the way back.

// ---------------------------------------------------------------
// WAY 1 · Recursion
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function inorderRecursive(root) {
  if (root === null) {
    return [];
  }

  return [...inorderRecursive(root.left), root.value, ...inorderRecursive(root.right)];
}

// ---------------------------------------------------------------
// WAY 2 · Your own stack (write this one)
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function inorder(root) {
  const result = [];
  const stack = []; // nodes whose left side is being visited
  let node = root;

  while (node !== null || stack.length > 0) {
    // Step 1: go left as far as possible, remembering the way back
    while (node !== null) {
      stack.push(node);
      node = node.left;
    }

    // Step 2: nothing further left, so this node is next
    node = stack.pop();
    result.push(node.value);
    //> writes: node.value, waiting: stack.map((n) => n.value)

    // Step 3: then its right side
    node = node.right;
  }

  return result;
}

// DRY RUN of inorder   (your own input: npm run dry 94 ...)
//   input: [4,2,6,1,3]
//
//   writes | waiting
//   -------|--------
//   1      | [4, 2]
//   2      | [4]
//   3      | [4]
//   4      | []
//   6      | []
//
//   answer: [1, 2, 3, 4, 6]

// ---------------------------------------------------------------
// WAY 3 · Temporary links (Morris)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
// AlgoExpert's version has parent links, which also give O(1). Morris works without them.
function inorderMorris(root) {
  const result = [];
  let node = root;

  while (node !== null) {
    if (node.left === null) {
      result.push(node.value);
      node = node.right; // a real child, or a temporary link back up
      continue;
    }

    // The last node of my left side is visited right before me
    let before = node.left;

    while (before.right !== null && before.right !== node) {
      before = before.right;
    }

    if (before.right === null) {
      before.right = node; // first time: leave a link back to me, then go left
      node = node.left;
    } else {
      before.right = null; // second time: the left side is done, remove the link
      result.push(node.value);
      node = node.right;
    }
  }

  return result;
}

// COMPARE
//   way                        time   space       right when
//   Recursion                  O(n)   O(height)   the reference
//   Your own stack             O(n)   O(height)   the default answer
//   Temporary links (Morris)   O(n)   O(1)        memory is very tight
//
// REMEMBER
//   Push while going left, pop to write, then go right.

module.exports = { inorderRecursive, inorder, inorderMorris };
