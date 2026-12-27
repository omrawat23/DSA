// LeetCode 787 · Cheapest Flights Within K Stops (Medium)
// https://leetcode.com/problems/cheapest-flights-within-k-stops/
//
// 1. IN PLAIN WORDS
//   Flights are [from, to, price]. What's the cheapest way from start to end with at most k stops in
//   between? -1 if there is none.
//
// 2. EXAMPLES
//   3 cities, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0 to 2, k = 1  -> 200
//   the same with k = 0                                               -> 500
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every route with at most k + 1 flights.
//
// 4. THE PROPERTY
//   Bellman-Ford does exactly this: after round r we know the best price with at most r flights. So
//   stop after k + 1 rounds. Read last round's prices, or one round could use two flights.

// ---------------------------------------------------------------
// WAY 1 · Every route
// time: O(flights^(k + 1))   space: O(k)
// ---------------------------------------------------------------
function flightsBrute(n, flights, start, end, k) {
  function cheapest(city, flightsLeft) {
    if (city === end) {
      return 0;
    }

    if (flightsLeft === 0) {
      return Infinity;
    }

    let best = Infinity;

    for (const [from, to, price] of flights) {
      if (from === city) {
        best = Math.min(best, price + cheapest(to, flightsLeft - 1));
      }
    }

    return best;
  }

  const best = cheapest(start, k + 1);

  if (best === Infinity) {
    return -1;
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · k + 1 rounds (write this one)
// time: O(k * flights)   space: O(n)
// ---------------------------------------------------------------
function findCheapestPrice(n, flights, start, end, k) {
  let price = new Array(n).fill(Infinity);
  price[start] = 0;

  // k stops = k + 1 flights
  for (let flight = 1; flight <= k + 1; flight++) {
    const next = [...price]; // read the old prices, write the new ones

    for (const [from, to, cost] of flights) {
      next[to] = Math.min(next[to], price[from] + cost);
    }

    price = next;
    //> flightsUsed: flight, price
  }

  if (price[end] === Infinity) {
    return -1;
  }

  return price[end];
}

// DRY RUN of findCheapestPrice   (your own input: npm run dry 787 ...)
//   input: 3, [[0,1,100],[1,2,100],[0,2,500]], 0, 2, 1
//
//   flightsUsed | price
//   ------------|--------------
//   1           | [0, 100, 500]
//   2           | [0, 100, 200]
//
//   answer: 200

// COMPARE
//   way            time                 space   right when
//   Every route    O(flights^(k + 1))   O(k)    say it first
//   k + 1 rounds   O(k * flights)       O(n)    the default answer
//
// REMEMBER
//   "At most k edges" -> Bellman-Ford, k rounds, with a copy per round.

module.exports = { flightsBrute, findCheapestPrice };
