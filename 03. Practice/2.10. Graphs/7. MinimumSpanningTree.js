// Minimum Spanning Tree (Prim) (Hard)
//
// 1. IN PLAIN WORDS
//   Connect n places with roads [a, b, cost] so that every place can be reached. Return the lowest
//   total cost, or -1 if it's impossible. Roads work in both directions.
//
// 2. EXAMPLES
//   3, [[0, 1, 5], [1, 2, 3], [0, 2, 1]]  -> 4   take 1 and 3
//   2, []                                 -> -1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every set of roads: 2^roads.
//
// 4. THE PROPERTY
//   Split the places into "connected" and "not yet". At least one road must cross between them,
//   and the cheapest crossing road is always safe to take: a solution with another crossing
//   road could swap it for this one without getting more expensive.
//
// FROM YOUR NOTION
//   linked on your Basics of DSA page.

// ---------------------------------------------------------------
// WAY 1 · Every set of roads
// time: O(2^roads * roads * n)   space: O(n)
// ---------------------------------------------------------------
function reachesAll(n, roads) {
  const reached = new Set([0]);

  // Keep passing over the roads. After n passes nothing new can appear
  for (let pass = 0; pass < n; pass++) {
    for (const [a, b] of roads) {
      if (reached.has(a) || reached.has(b)) {
        reached.add(a);
        reached.add(b);
      }
    }
  }

  return reached.size === n;
}

function spanningBrute(n, roads) {
  let best = Infinity;

  for (let mask = 0; mask < 2 ** roads.length; mask++) {
    const chosen = roads.filter((_, i) => (mask & (1 << i)) !== 0);
    let cost = 0;

    for (const road of chosen) {
      cost += road[2];
    }

    if (cost < best && reachesAll(n, chosen)) {
      best = cost;
    }
  }

  if (best === Infinity) {
    return -1;
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Kruskal: cheapest road first
// time: O(roads * log roads + n^2)   space: O(n)
// ---------------------------------------------------------------
// Take roads from cheap to expensive, and skip a road if both ends are already connected.
function spanningKruskal(n, roads) {
  const sorted = [...roads];
  sorted.sort((a, b) => a[2] - b[2]);

  // Places with the same group number are connected
  const group = [];

  for (let place = 0; place < n; place++) {
    group.push(place);
  }

  let total = 0;
  let taken = 0;

  for (const [a, b, cost] of sorted) {
    if (group[a] === group[b]) {
      continue; // this road would only make a loop
    }

    const oldGroup = group[b];
    const newGroup = group[a];

    // Merging costs O(n), and it happens at most n - 1 times
    for (let place = 0; place < n; place++) {
      if (group[place] === oldGroup) {
        group[place] = newGroup;
      }
    }

    total += cost;
    taken++;
  }

  if (taken < n - 1) {
    return -1;
  }

  return total;
}

// ---------------------------------------------------------------
// WAY 3 · Prim: grow from one place (write this one)
// time: O(n^2 + roads)   space: O(n + roads)
// ---------------------------------------------------------------
function spanningPrim(n, roads) {
  const roadsFrom = [];

  for (let place = 0; place < n; place++) {
    roadsFrom.push([]);
  }

  for (const [a, b, cost] of roads) {
    roadsFrom[a].push([b, cost]);
    roadsFrom[b].push([a, cost]);
  }

  // cheapest[place] = cheapest road from the connected part to that place
  const cheapest = new Array(n).fill(Infinity);
  cheapest[0] = 0;

  const connected = new Set();
  let total = 0;

  while (connected.size < n) {
    // Step 1: the cheapest place that isn't connected yet
    let next = -1;

    for (let place = 0; place < n; place++) {
      if (connected.has(place)) {
        continue;
      }

      if (next === -1 || cheapest[place] < cheapest[next]) {
        next = place;
      }
    }

    if (cheapest[next] === Infinity) {
      return -1; // no road leads to the rest
    }

    // Step 2: connect it
    connected.add(next);
    total += cheapest[next];
    //> connects: next, cost: cheapest[next], total, connected

    // Step 3: its roads may be cheaper ways to reach the others
    for (const [neighbour, cost] of roadsFrom[next]) {
      cheapest[neighbour] = Math.min(cheapest[neighbour], cost);
    }
  }

  return total;
}

// DRY RUN of spanningPrim   (your own input: npm run dry minimum-spanning-tree ...)
//   input: 3, [[0,1,5],[1,2,3],[0,2,1]]
//
//   connects | cost | total | connected
//   ---------|------|-------|----------
//   0        | 0    | 0     | {0}
//   2        | 1    | 1     | {0, 2}
//   1        | 3    | 4     | {0, 2, 1}
//
//   answer: 4

// COMPARE
//   way                            time                         space          right when
//   Every set of roads             O(2^roads * roads * n)       O(n)           tiny inputs, checking answers
//   Kruskal: cheapest road first   O(roads * log roads + n^2)   O(n)           roads come as a list
//   Prim: grow from one place      O(n^2 + roads)               O(n + roads)   the default answer
//
// FOLLOW-UPS
//   With a heap for step 1 this becomes O(roads * log n), the number on your page. Better when there are few roads.
//
// REMEMBER
//   The cheapest road between "connected" and "not yet" is always safe.

module.exports = { spanningBrute, spanningKruskal, spanningPrim };
