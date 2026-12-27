// LeetCode 295 · Continuous Median (Data Stream) (Hard)
// https://leetcode.com/problems/find-median-from-data-stream/
// On your AlgoExpert list: number 57
//
// 1. IN PLAIN WORDS
//   Numbers arrive one by one: addNum(num). findMedian() returns the middle number, or the
//   average of the two middle ones.
//
// 2. EXAMPLES
//   add 1, add 2: 1.5. add 3: 2
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Sorting again after every number, just to read the middle.
//
// 4. THE PROPERTY
//   The median only needs the numbers next to the middle. Keep the smaller half and the bigger
//   half apart. We need the LARGEST of the small half and the SMALLEST of the big half: two heaps.

// ---------------------------------------------------------------
// WAY 1 · Sort when asked
// time: findMedian O(n log n)   space: O(n)
// ---------------------------------------------------------------
class SortMedian {
  constructor() {
    this.nums = [];
  }

  addNum(num) {
    this.nums.push(num);
  }

  findMedian() {
    this.nums.sort((a, b) => a - b);
    const middle = Math.floor(this.nums.length / 2);

    if (this.nums.length % 2 === 1) {
      return this.nums[middle];
    }

    return (this.nums[middle - 1] + this.nums[middle]) / 2;
  }
}

// ---------------------------------------------------------------
// WAY 2 · Insert in place
// time: addNum O(n), findMedian O(1)   space: O(n)
// ---------------------------------------------------------------
class InsertMedian {
  constructor() {
    this.sorted = [];
  }

  addNum(num) {
    // Binary search finds the place in O(log n), but splice still shifts O(n)
    let low = 0;
    let high = this.sorted.length;

    while (low < high) {
      const middle = Math.floor((low + high) / 2);

      if (this.sorted[middle] < num) {
        low = middle + 1;
      } else {
        high = middle;
      }
    }

    this.sorted.splice(low, 0, num);
  }

  findMedian() {
    const middle = Math.floor(this.sorted.length / 2);

    if (this.sorted.length % 2 === 1) {
      return this.sorted[middle];
    }

    return (this.sorted[middle - 1] + this.sorted[middle]) / 2;
  }
}

// ---------------------------------------------------------------
// WAY 3 · Two heaps (write this one)
// time: addNum O(log n), findMedian O(1)   space: O(n)
// ---------------------------------------------------------------
// A min-heap. Storing negative numbers in it turns it into a max-heap.
class Heap {
  constructor() {
    this.items = [];
  }

  swap(i, j) {
    const temp = this.items[i];
    this.items[i] = this.items[j];
    this.items[j] = temp;
  }

  push(value) {
    this.items.push(value);
    let child = this.items.length - 1;

    while (child > 0) {
      const parent = Math.floor((child - 1) / 2);

      if (this.items[parent] <= this.items[child]) {
        return;
      }

      this.swap(parent, child);
      child = parent;
    }
  }

  pop() {
    const top = this.items[0];
    const last = this.items.pop();

    if (this.items.length > 0) {
      this.items[0] = last;
      let parent = 0;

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
          break;
        }

        this.swap(parent, smallest);
        parent = smallest;
      }
    }

    return top;
  }
}

class MedianFinder {
  constructor() {
    this.small = new Heap(); // the smaller half, negated, so the largest is on top
    this.big = new Heap(); // the bigger half, the smallest is on top
  }

  addNum(num) {
    // Step 1: pass it through "small", so the largest of the small half moves over
    this.small.push(-num);
    const largestSmall = -this.small.pop();
    this.big.push(largestSmall);

    // Step 2: small may hold one more than big, never the other way round
    if (this.big.items.length > this.small.items.length) {
      const smallestBig = this.big.pop();
      this.small.push(-smallestBig);
    }
    //> num, smallHalf: this.small.items.map((x) => -x), bigHalf: this.big.items
  }

  findMedian() {
    const largestSmall = -this.small.items[0];

    if (this.small.items.length > this.big.items.length) {
      return largestSmall;
    }

    return (largestSmall + this.big.items[0]) / 2;
  }
}

// DRY RUN of MedianFinder   (your own input: npm run dry 295 ...)
//   input: addNum(5), addNum(2), addNum(8), addNum(1)
//
//   num | smallHalf | bigHalf
//   ----|-----------|--------
//   5   | [5]       | []
//   2   | [2]       | [5]
//   8   | [5, 2]    | [8]
//   1   | [2, 1]    | [5, 8]

// COMPARE
//   way               time                               space   right when
//   Sort when asked   findMedian O(n log n)              O(n)    asked only once
//   Insert in place   addNum O(n), findMedian O(1)       O(n)    simple and often fast enough
//   Two heaps         addNum O(log n), findMedian O(1)   O(n)    the default answer
//
// REMEMBER
//   The middle of a stream = a max-heap for the lower half and a min-heap for the upper half.

module.exports = { SortMedian, InsertMedian, MedianFinder };
