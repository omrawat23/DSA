// LeetCode 261 · Graph Valid Tree (Medium)
// https://leetcode.com/problems/graph-valid-tree/
//
// 1. IN PLAIN WORDS
//   n places and two-way links. Is it a tree: everything connected, and no loops?
//
// 2. EXAMPLES
//   5, [[0, 1], [0, 2], [0, 3], [1, 4]]          -> true
//   5, [[0, 1], [1, 2], [2, 3], [1, 3], [1, 4]]  -> false   1, 2, 3 is a loop
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Checking for loops and for connection separately.
//
// 4. THE PROPERTY
//   A tree with n places has exactly n - 1 links. With that number, "no loop" and "connected" become
//   the same question, so checking one of them is enough.

// ---------------------------------------------------------------
// WAY 1 · Count links, then DFS
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function validTreeDfs(n, links) {
  if (links.length !== n - 1) {
    return false;
  }

  const neighbours = [];

  for (let place = 0; place < n; place++) {
    neighbours.push([]);
  }

  for (const [a, b] of links) {
    neighbours[a].push(b);
    neighbours[b].push(a);
  }

  const visited = new Set();

  function visit(place) {
    if (!visited.has(place)) {
      visited.add(place);
      neighbours[place].forEach(visit);
    }
  }

  visit(0);

  return visited.size === n;
}

// ---------------------------------------------------------------
// WAY 2 · Union find (write this one)
// time: almost O(n)   space: O(n)
// ---------------------------------------------------------------
function validTree(n, links) {
  if (links.length !== n - 1) {
    return false; // too few can't connect everything, too many must form a loop
  }

  const parent = [];

  for (let place = 0; place < n; place++) {
    parent.push(place);
  }

  function find(place) {
    while (parent[place] !== place) {
      parent[place] = parent[parent[place]];
      place = parent[place];
    }

    return place;
  }

  for (const [a, b] of links) {
    const topA = find(a);
    const topB = find(b);
    //> link: [a, b], topA, topB

    // Already connected: this link closes a loop
    if (topA === topB) {
      return false;
    }

    parent[topB] = topA;
  }

  return true;
}

// DRY RUN of validTree   (your own input: npm run dry 261 ...)
//   input: 5, [[0,1],[0,2],[0,3],[1,4]]
//
//   link   | topA | topB
//   -------|------|-----
//   [0, 1] | 0    | 1
//   [0, 2] | 0    | 2
//   [0, 3] | 0    | 3
//   [1, 4] | 0    | 4
//
//   answer: true

// COMPARE
//   way                     time          space   right when
//   Count links, then DFS   O(n)          O(n)    a clear answer
//   Union find              almost O(n)   O(n)    the default answer
//
// REMEMBER
//   Tree = n - 1 links + no loop.

module.exports = { validTreeDfs, validTree };
