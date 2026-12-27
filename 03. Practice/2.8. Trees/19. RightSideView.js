// LeetCode 199 · Binary Tree Right Side View (Medium)
// https://leetcode.com/problems/binary-tree-right-side-view/
//
// 1. IN PLAIN WORDS
//   Standing on the right of the tree, which value do you see on each level?
//
// 2. EXAMPLES
//   1 (2 (none, 5), 3 (none, 4))  -> [1, 3, 4]
//   1 (2)                         -> [1, 2]   a left node is visible if nothing covers it
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Building every level completely keeps many values we don't need.
//
// 4. THE PROPERTY
//   We only need the LAST node of each level. Or visit the right side first: then the first node
//   we meet on each level is the visible one.

// ---------------------------------------------------------------
// WAY 1 · Last one of each level
// time: O(n)   space: O(width)
// ---------------------------------------------------------------
function rightViewLevels(root) {
  const view = [];
  let level = [];

  if (root !== null) {
    level.push(root);
  }

  while (level.length > 0) {
    view.push(level[level.length - 1].value);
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

  return view;
}

// ---------------------------------------------------------------
// WAY 2 · Right side first (write this one)
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function rightSideView(root) {
  const view = [];

  function visit(node, depth) {
    if (node === null) {
      return;
    }

    if (view.length === depth) {
      view.push(node.value); // nobody seen this deep yet
    }
    //> node: node.value, depth, view

    visit(node.right, depth + 1);
    visit(node.left, depth + 1);
  }

  visit(root, 0);

  return view;
}

// DRY RUN of rightSideView   (your own input: npm run dry 199 ...)
//   input: [1,2,3,null,5,null,4]
//
//   node | depth | view
//   -----|-------|----------
//   1    | 0     | [1]
//   3    | 1     | [1, 3]
//   4    | 2     | [1, 3, 4]
//   2    | 1     | [1, 3, 4]
//   5    | 2     | [1, 3, 4]
//
//   answer: [1, 3, 4]

// COMPARE
//   way                      time   space       right when
//   Last one of each level   O(n)   O(width)    the usual answer
//   Right side first         O(n)   O(height)   shortest code
//
// REMEMBER
//   Changing the visiting order can turn "the last" into "the first".

module.exports = { rightViewLevels, rightSideView };
