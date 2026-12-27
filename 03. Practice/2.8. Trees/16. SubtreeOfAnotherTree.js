// LeetCode 572 · Subtree of Another Tree (Easy)
// https://leetcode.com/problems/subtree-of-another-tree/
//
// 1. IN PLAIN WORDS
//   Does "small" appear in "big" as a complete subtree, down to the leaves?
//
// 2. EXAMPLES
//   3 (4 (1, 2), 5) contains 4 (1, 2)          -> true
//   3 (4 (1, 2 (0)), 5) contains 4 (1, 2)      -> false   the 2 has a child there
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each node of big, compare the whole small tree: O(n * m).
//
// 4. THE PROPERTY
//   Write each tree as text with empty places marked. A subtree is then a piece of text inside
//   another, and that's a search KMP does in O(n + m).

// ---------------------------------------------------------------
// WAY 1 · Same tree at every node (write this one)
// time: O(n * m)   space: O(height)
// ---------------------------------------------------------------
function isSame(a, b) {
  if (a === null || b === null) {
    return a === b;
  }

  return a.value === b.value && isSame(a.left, b.left) && isSame(a.right, b.right);
}

function isSubtree(big, small) {
  if (big === null) {
    return false;
  }
  //> startsAt: big.value, same: isSame(big, small)

  if (isSame(big, small)) {
    return true;
  }

  return isSubtree(big.left, small) || isSubtree(big.right, small);
}

// DRY RUN of isSubtree   (your own input: npm run dry 572 ...)
//   input: [3,4,5,1,2], [4,1,2]
//
//   startsAt | same
//   ---------|------
//   3        | false
//   4        | true
//
//   answer: true

// ---------------------------------------------------------------
// WAY 2 · Search in the text
// time: O(n + m) with KMP   space: O(n + m)
// ---------------------------------------------------------------
function describe(node) {
  if (node === null) {
    return ",-";
  }

  // The comma in FRONT stops 2 from matching inside 12
  return `,${node.value}${describe(node.left)}${describe(node.right)}`;
}

function isSubtreeText(big, small) {
  return describe(big).includes(describe(small));
}

// COMPARE
//   way                       time                space       right when
//   Same tree at every node   O(n * m)            O(height)   the usual answer, fine in practice
//   Search in the text        O(n + m) with KMP   O(n + m)    big trees
//
// REMEMBER
//   "Is X somewhere in Y" = try the equality check at every node.

module.exports = { isSubtree, isSubtreeText };
