// LeetCode 323 · Number of Connected Components (Medium)
// https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/
//
// 1. IN PLAIN WORDS
//   n places and two-way links. How many separate groups are there?
//
// 2. EXAMPLES
//   5, [[0, 1], [1, 2], [3, 4]]  -> 2
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Exploring from every place finds the same group several times.
//
// 4. THE PROPERTY
//   Start with n groups. Each link that joins two DIFFERENT groups makes it one fewer.

// ---------------------------------------------------------------
// WAY 1 · DFS from every new place
// time: O(n + links)   space: O(n + links)
// ---------------------------------------------------------------
function componentsDfs(n, links) {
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
    if (visited.has(place)) {
      return;
    }

    visited.add(place);
    neighbours[place].forEach(visit);
  }

  let groups = 0;

  for (let place = 0; place < n; place++) {
    if (!visited.has(place)) {
      groups++;
      visit(place);
    }
  }

  return groups;
}

// ---------------------------------------------------------------
// WAY 2 · Union find (write this one)
// time: almost O(n + links)   space: O(n)
// ---------------------------------------------------------------
function countComponents(n, links) {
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

  let groups = n;

  for (const [a, b] of links) {
    const topA = find(a);
    const topB = find(b);

    if (topA !== topB) {
      parent[topB] = topA;
      groups--;
    }
    //> link: [a, b], parent, groups
  }

  return groups;
}

// DRY RUN of countComponents   (your own input: npm run dry 323 ...)
//   input: 5, [[0,1],[1,2],[3,4]]
//
//   link   | parent          | groups
//   -------|-----------------|-------
//   [0, 1] | [0, 0, 2, 3, 4] | 4
//   [1, 2] | [0, 0, 0, 3, 4] | 3
//   [3, 4] | [0, 0, 0, 3, 3] | 2
//
//   answer: 2

// COMPARE
//   way                        time                  space          right when
//   DFS from every new place   O(n + links)          O(n + links)   all links are known already
//   Union find                 almost O(n + links)   O(n)           links arrive one by one
//
// REMEMBER
//   groups = n - (links that really joined something).

module.exports = { componentsDfs, countComponents };
