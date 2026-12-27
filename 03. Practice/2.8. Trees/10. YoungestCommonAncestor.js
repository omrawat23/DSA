// Youngest Common Ancestor (Medium)
// On your AlgoExpert list: number 30
//
// 1. IN PLAIN WORDS
//   Each node knows only its ancestor: { value, ancestor }, and the top one has null. Find the lowest
//   node that is above both given nodes. A node counts as its own ancestor.
//
// 2. EXAMPLES
//   0 is above 1 and 2, 1 is above 3 and 4:  nodes 3 and 4 -> 1,  nodes 3 and 2 -> 0,  1 and 3 -> 1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each ancestor of one node, walking up from the other one again is O(depth^2).
//
// 4. THE PROPERTY
//   Bring both nodes to the same depth. From there, the shared ancestor is the same number
//   of steps away for both, so they climb together and meet.

// ---------------------------------------------------------------
// WAY 1 · Remember one path
// time: O(depth)   space: O(depth)
// ---------------------------------------------------------------
function ancestorSet(a, b) {
  const aboveA = new Set();
  let node = a;

  while (node !== null) {
    aboveA.add(node);
    node = node.ancestor;
  }

  node = b;

  while (!aboveA.has(node)) {
    node = node.ancestor;
  }

  return node;
}

// ---------------------------------------------------------------
// WAY 2 · Same depth, then climb (write this one)
// time: O(depth)   space: O(1)
// ---------------------------------------------------------------
function depthOf(node) {
  let depth = 0;

  while (node.ancestor !== null) {
    node = node.ancestor;
    depth++;
  }

  return depth;
}

function youngestAncestor(a, b) {
  let depthA = depthOf(a);
  let depthB = depthOf(b);

  // Step 1: lift the deeper one
  while (depthA > depthB) {
    a = a.ancestor;
    depthA--;
  }

  while (depthB > depthA) {
    b = b.ancestor;
    depthB--;
  }

  // Step 2: climb together until it's the same node
  while (a !== b) {
    //> a: a.value, b: b.value
    a = a.ancestor;
    b = b.ancestor;
  }

  return a;
}

// DRY RUN of youngestAncestor   (your own input: npm run dry youngest-ancestor ...)
//   input: [null,0,0,1,1], 3, 4
//
//   a | b
//   --|--
//   3 | 4
//
//   answer: 1

// COMPARE
//   way                      time       space      right when
//   Remember one path        O(depth)   O(depth)   clearest
//   Same depth, then climb   O(depth)   O(1)       the default answer
//
// FOLLOW-UPS
//   Two linked lists that join (LC 160)? Exactly this problem.
//
// REMEMBER
//   Different distances? Remove the difference first, then move together.

module.exports = { ancestorSet, youngestAncestor };
