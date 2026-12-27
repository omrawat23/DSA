// Topological Sort (Hard)
// On your AlgoExpert list: number 55
//
// 1. IN PLAIN WORDS
//   There are n jobs, 0 to n - 1. A pair [a, b] means a must come before b. Return an order that
//   respects every pair, or [] if that's impossible.
//
// 2. EXAMPLES
//   4, [[0, 1], [0, 2], [1, 3], [2, 3]]  -> [0, 1, 2, 3] (or 0, 2, 1, 3)
//   2, [[0, 1], [1, 0]]                  -> []   they wait for each other
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Repeatedly scanning all jobs for one that is ready re-checks every pair each time.
//
// 4. THE PROPERTY
//   A job is ready when nothing is left before it. Finishing it changes only the jobs right
//   after it. Keep a count per job of what it still waits for, and update just those.

// ---------------------------------------------------------------
// WAY 1 · Scan for a ready job
// time: O(n^3 * pairs)   space: O(n)
// ---------------------------------------------------------------
function topoBrute(n, pairs) {
  const order = [];

  while (order.length < n) {
    let ready = -1;

    for (let job = 0; job < n; job++) {
      const isBlocked = pairs.some(([a, b]) => b === job && !order.includes(a));

      if (!order.includes(job) && !isBlocked) {
        ready = job;
        break;
      }
    }

    if (ready === -1) {
      return []; // everyone left is waiting for someone: a cycle
    }

    order.push(ready);
  }

  return order;
}

// ---------------------------------------------------------------
// WAY 2 · Count what's still before you (Kahn) (write this one)
// time: O(n + pairs)   space: O(n + pairs)
// ---------------------------------------------------------------
function topologicalSort(n, pairs) {
  // Step 1: who comes after each job, and how many come before it
  const after = [];
  const waitingFor = new Array(n).fill(0);

  for (let job = 0; job < n; job++) {
    after.push([]);
  }

  for (const [a, b] of pairs) {
    after[a].push(b);
    waitingFor[b]++;
  }

  // Step 2: start with the jobs that wait for nobody
  const order = [];

  for (let job = 0; job < n; job++) {
    if (waitingFor[job] === 0) {
      order.push(job);
    }
  }

  // Step 3: "order" is also the queue. Finishing a job may free others
  for (let head = 0; head < order.length; head++) {
    //> finishes: order[head], waitingFor, orderSoFar: order
    for (const next of after[order[head]]) {
      waitingFor[next]--;

      if (waitingFor[next] === 0) {
        order.push(next);
      }
    }
  }

  // Step 4: jobs in a cycle never became free
  if (order.length < n) {
    return [];
  }

  return order;
}

// DRY RUN of topologicalSort   (your own input: npm run dry topological-sort ...)
//   input: 4, [[0,1],[0,2],[1,3],[2,3]]
//
//   finishes | waitingFor   | orderSoFar
//   ---------|--------------|-------------
//   0        | [0, 1, 1, 2] | [0]
//   1        | [0, 0, 0, 2] | [0, 1, 2]
//   2        | [0, 0, 0, 1] | [0, 1, 2]
//   3        | [0, 0, 0, 0] | [0, 1, 2, 3]
//
//   answer: [0, 1, 2, 3]

// ---------------------------------------------------------------
// WAY 3 · Depth-first, reversed
// time: O(n + pairs)   space: O(n + pairs)
// ---------------------------------------------------------------
// A job is finished only after everything behind it is finished.
// So the finishing order, reversed, is a valid order.
function topoDfs(n, pairs) {
  const after = [];

  for (let job = 0; job < n; job++) {
    after.push([]);
  }

  for (const [a, b] of pairs) {
    after[a].push(b);
  }

  const state = new Array(n).fill("new");
  const finished = [];

  // Returns false if it runs into a cycle
  function visit(job) {
    if (state[job] === "done") {
      return true;
    }

    if (state[job] === "active") {
      return false; // we came back to a job that is still open
    }

    state[job] = "active";

    for (const next of after[job]) {
      if (!visit(next)) {
        return false;
      }
    }

    state[job] = "done";
    finished.push(job);

    return true;
  }

  for (let job = 0; job < n; job++) {
    if (!visit(job)) {
      return [];
    }
  }

  finished.reverse();

  return finished;
}

// COMPARE
//   way                                    time             space          right when
//   Scan for a ready job                   O(n^3 * pairs)   O(n)           say it first
//   Count what's still before you (Kahn)   O(n + pairs)     O(n + pairs)   the default answer
//   Depth-first, reversed                  O(n + pairs)     O(n + pairs)   you already have a DFS
//
// FOLLOW-UPS
//   LeetCode versions: Course Schedule (207, 210).
//
// REMEMBER
//   Count the incoming links, take the zeros, reduce their neighbours. Leftovers mean a cycle.

module.exports = { topoBrute, topologicalSort, topoDfs };
