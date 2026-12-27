// Min Heap Construction (Medium)
// On your AlgoExpert list: number 31
//
// 1. IN PLAIN WORDS
//   Build a structure with insert(value), peek() and remove(). peek shows the smallest, remove takes
//   it out and returns it. It starts from a list. Both are undefined when it's empty.
//
// 2. EXAMPLES
//   from [5, 3, 8], insert(1): remove -> 1, remove -> 3
//
// 3. WHY THE FIRST IDEA IS SLOW
//   A sorted array makes the smallest easy to find, but each insert shifts items: O(n).
//
// 4. THE PROPERTY
//   We never need the full order, only the smallest. A weaker rule is enough: every parent is
//   no bigger than its children. Repairing that touches one path: log n steps.
//   No node objects needed: the children of index i are at 2i + 1 and 2i + 2.

// ---------------------------------------------------------------
// WAY 1 · Sorted array
// time: insert O(n log n)   space: O(n)
// ---------------------------------------------------------------
class SortedQueue {
  constructor(values) {
    this.items = [...values];
    this.items.sort((a, b) => b - a); // the smallest is last, so pop is O(1)
  }

  insert(value) {
    this.items.push(value);
    this.items.sort((a, b) => b - a);
  }

  peek() {
    return this.items[this.items.length - 1];
  }

  remove() {
    return this.items.pop();
  }
}

// ---------------------------------------------------------------
// WAY 2 · Heap (write this one)
// time: insert, remove O(log n), build O(n)   space: O(n)
// ---------------------------------------------------------------
class MinHeap {
  constructor(values) {
    this.items = [...values];

    // Repair from the last parent back to the top. O(n) in total, because most
    // nodes are near the bottom and can't sink far
    const lastParent = Math.floor(this.items.length / 2) - 1;

    for (let i = lastParent; i >= 0; i--) {
      this.sink(i);
    }
  }

  swap(i, j) {
    const temp = this.items[i];
    this.items[i] = this.items[j];
    this.items[j] = temp;
  }

  // Too small for its place: move up
  rise(index) {
    let child = index;

    while (child > 0) {
      const parent = Math.floor((child - 1) / 2);

      if (this.items[parent] <= this.items[child]) {
        return;
      }

      this.swap(parent, child);
      child = parent;
    }
  }

  // Too big for its place: move down
  sink(index) {
    let parent = index;

    while (true) {
      const left = 2 * parent + 1;
      const right = 2 * parent + 2;
      let smallest = parent;

      if (left < this.items.length && this.items[left] < this.items[smallest]) {
        smallest = left;
      }

      if (right < this.items.length && this.items[right] < this.items[smallest]) {
        smallest = right;
      }

      if (smallest === parent) {
        return;
      }

      this.swap(parent, smallest);
      parent = smallest;
    }
  }

  insert(value) {
    this.items.push(value); // the only free place is at the end
    this.rise(this.items.length - 1);
    //> action: `insert ${value}`, heap: this.items
  }

  peek() {
    return this.items[0];
  }

  remove() {
    if (this.items.length === 0) {
      return undefined;
    }

    const smallest = this.items[0];
    const last = this.items.pop();

    // Move the last item to the top, then let it sink
    if (this.items.length > 0) {
      this.items[0] = last;
      this.sink(0);
    }
    //> action: `remove ${smallest}`, heap: this.items

    return smallest;
  }
}

// DRY RUN of MinHeap   (your own input: npm run dry min-heap ...)
//   input: start with [5,3,8], then insert(1), remove(), peek(), remove(), remove(), remove(), remove()
//
//   action   | heap
//   ---------|-------------
//   insert 1 | [1, 3, 8, 5]
//   remove 1 | [3, 5, 8]
//   remove 3 | [5, 8]
//   remove 5 | [8]
//   remove 8 | []

// COMPARE
//   way            time                                  space   right when
//   Sorted array   insert O(n log n)                     O(n)    few inserts
//   Heap           insert, remove O(log n), build O(n)   O(n)    the default answer
//
// REMEMBER
//   Insert at the end and rise. Remove the top, move the last one up, and sink.

module.exports = { SortedQueue, MinHeap };
