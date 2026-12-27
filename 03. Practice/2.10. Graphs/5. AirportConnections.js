// Airport Connections (Hard)
// On your AlgoExpert list: number 85
//
// 1. IN PLAIN WORDS
//   n airports and one-way routes. What's the smallest number of new routes needed so that every
//   airport can be reached from start?
//
// 2. EXAMPLES
//   5, [[0, 1], [2, 3], [3, 4]], 0          -> 1   add 0 -> 2
//   3, [[1, 2], [2, 1]], 0                  -> 1   1 and 2 reach each other
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Try every group of airports to connect: 2^n groups.
//
// 4. THE PROPERTY
//   It never helps to add a route from anywhere except start. So: which airports should start
//   connect to? One that reaches many others is best, and one that nobody else reaches is needed.
//   DFS finishing order gives both: the airport that finishes last can't be reached from
//   an airport outside its own loop that finished earlier.

// ---------------------------------------------------------------
// Helpers (used by several ways)
// ---------------------------------------------------------------
function buildRoutes(n, pairs) {
  const routes = [];

  for (let airport = 0; airport < n; airport++) {
    routes.push([]);
  }

  for (const [from, to] of pairs) {
    routes[from].push(to);
  }

  return routes;
}

// Adds everything reachable from an airport to visited. finished gets the finishing order
function explore(routes, airport, visited, finished) {
  if (visited.has(airport)) {
    return;
  }

  visited.add(airport);

  for (const next of routes[airport]) {
    explore(routes, next, visited, finished);
  }

  finished.push(airport);
}

// ---------------------------------------------------------------
// WAY 1 · Try every group
// time: O(2^n * (n + routes))   space: O(n)
// ---------------------------------------------------------------
function airportBrute(n, pairs, start) {
  const routes = buildRoutes(n, pairs);
  let best = n;

  for (let mask = 0; mask < 2 ** n; mask++) {
    const visited = new Set();
    let added = 0;

    explore(routes, start, visited, []);

    for (let airport = 0; airport < n; airport++) {
      if ((mask & (1 << airport)) !== 0) {
        added++;
        explore(routes, airport, visited, []);
      }
    }

    if (visited.size === n) {
      best = Math.min(best, added);
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Last to finish goes first (write this one)
// time: O(n + routes)   space: O(n)
// ---------------------------------------------------------------
function airportConnections(n, pairs, start) {
  const routes = buildRoutes(n, pairs);

  // Step 1: a full DFS over all airports, noting when each one finishes
  const finished = [];
  const seen = new Set();

  for (let airport = 0; airport < n; airport++) {
    explore(routes, airport, seen, finished);
  }

  // Step 2: what can start reach already?
  const reached = new Set();
  explore(routes, start, reached, []);

  // Step 3: from the last to finish to the first: unreached? It needs its own new route
  let added = 0;
  finished.reverse();

  for (const airport of finished) {
    //> airport, alreadyReached: reached.has(airport), added
    if (!reached.has(airport)) {
      added++;
      explore(routes, airport, reached, []);
    }
  }

  return added;
}

// DRY RUN of airportConnections   (your own input: npm run dry airport-connections ...)
//   input: 5, [[0,1],[2,3],[3,4]], 0
//
//   airport | alreadyReached | added
//   --------|----------------|------
//   2       | false          | 0
//   3       | true           | 1
//   4       | true           | 1
//   0       | true           | 1
//   1       | true           | 1
//
//   answer: 1

// COMPARE
//   way                         time                    space   right when
//   Try every group             O(2^n * (n + routes))   O(n)    tiny inputs, checking answers
//   Last to finish goes first   O(n + routes)           O(n)    the default answer
//
// FOLLOW-UPS
//   AlgoExpert's version sorts the unreached airports by how many others they reach: O(n * (n + routes)).
//
// REMEMBER
//   Airports in a loop count as one. Only groups that nobody else reaches need a new route.

module.exports = { airportBrute, airportConnections };
