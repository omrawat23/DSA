// LeetCode 778 · Swim in Rising Water (Hard)
// https://leetcode.com/problems/swim-in-rising-water/
//
// 1. IN PLAIN WORDS
//   At time t you can stand on all cells with a height of at most t. When can you first swim from the
//   top left to the bottom right cell of an n x n grid?
//
// 2. EXAMPLES
//   [[0, 2], [1, 3]]  -> 3
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying t = 0, 1, 2... with a full search each time.
//
// 4. THE PROPERTY
//   The cost of a route is its HIGHEST cell. Dijkstra works with that as well: always go on from the
//   route whose highest cell is lowest. Or use that "t is late enough" flips once: binary search.

// ---------------------------------------------------------------
// WAY 1 · Binary search the time
// time: O(n^2 log n)   space: O(n^2)
// ---------------------------------------------------------------
function swimSearch(grid) {
  const n = grid.length;

  function canSwim(time) {
    if (grid[0][0] > time) {
      return false;
    }

    const visited = new Set(["0,0"]);
    const queue = [[0, 0]];

    for (const [row, col] of queue) {
      for (const [nextRow, nextCol] of [[row + 1, col], [row - 1, col], [row, col + 1], [row, col - 1]]) {
        const isInside = nextRow >= 0 && nextCol >= 0 && nextRow < n && nextCol < n;
        const key = `${nextRow},${nextCol}`;

        if (isInside && grid[nextRow][nextCol] <= time && !visited.has(key)) {
          visited.add(key);
          queue.push([nextRow, nextCol]);
        }
      }
    }

    return visited.has(`${n - 1},${n - 1}`);
  }

  let low = 0;
  let high = n * n - 1;

  while (low < high) {
    const middle = Math.floor((low + high) / 2);

    if (canSwim(middle)) {
      high = middle;
    } else {
      low = middle + 1;
    }
  }

  return low;
}

// ---------------------------------------------------------------
// WAY 2 · Dijkstra on the highest cell (write this one)
// time: O(n^2 log n)   space: O(n^2)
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

function swimInWater(grid) {
  const n = grid.length;
  const heap = new Heap((a, b) => a.time - b.time);
  const visited = new Set(["0,0"]);
  heap.push({ row: 0, col: 0, time: grid[0][0] });

  while (true) {
    const { row, col, time } = heap.pop();
    //> cell: [row, col], height: grid[row][col], time

    if (row === n - 1 && col === n - 1) {
      return time;
    }

    for (const [nextRow, nextCol] of [[row + 1, col], [row - 1, col], [row, col + 1], [row, col - 1]]) {
      const isInside = nextRow >= 0 && nextCol >= 0 && nextRow < n && nextCol < n;
      const key = `${nextRow},${nextCol}`;

      if (isInside && !visited.has(key)) {
        visited.add(key);

        // max, not +: only the highest cell so far counts
        heap.push({ row: nextRow, col: nextCol, time: Math.max(time, grid[nextRow][nextCol]) });
      }
    }
  }
}

// DRY RUN of swimInWater   (your own input: npm run dry 778 ...)
//   input: [[0,2],[1,3]]
//
//   cell   | height | time
//   -------|--------|-----
//   [0, 0] | 0      | 0
//   [1, 0] | 1      | 1
//   [0, 1] | 2      | 2
//   [1, 1] | 3      | 3
//
//   answer: 3

// COMPARE
//   way                            time           space    right when
//   Binary search the time         O(n^2 log n)   O(n^2)   easy to explain
//   Dijkstra on the highest cell   O(n^2 log n)   O(n^2)   the default answer
//
// REMEMBER
//   Dijkstra works for any cost that never goes down along a path.

module.exports = { swimSearch, swimInWater };
