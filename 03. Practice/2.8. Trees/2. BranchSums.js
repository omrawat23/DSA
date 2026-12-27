// Branch Sums (Easy)
// On your AlgoExpert list: number 3
//
// 1. IN PLAIN WORDS
//   Add up each path from the root to a leaf. List the sums from left to right.
//   A leaf has no children.
//
// 2. EXAMPLES
//   1 with children 2 (4, 5) and 3   -> [7, 8, 4]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Building every path first and then adding it up re-adds the shared upper part.
//
// 4. THE PROPERTY
//   All paths through a node share the same sum so far. Pass it down once.

// ---------------------------------------------------------------
// WAY 1 · Collect paths, then add
// time: O(n * height)   space: O(n * height)
// ---------------------------------------------------------------
function branchSumsPaths(root) {
  const paths = [];

  function visit(node, path) {
    if (node === null) {
      return;
    }

    const longer = [...path, node.value];

    if (node.left === null && node.right === null) {
      paths.push(longer);
      return;
    }

    visit(node.left, longer);
    visit(node.right, longer);
  }

  visit(root, []);

  const sums = [];

  for (const path of paths) {
    let sum = 0;

    for (const value of path) {
      sum += value;
    }

    sums.push(sum);
  }

  return sums;
}

// ---------------------------------------------------------------
// WAY 2 · Pass the sum down (write this one)
// time: O(n)   space: O(height)
// ---------------------------------------------------------------
function branchSums(root) {
  const sums = [];

  function visit(node, sumAbove) {
    // A missing child isn't a leaf
    if (node === null) {
      return;
    }

    const sum = sumAbove + node.value;
    const isLeaf = node.left === null && node.right === null;
    //> node: node.value, sumAbove, sum, isLeaf

    if (isLeaf) {
      sums.push(sum);
      return;
    }

    visit(node.left, sum); // left first gives left-to-right order
    visit(node.right, sum);
  }

  visit(root, 0);

  return sums;
}

// DRY RUN of branchSums   (your own input: npm run dry branch-sums ...)
//   input: [1,2,3,4,5]
//
//   node | sumAbove | sum | isLeaf
//   -----|----------|-----|-------
//   1    | 0        | 1   | false
//   2    | 1        | 3   | false
//   4    | 3        | 7   | true
//   5    | 3        | 8   | true
//   3    | 1        | 4   | true
//
//   answer: [7, 8, 4]

// COMPARE
//   way                       time            space           right when
//   Collect paths, then add   O(n * height)   O(n * height)   you need the paths too
//   Pass the sum down         O(n)            O(height)       the default answer
//
// REMEMBER
//   Facts from above -> arguments. sum is a number, so there's nothing to undo.

module.exports = { branchSumsPaths, branchSums };
