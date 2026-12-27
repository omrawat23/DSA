// LeetCode 743 · Network Delay Time (Dijkstra) (Medium)
// https://leetcode.com/problems/network-delay-time/
//
// 1. IN PLAIN WORDS
//   Places 1 to n and one-way roads [from, to, time]. A signal starts at k. When has everyone received
//   it? -1 if someone never does.
//
// 2. EXAMPLES
//   [[2, 1, 1], [2, 3, 1], [3, 4, 1]], n = 4, k = 2  -> 2
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Going over all the roads again and again until no time improves.
//
// 4. THE PROPERTY
//   No time is negative. So the unfinished place with the SMALLEST known time is final: any other way to
//   it would go through a place that is already further away. Finish places in that order.

// ---------------------------------------------------------------
// WAY 1 · Repeat over all roads (Bellman-Ford)
// time: O(n * roads)   space: O(n)
// ---------------------------------------------------------------
function delayBellman(roads, n, k) {
  const time = new Array(n + 1).fill(Infinity);
  time[k] = 0;

  for (let round = 1; round < n; round++) {
    for (const [from, to, cost] of roads) {
      time[to] = Math.min(time[to], time[from] + cost);
    }
  }

  const last = Math.max(...time.slice(1));

  if (last === Infinity) {
    return -1;
  }

  return last;
}

// ---------------------------------------------------------------
// WAY 2 · Dijkstra with a heap (write this one)
// time: O((n + roads) log roads)   space: O(n + roads)
// ---------------------------------------------------------------
// The item that compare puts first is always on top (see 2.9. Heaps/1. MinHeap.js)
class Heap {
  constructor(compare) {
    this.compare = compare;
    this.items = [];
  }

  size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  swap(i, j) {
    const temp = this.items[i];
    this.items[i] = this.items[j];
    this.items[j] = temp;
  }

  push(item) {
    this.items.push(item);
    let child = this.items.length - 1;

    while (child > 0) {
      const parent = Math.floor((child - 1) / 2);

      if (this.compare(this.items[parent], this.items[child]) <= 0) {
        return;
      }

      this.swap(parent, child);
      child = parent;
    }
  }

  pop() {
    const top = this.items[0];
    const last = this.items.pop();

    if (this.items.length === 0) {
      return top;
    }

    this.items[0] = last;
    let parent = 0;

    while (true) {
      const left = 2 * parent + 1;
      const right = 2 * parent + 2;
      let first = parent;

      if (left < this.items.length && this.compare(this.items[left], this.items[first]) < 0) {
        first = left;
      }

      if (right < this.items.length && this.compare(this.items[right], this.items[first]) < 0) {
        first = right;
      }

      if (first === parent) {
        return top;
      }

      this.swap(parent, first);
      parent = first;
    }
  }
}

function networkDelay(roads, n, k) {
  const roadsFrom = new Map();

  for (let place = 1; place <= n; place++) {
    roadsFrom.set(place, []);
  }

  for (const [from, to, cost] of roads) {
    roadsFrom.get(from).push([to, cost]);
  }

  const finalTime = new Map(); // places that are finished
  const heap = new Heap((a, b) => a.time - b.time);
  heap.push({ place: k, time: 0 });

  while (heap.size() > 0) {
    // Step 1: the closest place so far
    const { place, time } = heap.pop();

    if (finalTime.has(place)) {
      continue; // an older, slower entry
    }

    finalTime.set(place, time);
    //> finishes: place, time, finished: finalTime

    // Step 2: offer its neighbours a way through this place
    for (const [to, cost] of roadsFrom.get(place)) {
      if (!finalTime.has(to)) {
        heap.push({ place: to, time: time + cost });
      }
    }
  }

  if (finalTime.size < n) {
    return -1;
  }

  // Places were finished in rising order, but max is easier to trust
  return Math.max(...finalTime.values());
}

// DRY RUN of networkDelay   (your own input: npm run dry 743 ...)
//   input: [[2,1,1],[2,3,1],[3,4,1]], 4, 2
//
//   finishes | time | finished
//   ---------|------|---------------------
//   2        | 0    | {2→0}
//   1        | 1    | {2→0, 1→1}
//   3        | 1    | {2→0, 1→1, 3→1}
//   4        | 2    | {2→0, 1→1, 3→1, 4→2}
//
//   answer: 2

// COMPARE
//   way                                    time                       space          right when
//   Repeat over all roads (Bellman-Ford)   O(n * roads)               O(n)           times may be negative
//   Dijkstra with a heap                   O((n + roads) log roads)   O(n + roads)   the default answer
//
// REMEMBER
//   Shortest path with costs >= 0 -> Dijkstra. All costs equal -> BFS. Negative costs -> Bellman-Ford.

module.exports = { delayBellman, networkDelay };
