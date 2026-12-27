// LeetCode 98 · Validate BST (Medium)
// https://leetcode.com/problems/validate-binary-search-tree/
// On your AlgoExpert list: number 19
//
// 1. IN PLAIN WORDS
//   Is this tree a real binary search tree? On LeetCode, equal values are NOT allowed.
//
// 2. EXAMPLES
//   2 with children 1 and 3                    -> true
//   5 with children 1 and 6, and 6 has 3 and 7  -> false   3 is right of 5 but smaller
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Comparing a node only with its own children misses the 3 above. Collecting all values
//   on each side for every node is correct but repeats work.
//
// 4. THE PROPERTY
//   Every step down narrows the allowed range. Going left lowers the ceiling, going right
//   raises the floor. Pass that range down.

// ---------------------------------------------------------------
// WAY 1 · Check whole sides for each node
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function collect(node) {
  if (node === null) {
    return [];
  }

  return [...collect(node.left), node.value, ...collect(node.right)];
}

function validateBrute(root) {
  if (root === null) {
    return true;
  }

  const leftOk = collect(root.left).every((value) => value < root.value);
  const rightOk = collect(root.right).every((value) => value > root.value);

  return leftOk && rightOk && validateBrute(root.left) && validateBrute(root.right);
}

// ---------------------------------------------------------------
// WAY 2 · Pass a range down (write this one)
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function validateBst(node, floor = -Infinity, ceiling = Infinity) {
  // An empty place breaks no rule
  if (node === null) {
    return true;
  }
  //> node: node.value, floor, ceiling

  if (node.value <= floor || node.value >= ceiling) {
    return false;
  }

  const leftOk = validateBst(node.left, floor, node.value);

  if (!leftOk) {
    return false;
  }

  return validateBst(node.right, node.value, ceiling);
}

// DRY RUN of validateBst   (your own input: npm run dry 98 ...)
//   input: [5,1,6,null,null,3,7]
//
//   node | floor     | ceiling
//   -----|-----------|---------
//   5    | -Infinity | Infinity
//   1    | -Infinity | 5
//   6    | 5         | Infinity
//   3    | 5         | 6
//
//   answer: false

// ---------------------------------------------------------------
// WAY 3 · In-order must rise
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
// Left, node, right visits a BST in sorted order. So compare with the previous value.
function validateInOrder(root) {
  let previous = -Infinity;

  function visit(node) {
    if (node === null) {
      return true;
    }

    if (!visit(node.left)) {
      return false;
    }

    if (node.value <= previous) {
      return false;
    }

    previous = node.value;

    return visit(node.right);
  }

  return visit(root);
}

// COMPARE
//   way                               time     space       right when
//   Check whole sides for each node   O(n^2)   O(n)        say it first
//   Pass a range down                 O(n)     O(height)   the default answer
//   In-order must rise                O(n)     O(height)   a neat property of BSTs
//
// REMEMBER
//   The rule is about whole sides, not only children. Pass the limits down.

module.exports = { validateBrute, validateBst, validateInOrder };
