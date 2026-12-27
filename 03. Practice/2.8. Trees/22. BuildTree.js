// LeetCode 105 · Construct Tree From Preorder and Inorder (Medium)
// https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/
//
// 1. IN PLAIN WORDS
//   Rebuild a tree of different values from two lists: preorder (node, left, right) and inorder (left,
//   node, right).
//
// 2. EXAMPLES
//   [3, 9, 20, 15, 7] and [9, 3, 15, 20, 7]  gives  3 (9, 20 (15, 7))
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Searching the root in the inorder list and copying slices, for every node.
//
// 4. THE PROPERTY
//   The first preorder value is the root. In the inorder list, everything on its left is the left side.
//   "Where is this value?" is a lookup -> Map. And positions replace the copied slices.

// ---------------------------------------------------------------
// WAY 1 · Search and slice
// time: O(n^2)   space: O(n^2) at worst
// ---------------------------------------------------------------
function buildTreeSlice(preorder, inorder) {
  if (preorder.length === 0) {
    return null;
  }

  const value = preorder[0];
  const middle = inorder.indexOf(value); // how many nodes are on the left

  return {
    value: value,
    left: buildTreeSlice(preorder.slice(1, middle + 1), inorder.slice(0, middle)),
    right: buildTreeSlice(preorder.slice(middle + 1), inorder.slice(middle + 1)),
  };
}

// ---------------------------------------------------------------
// WAY 2 · Map and positions (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function buildTree(preorder, inorder) {
  const positionOf = new Map();

  for (let i = 0; i < inorder.length; i++) {
    positionOf.set(inorder[i], i);
  }

  let next = 0; // the next root in preorder

  // Builds the tree whose inorder values are between low and high
  function build(low, high) {
    if (low > high) {
      return null;
    }

    const value = preorder[next];
    next++;
    const middle = positionOf.get(value);
    //> root: value, leftValues: inorder.slice(low, middle), rightValues: inorder.slice(middle + 1, high + 1)

    // Left first, because preorder lists the whole left side before the right one
    const left = build(low, middle - 1);
    const right = build(middle + 1, high);

    return { value: value, left: left, right: right };
  }

  return build(0, inorder.length - 1);
}

// DRY RUN of buildTree   (your own input: npm run dry 105 ...)
//   input: [3,9,20,15,7], [9,3,15,20,7]
//
//   root | leftValues | rightValues
//   -----|------------|------------
//   3    | [9]        | [15, 20, 7]
//   9    | []         | []
//   20   | [15]       | [7]
//   15   | []         | []
//   7    | []         | []
//
//   answer: [3, 9, 20, null, null, 15, 7]

// COMPARE
//   way                 time     space             right when
//   Search and slice    O(n^2)   O(n^2) at worst   say it first
//   Map and positions   O(n)     O(n)              the default answer
//
// REMEMBER
//   Preorder says WHO is the root, inorder says what is left and right of it.

module.exports = { buildTreeSlice, buildTree };
