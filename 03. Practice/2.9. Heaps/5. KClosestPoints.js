// LeetCode 973 · K Closest Points to Origin (Medium)
// https://leetcode.com/problems/k-closest-points-to-origin/
//
// 1. IN PLAIN WORDS
//   Return the k points closest to (0, 0), in any order.
//
// 2. EXAMPLES
//   [[1, 3], [-2, 2]], 1  -> [[-2, 2]]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Sorting all points orders more than we need.
//
// 4. THE PROPERTY
//   Compare squared distances: the square root doesn't change the order. Keep the k best with the
//   WORST of them on top, ready to be thrown out.

// ---------------------------------------------------------------
// Helpers (used by several ways)
// ---------------------------------------------------------------
function squaredDistance(point) {
  return point[0] * point[0] + point[1] * point[1];
}

// ---------------------------------------------------------------
// WAY 1 · Sort
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function kClosestSort(points, k) {
  const copy = [...points];
  copy.sort((a, b) => squaredDistance(a) - squaredDistance(b));

  return copy.slice(0, k);
}

// ---------------------------------------------------------------
// WAY 2 · Max-heap of size k (write this one)
// time: O(n log k)   space: O(k)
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

function kClosest(points, k) {
  // The farthest of the kept points is on top
  const heap = new Heap((a, b) => squaredDistance(b) - squaredDistance(a));

  for (const point of points) {
    heap.push(point);

    if (heap.size() > k) {
      heap.pop();
    }
    //> point, distance: squaredDistance(point), kept: heap.items
  }

  return heap.items;
}

// DRY RUN of kClosest   (your own input: npm run dry 973 ...)
//   input: [[1,3],[-2,2]], 1
//
//   point   | distance | kept
//   --------|----------|----------
//   [1, 3]  | 10       | [[1, 3]]
//   [-2, 2] | 8        | [[-2, 2]]
//
//   answer: [[-2, 2]]

// COMPARE
//   way                  time         space   right when
//   Sort                 O(n log n)   O(n)    everyday code
//   Max-heap of size k   O(n log k)   O(k)    points keep streaming in
//
// FOLLOW-UPS
//   O(n) on average: quickselect, as in Kth Largest Element.
//
// REMEMBER
//   k SMALLEST -> MAX-heap of size k.

module.exports = { kClosestSort, kClosest };
