// LeetCode 1584 · Min Cost to Connect All Points (Medium)
// https://leetcode.com/problems/min-cost-to-connect-all-points/
//
// 1. IN PLAIN WORDS
//   Connecting two points costs the distance along the axes: |x1 - x2| + |y1 - y2|. What's the cheapest
//   way to connect all points?
//
// 2. EXAMPLES
//   [[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]  -> 20
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every set of connections.
//
// 4. THE PROPERTY
//   It's a minimum spanning tree where every pair is a possible road. With n^2 roads, Prim without a
//   heap is the best fit: O(n^2), and no list of roads is needed.

// ---------------------------------------------------------------
// Helpers (used by several ways)
// ---------------------------------------------------------------
function distance(a, b) {
  return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
}

// ---------------------------------------------------------------
// WAY 1 · Kruskal: all roads, sorted
// time: O(n^2 log n)   space: O(n^2)
// ---------------------------------------------------------------
function connectKruskal(points) {
  const roads = [];

  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      roads.push([distance(points[i], points[j]), i, j]);
    }
  }

  roads.sort((a, b) => a[0] - b[0]);

  const parent = points.map((_, i) => i);

  function find(place) {
    while (parent[place] !== place) {
      parent[place] = parent[parent[place]];
      place = parent[place];
    }

    return place;
  }

  let total = 0;

  for (const [cost, i, j] of roads) {
    if (find(i) !== find(j)) {
      parent[find(j)] = find(i);
      total += cost;
    }
  }

  return total;
}

// ---------------------------------------------------------------
// WAY 2 · Prim without a heap (write this one)
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function minCostConnect(points) {
  // cheapest[i] = cost to attach point i to the connected part
  const cheapest = new Array(points.length).fill(Infinity);
  const connected = new Array(points.length).fill(false);
  cheapest[0] = 0;
  let total = 0;

  for (let round = 0; round < points.length; round++) {
    // Step 1: the cheapest point that isn't connected yet
    let next = -1;

    for (let i = 0; i < points.length; i++) {
      if (!connected[i] && (next === -1 || cheapest[i] < cheapest[next])) {
        next = i;
      }
    }

    connected[next] = true;
    total += cheapest[next];
    //> connects: points[next], cost: cheapest[next], total

    // Step 2: it may be a closer neighbour for the others
    for (let i = 0; i < points.length; i++) {
      if (!connected[i]) {
        cheapest[i] = Math.min(cheapest[i], distance(points[next], points[i]));
      }
    }
  }

  return total;
}

// DRY RUN of minCostConnect   (your own input: npm run dry 1584 ...)
//   input: [[0,0],[2,2],[3,10],[5,2],[7,0]]
//
//   connects | cost | total
//   ---------|------|------
//   [0, 0]   | 0    | 0
//   [2, 2]   | 4    | 4
//   [5, 2]   | 3    | 7
//   [7, 0]   | 4    | 11
//   [3, 10]  | 9    | 20
//
//   answer: 20

// COMPARE
//   way                          time           space    right when
//   Kruskal: all roads, sorted   O(n^2 log n)   O(n^2)   the roads are given as a list
//   Prim without a heap          O(n^2)         O(n)     the default answer
//
// REMEMBER
//   Few roads -> Kruskal, or Prim with a heap. Every pair is a road -> plain Prim.

module.exports = { connectKruskal, minCostConnect };
