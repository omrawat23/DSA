// Depth-first Search (Easy)
// On your AlgoExpert list: number 4
//
// 1. IN PLAIN WORDS
//   List the nodes reachable from start: go as deep as possible before trying the next neighbour.
//   graph[i] lists the neighbours of node i. Never visit a node twice.
//
// 2. EXAMPLES
//   [[1, 2], [3], [3], []], 0  -> [0, 1, 3, 2]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Without a memory of visited nodes, a shared node is explored again and a cycle never ends.
//
// 4. THE PROPERTY
//   "Have I been here?" is a lookup -> Set. "Go deep, then come back" is what recursion does.

// ---------------------------------------------------------------
// WAY 1 · Recursion (write this one)
// time: O(nodes + edges)   space: O(nodes)
// ---------------------------------------------------------------
function depthFirst(graph, start) {
  const visited = new Set();

  function visit(node) {
    if (visited.has(node)) {
      return;
    }

    visited.add(node); // mark it BEFORE going on, or a cycle comes straight back
    //> visits: node, visitedSoFar: visited

    for (const neighbour of graph[node]) {
      visit(neighbour);
    }
  }

  visit(start);

  return [...visited]; // a Set keeps insertion order, which is the visiting order
}

// DRY RUN of depthFirst   (your own input: npm run dry dfs ...)
//   input: [[1,2],[3],[3],[]], 0
//
//   visits | visitedSoFar
//   -------|-------------
//   0      | {0}
//   1      | {0, 1}
//   3      | {0, 1, 3}
//   2      | {0, 1, 3, 2}
//
//   answer: [0, 1, 3, 2]

// ---------------------------------------------------------------
// WAY 2 · Your own stack
// time: O(nodes + edges)   space: O(nodes + edges)
// ---------------------------------------------------------------
function depthFirstStack(graph, start) {
  const visited = new Set();
  const stack = [start];

  while (stack.length > 0) {
    const node = stack.pop();

    if (visited.has(node)) {
      continue; // it can be waiting on the stack more than once
    }

    visited.add(node);

    // Push in reverse, so the first neighbour is popped first
    for (let i = graph[node].length - 1; i >= 0; i--) {
      stack.push(graph[node][i]);
    }
  }

  return [...visited];
}

// COMPARE
//   way              time               space              right when
//   Recursion        O(nodes + edges)   O(nodes)           the default answer
//   Your own stack   O(nodes + edges)   O(nodes + edges)   very deep graphs
//
// REMEMBER
//   DFS = recursion or a stack, plus a visited Set.

module.exports = { depthFirst, depthFirstStack };
