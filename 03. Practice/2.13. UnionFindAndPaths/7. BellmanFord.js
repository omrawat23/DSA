// Bellman-Ford (Medium)
//
// 1. IN PLAIN WORDS
//   Places 0 to n - 1 and one-way roads [from, to, cost]. Costs may be NEGATIVE. Return the cheapest cost
//   from start to every place (null = unreachable). If a loop reachable from start gets cheaper with
//   every lap, there is no answer: return [].
//
// 2. EXAMPLES
//   3, [[0, 1, 4], [0, 2, 5], [2, 1, -3]], 0  -> [0, 2, 5]
//   2, [[0, 1, 1], [1, 0, -2]], 0             -> []
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every path. Dijkstra is fast, but wrong here: a negative road can improve a finished place.
//
// 4. THE PROPERTY
//   A cheapest path has no loops, so it uses at most n - 1 roads. If every road gets a chance to improve
//   things in each of n - 1 rounds, all paths are covered. Still improving in round n? Endless loop.

// ---------------------------------------------------------------
// Helpers (used by several ways)
// ---------------------------------------------------------------
// Infinity becomes null in the answer
function toAnswer(costs) {
  const answer = [];

  for (const cost of costs) {
    if (cost === Infinity) {
      answer.push(null);
    } else {
      answer.push(cost);
    }
  }

  return answer;
}

// ---------------------------------------------------------------
// WAY 1 · Best cost with at most r roads
// time: O(n * roads)   space: O(n^2)
// ---------------------------------------------------------------
function bellmanTable(n, roads, start) {
  // table[r][place] = cheapest cost using at most r roads
  const first = new Array(n).fill(Infinity);
  first[start] = 0;
  const table = [first];

  for (let round = 1; round <= n; round++) {
    const row = [...table[round - 1]];

    for (const [from, to, cost] of roads) {
      row[to] = Math.min(row[to], table[round - 1][from] + cost);
    }

    table.push(row);
  }

  // One road more than any loop-free path still helps: an endless loop
  if (table[n].some((cost, place) => cost < table[n - 1][place])) {
    return [];
  }

  return toAnswer(table[n]);
}

// ---------------------------------------------------------------
// WAY 2 · One row, stop early (write this one)
// time: O(n * roads)   space: O(n)
// ---------------------------------------------------------------
function bellmanFord(n, roads, start) {
  const cost = new Array(n).fill(Infinity);
  cost[start] = 0;

  for (let round = 1; round <= n; round++) {
    let improved = false;

    for (const [from, to, price] of roads) {
      const throughFrom = cost[from] + price;

      if (throughFrom < cost[to]) {
        cost[to] = throughFrom;
        improved = true;
      }
    }
    //> round, cost, improved

    if (!improved) {
      break; // nothing changes any more
    }

    if (round === n) {
      return []; // still improving in round n
    }
  }

  return toAnswer(cost);
}

// DRY RUN of bellmanFord   (your own input: npm run dry bellman-ford ...)
//   input: 3, [[0,1,4],[0,2,5],[2,1,-3]], 0
//
//   round | cost      | improved
//   ------|-----------|---------
//   1     | [0, 2, 5] | true
//   2     | [0, 2, 5] | false
//
//   answer: [0, 2, 5]

// COMPARE
//   way                              time           space    right when
//   Best cost with at most r roads   O(n * roads)   O(n^2)   seeing why n - 1 rounds suffice
//   One row, stop early              O(n * roads)   O(n)     the default answer
//
// REMEMBER
//   n - 1 rounds over all roads. One round more is the test for a negative loop.

module.exports = { bellmanTable, bellmanFord };
