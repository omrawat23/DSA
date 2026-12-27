// LeetCode 1046 · Last Stone Weight (Easy)
// https://leetcode.com/problems/last-stone-weight/
//
// 1. IN PLAIN WORDS
//   Smash the two heaviest stones. Equal: both are gone. Otherwise the difference goes back. Return the
//   weight of the last stone, or 0.
//
// 2. EXAMPLES
//   [2, 7, 4, 1, 8, 1]  -> 1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Sorting again in every round.
//
// 4. THE PROPERTY
//   Each round needs only the two largest and puts back at most one -> max-heap.

// ---------------------------------------------------------------
// WAY 1 · Sort every round
// time: O(n^2 log n)   space: O(n)
// ---------------------------------------------------------------
function lastStoneSort(stones) {
  const rest = [...stones];

  while (rest.length > 1) {
    rest.sort((a, b) => a - b);
    const heaviest = rest.pop();
    const second = rest.pop();

    if (heaviest > second) {
      rest.push(heaviest - second);
    }
  }

  return rest[0] || 0;
}

// ---------------------------------------------------------------
// WAY 2 · Max-heap (write this one)
// time: O(n log n)   space: O(n)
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

function lastStoneWeight(stones) {
  const heap = new Heap((a, b) => b - a); // largest on top

  for (const stone of stones) {
    heap.push(stone);
  }

  while (heap.size() > 1) {
    const heaviest = heap.pop();
    const second = heap.pop();
    //> heaviest, second, putsBack: heaviest - second

    if (heaviest > second) {
      heap.push(heaviest - second);
    }
  }

  return heap.peek() || 0;
}

// DRY RUN of lastStoneWeight   (your own input: npm run dry 1046 ...)
//   input: [2,7,4,1,8,1]
//
//   heaviest | second | putsBack
//   ---------|--------|---------
//   8        | 7      | 1
//   4        | 2      | 2
//   2        | 1      | 1
//   1        | 1      | 0
//
//   answer: 1

// COMPARE
//   way                time           space   right when
//   Sort every round   O(n^2 log n)   O(n)    say it first
//   Max-heap           O(n log n)     O(n)    the default answer
//
// REMEMBER
//   "Take the biggest, put something back, repeat" -> heap.

module.exports = { lastStoneSort, lastStoneWeight };
