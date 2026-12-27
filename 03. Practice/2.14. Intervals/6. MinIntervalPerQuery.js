// LeetCode 1851 · Minimum Interval to Include Each Query (Hard)
// https://leetcode.com/problems/minimum-interval-to-include-each-query/
//
// 1. IN PLAIN WORDS
//   For each query, return the size (end - start + 1) of the smallest interval that contains it, or -1.
//
// 2. EXAMPLES
//   [[1, 4], [2, 4], [3, 6], [4, 4]], [2, 3, 4, 5]  -> [3, 3, 1, 4]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Checking every interval for every query.
//
// 4. THE PROPERTY
//   Answer the queries in rising order. Then intervals only have to be added once, when they start, and
//   an expired one can be thrown away for good. A heap keeps the smallest on top.

// ---------------------------------------------------------------
// WAY 1 · Every interval for every query
// time: O(n * q)   space: O(1)
// ---------------------------------------------------------------
function minIntervalBrute(intervals, queries) {
  const result = [];

  for (const query of queries) {
    let best = Infinity;

    for (const [start, end] of intervals) {
      if (start <= query && query <= end) {
        best = Math.min(best, end - start + 1);
      }
    }

    if (best === Infinity) {
      best = -1;
    }

    result.push(best);
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Sorted queries + heap (write this one)
// time: O(n log n + q log q)   space: O(n + q)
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

function minInterval(intervals, queries) {
  const sorted = [...intervals];
  sorted.sort((a, b) => a[0] - b[0]);

  // Sort the queries, but remember where each answer belongs
  const order = queries.map((query, index) => ({ query: query, index: index }));
  order.sort((a, b) => a.query - b.query);

  const heap = new Heap((a, b) => a.size - b.size);
  const result = new Array(queries.length).fill(-1);
  let next = 0;

  for (const { query, index } of order) {
    // Step 1: add every interval that has started
    while (next < sorted.length && sorted[next][0] <= query) {
      const [start, end] = sorted[next];
      heap.push({ size: end - start + 1, end: end });
      next++;
    }

    // Step 2: drop the smallest ones while they are over. They can't help later queries
    while (heap.size() > 0 && heap.peek().end < query) {
      heap.pop();
    }

    // Step 3: the top contains the query and is the smallest
    if (heap.size() > 0) {
      result[index] = heap.peek().size;
    }
    //> query, answer: result[index], waiting: heap.size()
  }

  return result;
}

// DRY RUN of minInterval   (your own input: npm run dry 1851 ...)
//   input: [[1,4],[2,4],[3,6],[4,4]], [2,3,4,5]
//
//   query | answer | waiting
//   ------|--------|--------
//   2     | 3      | 2
//   3     | 3      | 3
//   4     | 1      | 4
//   5     | 4      | 2
//
//   answer: [3, 3, 1, 4]

// COMPARE
//   way                              time                   space      right when
//   Every interval for every query   O(n * q)               O(1)       say it first
//   Sorted queries + heap            O(n log n + q log q)   O(n + q)   the default answer
//
// REMEMBER
//   The order of the questions is your choice. Sorted questions often need only one pass.

module.exports = { minIntervalBrute, minInterval };
