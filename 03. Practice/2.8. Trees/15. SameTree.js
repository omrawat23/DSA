// LeetCode 100 · Same Tree (Easy)
// https://leetcode.com/problems/same-tree/
//
// 1. IN PLAIN WORDS
//   Do two trees have the same shape and the same values?
//
// 2. EXAMPLES
//   1 (2, 3) and 1 (2, 3)       -> true
//   1 (2) and 1 with right 2    -> false
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Turning both trees into text works, but always reads everything, and forgetting the empty places
//   makes different shapes look equal.
//
// 4. THE PROPERTY
//   Two trees are equal if the roots are equal, the left sides are equal and the right sides are equal.

// ---------------------------------------------------------------
// WAY 1 · Compare as text
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function describe(node) {
  if (node === null) {
    return "-"; // empty places must count
  }

  return `(${node.value} ${describe(node.left)} ${describe(node.right)})`;
}

function sameTreeText(a, b) {
  return describe(a) === describe(b);
}

// ---------------------------------------------------------------
// WAY 2 · Walk both together (write this one)
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function isSameTree(a, b) {
  // One or both are empty: equal only if both are
  if (a === null || b === null) {
    return a === b;
  }
  //> a: a.value, b: b.value

  if (a.value !== b.value) {
    return false;
  }

  return isSameTree(a.left, b.left) && isSameTree(a.right, b.right);
}

// DRY RUN of isSameTree   (your own input: npm run dry 100 ...)
//   input: [1,2,3], [1,2,3]
//
//   a | b
//   --|--
//   1 | 1
//   2 | 2
//   3 | 3
//
//   answer: true

// COMPARE
//   way                  time   space       right when
//   Compare as text      O(n)   O(n)        many comparisons with one tree
//   Walk both together   O(n)   O(height)   the default answer
//
// REMEMBER
//   Handle null first, then compare, then recurse on both sides.

module.exports = { sameTreeText, isSameTree };
