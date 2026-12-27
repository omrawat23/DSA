// Breadth-first Search (Medium)
// On your AlgoExpert list: number 28
//
// 1. IN PLAIN WORDS
//   List the reachable nodes level by level: start, then its neighbours, then their neighbours.
//
// 2. EXAMPLES
//   [[1, 2], [3], [3], []], 0  -> [0, 1, 2, 3]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   The usual slow spot is queue.shift(), which moves every waiting node.
//
// 4. THE PROPERTY
//   Whoever was found first is explored first: a queue. Because closer nodes are always handled
//   first, BFS finds the shortest route when every step costs the same.

// ---------------------------------------------------------------
// WAY 1 · One level at a time
// time: O(nodes + edges)   space: O(nodes)
// ---------------------------------------------------------------
function breadthFirstLevels(graph, start) {
  const visited = new Set([start]);
  let level = [start];

  while (level.length > 0) {
    const nextLevel = [];

    for (const node of level) {
      for (const neighbour of graph[node]) {
        if (!visited.has(neighbour)) {
          visited.add(neighbour);
          nextLevel.push(neighbour);
        }
      }
    }

    level = nextLevel; // one step further away
  }

  return [...visited];
}

// ---------------------------------------------------------------
// WAY 2 · Queue (write this one)
// time: O(nodes + edges)   space: O(nodes)
// ---------------------------------------------------------------
function breadthFirst(graph, start) {
  const queue = [start];
  const visited = new Set([start]);

  // Move an index forward instead of calling shift(), which costs O(n)
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    //> explores: node, waiting: queue.slice(head + 1)

    for (const neighbour of graph[node]) {
      if (visited.has(neighbour)) {
        continue;
      }

      visited.add(neighbour); // mark it when ADDING, or it gets queued twice
      queue.push(neighbour);
    }
  }

  return queue;
}

// DRY RUN of breadthFirst   (your own input: npm run dry bfs ...)
//   input: [[1,2],[3],[3],[]], 0
//
//   explores | waiting
//   ---------|--------
//   0        | []
//   1        | [2]
//   2        | [3]
//   3        | []
//
//   answer: [0, 1, 2, 3]

// COMPARE
//   way                   time               space      right when
//   One level at a time   O(nodes + edges)   O(nodes)   you need the distances
//   Queue                 O(nodes + edges)   O(nodes)   the default answer
//
// REMEMBER
//   BFS = queue + visited. Fewest steps with equal costs -> BFS.

module.exports = { breadthFirstLevels, breadthFirst };
