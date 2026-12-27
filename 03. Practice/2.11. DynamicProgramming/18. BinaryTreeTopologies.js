// LeetCode 96 · Unique BSTs (Binary Tree Topologies) (Medium)
// https://leetcode.com/problems/unique-binary-search-trees/
// On your AlgoExpert list: number 81
//
// 1. IN PLAIN WORDS
//   How many differently shaped binary trees have n nodes? (The same as: how many BSTs hold 1 to n?)
//
// 2. EXAMPLES
//   3  -> 5
//   0  -> 1   the empty tree
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each split, count both sides by recursion. The same sizes are counted again and again.
//
// 4. THE PROPERTY
//   One node is the root. If the left side gets L nodes, the right side gets n - 1 - L. Every
//   left shape goes with every right shape: multiply. Then add over all the splits.

// ---------------------------------------------------------------
// WAY 1 · Recursion
// time: O(3^n)   space: O(n)
// ---------------------------------------------------------------
function topologiesBrute(n) {
  if (n === 0) {
    return 1;
  }

  let total = 0;

  for (let left = 0; left < n; left++) {
    const right = n - 1 - left;
    total += topologiesBrute(left) * topologiesBrute(right);
  }

  return total;
}

// ---------------------------------------------------------------
// WAY 2 · Table (write this one)
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function topologies(n) {
  const count = [1]; // count[0]: one empty tree

  for (let nodes = 1; nodes <= n; nodes++) {
    let total = 0;

    for (let left = 0; left < nodes; left++) {
      const right = nodes - 1 - left; // one node is the root
      total += count[left] * count[right];
    }

    count.push(total);
    //> nodes, total
  }

  return count[n];
}

// DRY RUN of topologies   (your own input: npm run dry 96 ...)
//   input: 3
//
//   nodes | total
//   ------|------
//   1     | 1
//   2     | 2
//   3     | 5
//
//   answer: 5

// COMPARE
//   way         time     space   right when
//   Recursion   O(3^n)   O(n)    say it first
//   Table       O(n^2)   O(n)    the default answer
//
// REMEMBER
//   Independent choices multiply, alternatives add. (These are the Catalan numbers.)

module.exports = { topologiesBrute, topologies };
