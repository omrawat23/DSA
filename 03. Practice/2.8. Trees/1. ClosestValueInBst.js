// Find Closest Value in BST (Easy)
// On your AlgoExpert list: number 2
//
// 1. IN PLAIN WORDS
//   Return the value in a binary search tree that is closest to target.
//   BST rule: everything on the left is smaller, everything on the right is bigger or equal.
//   On a tie, return the smaller value.
//
// 2. EXAMPLES
//   tree 10, 5, 15, 2, 7, 13, 22   target 12  -> 13
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Visiting every node ignores the BST rule.
//
// 4. THE PROPERTY
//   If target is smaller than this node, everything on the right is even further away.
//   One comparison drops half the tree, just like binary search.

// ---------------------------------------------------------------
// WAY 1 · Visit everything
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function isCloser(value, best, target) {
  const gap = Math.abs(value - target);
  const bestGap = Math.abs(best - target);

  return gap < bestGap || (gap === bestGap && value < best);
}

function closestBrute(root, target) {
  let best = root.value;

  function visit(node) {
    if (node === null) {
      return;
    }

    if (isCloser(node.value, best, target)) {
      best = node.value;
    }

    visit(node.left);
    visit(node.right);
  }

  visit(root);

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Walk down one path (write this one)
// time: O(height)   space: O(1)
// ---------------------------------------------------------------
function closest(root, target) {
  let best = root.value;
  let node = root;

  while (node !== null) {
    if (isCloser(node.value, best, target)) {
      best = node.value;
    }
    //> node: node.value, best

    if (target < node.value) {
      node = node.left; // the right side is further away
    } else if (target > node.value) {
      node = node.right;
    } else {
      return node.value; // exact
    }
  }

  return best;
}

// DRY RUN of closest   (your own input: npm run dry closest-bst ...)
//   input: [10,5,15,2,7,13,22], 12
//
//   node | best
//   -----|-----
//   10   | 10
//   15   | 10
//   13   | 13
//
//   answer: 13

// COMPARE
//   way                  time        space       right when
//   Visit everything     O(n)        O(height)   the tree isn't a BST
//   Walk down one path   O(height)   O(1)        the default answer
//
// REMEMBER
//   height is log n in a balanced tree, but n in a tree that is one long line.

module.exports = { closestBrute, closest };
