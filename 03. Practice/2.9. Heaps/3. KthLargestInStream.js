// LeetCode 703 · Kth Largest Element in a Stream (Easy)
// https://leetcode.com/problems/kth-largest-element-in-a-stream/
//
// 1. IN PLAIN WORDS
//   Start with k and a list. add(num) adds a number and returns the kth largest so far.
//
// 2. EXAMPLES
//   k = 3, [4, 5, 8, 2]: add(3) -> 4, add(5) -> 5, add(10) -> 5
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Sorting everything again after each number.
//
// 4. THE PROPERTY
//   Numbers that fell out of the top k can never come back. Keep only k numbers, and the one we need
//   is the smallest of them -> a min-heap of size k.

// ---------------------------------------------------------------
// WAY 1 · Sort every time
// time: add O(n log n)   space: O(n)
// ---------------------------------------------------------------
class KthLargestSort {
  constructor(k, nums) {
    this.k = k;
    this.nums = [...nums];
  }

  add(num) {
    this.nums.push(num);
    this.nums.sort((a, b) => b - a);

    return this.nums[this.k - 1];
  }
}

// ---------------------------------------------------------------
// WAY 2 · Min-heap of size k (write this one)
// time: add O(log k)   space: O(k)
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

class KthLargest {
  constructor(k, nums) {
    this.k = k;
    this.heap = new Heap((a, b) => a - b); // smallest on top

    for (const num of nums) {
      this.add(num);
    }
  }

  add(num) {
    this.heap.push(num);

    // Too many: the smallest one is out for good
    if (this.heap.size() > this.k) {
      this.heap.pop();
    }
    //> added: num, topK: this.heap.items

    return this.heap.peek();
  }
}

// DRY RUN of KthLargest   (your own input: npm run dry 703 ...)
//   input: start with 3, [4,5,8,2], then add(3), add(5), add(10), add(9), add(4)
//
//   added | topK
//   ------|-----------
//   4     | [4]
//   5     | [4, 5]
//   8     | [4, 5, 8]
//   2     | [4, 5, 8]
//   3     | [4, 5, 8]
//   5     | [5, 5, 8]
//   10    | [5, 10, 8]
//   9     | [8, 9, 10]
//   4     | [8, 9, 10]

// COMPARE
//   way                  time             space   right when
//   Sort every time      add O(n log n)   O(n)    say it first
//   Min-heap of size k   add O(log k)     O(k)    the default answer
//
// REMEMBER
//   k LARGEST -> MIN-heap. Its top is the weakest member of the club.

module.exports = { KthLargestSort, KthLargest };
