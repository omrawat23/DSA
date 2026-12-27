// LeetCode 332 · Reconstruct Itinerary (Hard)
// https://leetcode.com/problems/reconstruct-itinerary/
//
// 1. IN PLAIN WORDS
//   Use every ticket [from, to] exactly once, starting at "JFK". If several routes work, return the first
//   one in alphabetical order. A route always exists.
//
// 2. EXAMPLES
//   [JFK, KUL], [JFK, NRT], [NRT, JFK]  -> JFK, NRT, JFK, KUL
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying the tickets in alphabetical order and going back when stuck can take very long.
//
// 4. THE PROPERTY
//   Getting stuck is only possible at the airport where the route ENDS. So don't go back: write an
//   airport down when it has no tickets left, and the route appears from back to front.

// ---------------------------------------------------------------
// WAY 1 · Backtracking
// time: exponential at worst   space: O(tickets)
// ---------------------------------------------------------------
function itineraryBrute(tickets) {
  const sorted = [...tickets];
  sorted.sort((a, b) => a[1].localeCompare(b[1]));
  const used = new Array(sorted.length).fill(false);
  const route = ["JFK"];

  function fly() {
    if (route.length === sorted.length + 1) {
      return true;
    }

    const here = route[route.length - 1];

    for (let i = 0; i < sorted.length; i++) {
      if (used[i] || sorted[i][0] !== here) {
        continue;
      }

      used[i] = true;
      route.push(sorted[i][1]);

      if (fly()) {
        return true;
      }

      route.pop();
      used[i] = false;
    }

    return false;
  }

  fly();

  return route;
}

// ---------------------------------------------------------------
// WAY 2 · Write it down when stuck (Hierholzer) (write this one)
// time: O(t log t)   space: O(t)
// ---------------------------------------------------------------
// t = number of tickets.
function findItinerary(tickets) {
  // Step 1: destinations per airport, in REVERSE order, so pop() gives the first one
  const sorted = [...tickets];
  sorted.sort((a, b) => b[1].localeCompare(a[1]));
  const destinations = new Map();

  for (const [from, to] of sorted) {
    if (!destinations.has(from)) {
      destinations.set(from, []);
    }

    destinations.get(from).push(to);
  }

  // Step 2: fly on until stuck, then write the airport down
  const route = [];

  function visit(airport) {
    const next = destinations.get(airport) || [];

    while (next.length > 0) {
      visit(next.pop()); // the ticket is used up
    }

    route.push(airport);
    //> stuckAt: airport, routeBackwards: route
  }

  visit("JFK");

  // Step 3: it was written from the end
  route.reverse();

  return route;
}

// DRY RUN of findItinerary   (your own input: npm run dry 332 ...)
//   input: [["JFK","KUL"],["JFK","NRT"],["NRT","JFK"]]
//
//   stuckAt | routeBackwards
//   --------|---------------------
//   KUL     | [KUL]
//   JFK     | [KUL, JFK]
//   NRT     | [KUL, JFK, NRT]
//   JFK     | [KUL, JFK, NRT, JFK]
//
//   answer: [JFK, NRT, JFK, KUL]

// COMPARE
//   way                                     time                   space        right when
//   Backtracking                            exponential at worst   O(tickets)   say it first
//   Write it down when stuck (Hierholzer)   O(t log t)             O(t)         the default answer
//
// REMEMBER
//   Use every EDGE once (Euler path): add a place after all its edges are used, then reverse.

module.exports = { itineraryBrute, findItinerary };
