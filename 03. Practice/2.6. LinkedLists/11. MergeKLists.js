// LeetCode 23 · Merge K Sorted Lists (Hard)
// https://leetcode.com/problems/merge-k-sorted-lists/
//
// 1. IN PLAIN WORDS
//   Join k sorted lists into one sorted list.
//
// 2. EXAMPLES
//   [1 -> 4 -> 5], [1 -> 3 -> 4], [2 -> 6]  gives  1 -> 1 -> 2 -> 3 -> 4 -> 4 -> 5 -> 6
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Looking at all k fronts to choose each of the n nodes: O(n * k).
//
// 4. THE PROPERTY
//   Only one front changes per step, so remember the others: a heap gives the smallest in log k.
//   Or merge in pairs like merge sort: k lists become one in log k rounds.

// ---------------------------------------------------------------
// WAY 1 · Look at every front
// time: O(n * k)   space: O(1)
// ---------------------------------------------------------------
// n = nodes in all lists together.
function mergeKBrute(heads) {
  const fronts = [...heads];
  const dummy = { value: null, next: null };
  let tail = dummy;

  while (true) {
    let smallest = -1;

    for (let i = 0; i < fronts.length; i++) {
      if (fronts[i] === null) {
        continue;
      }

      if (smallest === -1 || fronts[i].value < fronts[smallest].value) {
        smallest = i;
      }
    }

    if (smallest === -1) {
      return dummy.next; // all lists are empty
    }

    tail.next = fronts[smallest];
    tail = tail.next;
    fronts[smallest] = fronts[smallest].next;
  }
}

// ---------------------------------------------------------------
// WAY 2 · Heap of fronts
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

function mergeKHeap(heads) {
  const heap = new Heap((a, b) => a.value - b.value);

  for (const head of heads) {
    if (head !== null) {
      heap.push(head);
    }
  }

  const dummy = { value: null, next: null };
  let tail = dummy;

  while (heap.size() > 0) {
    const node = heap.pop();
    tail.next = node;
    tail = node;

    if (node.next !== null) {
      heap.push(node.next); // the next one of the same list
    }
  }

  return dummy.next;
}

// ---------------------------------------------------------------
// WAY 3 · Merge in pairs (write this one)
// time: O(n log k)   space: O(k)
// ---------------------------------------------------------------
function mergeTwo(a, b) {
  const dummy = { value: null, next: null };
  let tail = dummy;

  while (a !== null && b !== null) {
    if (a.value <= b.value) {
      tail.next = a;
      a = a.next;
    } else {
      tail.next = b;
      b = b.next;
    }

    tail = tail.next;
  }

  tail.next = a || b; // the leftovers
  return dummy.next;
}

function mergeKLists(heads) {
  if (heads.length === 0) {
    return null;
  }

  let lists = heads;

  while (lists.length > 1) {
    const next = [];

    for (let i = 0; i < lists.length; i += 2) {
      const partner = lists[i + 1] || null;
      next.push(mergeTwo(lists[i], partner));
    }
    //> listsBefore: lists.length, listsAfter: next.length

    lists = next;
  }

  return lists[0];
}

// DRY RUN of mergeKLists   (your own input: npm run dry 23 ...)
//   input: [[1,4,5],[1,3,4],[2,6]]
//
//   listsBefore | listsAfter
//   ------------|-----------
//   3           | 2
//   2           | 1
//
//   answer: [1, 1, 2, 3, 4, 4, 5, 6]

// COMPARE
//   way                   time         space   right when
//   Look at every front   O(n * k)     O(1)    say it first
//   Heap of fronts        O(n log k)   O(k)    the lists arrive as streams
//   Merge in pairs        O(n log k)   O(k)    the default answer
//
// REMEMBER
//   Merge neighbours: every node is touched once per round, and there are log k rounds.

module.exports = { mergeKBrute, mergeKHeap, mergeKLists };
