// LeetCode 133 · Clone Graph (Medium)
// https://leetcode.com/problems/clone-graph/
//
// 1. IN PLAIN WORDS
//   A node is { value, neighbours: [...] } and the links go both ways. Copy the whole graph so that the
//   copy shares no node with the original.
//
// 2. EXAMPLES
//   a square 1 - 2 - 3 - 4 - 1  gives a new square
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Copying without a memory never ends: 1 copies 2, 2 copies 1, 1 copies 2...
//
// 4. THE PROPERTY
//   Keep a Map from old node to copy. It answers "do I have a copy already?", and it stops the loop
//   because the copy goes into the Map BEFORE its neighbours are visited.

// ---------------------------------------------------------------
// WAY 1 · Breadth-first
// time: O(nodes + links)   space: O(nodes)
// ---------------------------------------------------------------
function cloneGraphBfs(start) {
  if (start === null) {
    return null;
  }

  const copyOf = new Map();
  copyOf.set(start, { value: start.value, neighbours: [] });
  const queue = [start];

  for (const node of queue) {
    for (const neighbour of node.neighbours) {
      if (!copyOf.has(neighbour)) {
        copyOf.set(neighbour, { value: neighbour.value, neighbours: [] });
        queue.push(neighbour);
      }

      copyOf.get(node).neighbours.push(copyOf.get(neighbour));
    }
  }

  return copyOf.get(start);
}

// ---------------------------------------------------------------
// WAY 2 · Depth-first (write this one)
// time: O(nodes + links)   space: O(nodes)
// ---------------------------------------------------------------
function cloneGraph(start) {
  const copyOf = new Map();

  function clone(node) {
    if (node === null) {
      return null;
    }

    if (copyOf.has(node)) {
      return copyOf.get(node);
    }

    // Into the Map first, neighbours second. The other way round never ends
    const copy = { value: node.value, neighbours: [] };
    copyOf.set(node, copy);
    //> copies: node.value, copiedSoFar: [...copyOf.keys()].map((n) => n.value)

    for (const neighbour of node.neighbours) {
      copy.neighbours.push(clone(neighbour));
    }

    return copy;
  }

  return clone(start);
}

// DRY RUN of cloneGraph   (your own input: npm run dry 133 ...)
//   input: [[1,3],[0,2],[1,3],[0,2]]
//
//   copies | copiedSoFar
//   -------|-------------
//   0      | [0]
//   1      | [0, 1]
//   2      | [0, 1, 2]
//   3      | [0, 1, 2, 3]
//
//   answer: [[1, 3], [0, 2], [1, 3], [0, 2]]

// COMPARE
//   way             time               space      right when
//   Breadth-first   O(nodes + links)   O(nodes)   very deep graphs
//   Depth-first     O(nodes + links)   O(nodes)   the default answer
//
// REMEMBER
//   Copying anything with loops: Map old -> new, filled before going deeper.

module.exports = { cloneGraphBfs, cloneGraph };
