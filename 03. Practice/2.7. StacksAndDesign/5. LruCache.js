// LeetCode 146 · LRU Cache (Hard)
// https://leetcode.com/problems/lru-cache/
// On your AlgoExpert list: number 80
//
// 1. IN PLAIN WORDS
//   A cache that holds at most "capacity" keys. get(key) returns the value or -1. put(key, value)
//   stores it. When it's full, throw out the key that was used longest ago.
//   Both must be O(1). get counts as using a key.
//
// 2. EXAMPLES
//   capacity 2: put(1, 1), put(2, 2), get(1) -> 1, put(3, 3) throws out 2, get(2) -> -1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Keeping a "last used" time per key means scanning all keys to find the oldest.
//
// 4. THE PROPERTY
//   Two needs: find a key fast (Map), and keep an order in which any item can move to the
//   front fast (doubly linked list). The Map can point straight at the list's nodes.

// ---------------------------------------------------------------
// WAY 1 · Timestamps
// time: put O(n) when full   space: O(n)
// ---------------------------------------------------------------
class TimestampCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.items = new Map(); // key -> { value, usedAt }
    this.clock = 0;
  }

  get(key) {
    if (!this.items.has(key)) {
      return -1;
    }

    const item = this.items.get(key);
    this.clock++;
    item.usedAt = this.clock;

    return item.value;
  }

  put(key, value) {
    if (!this.items.has(key) && this.items.size === this.capacity) {
      let oldestKey = null;
      let oldestTime = Infinity;

      // The slow part: look at everyone
      for (const [candidate, item] of this.items) {
        if (item.usedAt < oldestTime) {
          oldestTime = item.usedAt;
          oldestKey = candidate;
        }
      }

      this.items.delete(oldestKey);
    }

    this.clock++;
    this.items.set(key, { value: value, usedAt: this.clock });
  }
}

// ---------------------------------------------------------------
// WAY 2 · Map + doubly linked list (write this one)
// time: O(1)   space: O(n)
// ---------------------------------------------------------------
class LruCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.nodeOf = new Map(); // key -> node

    // Newest is right after head, oldest is right before tail
    this.head = {};
    this.tail = {};
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  unlink(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  linkAsNewest(node) {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
  }

  get(key) {
    if (!this.nodeOf.has(key)) {
      return -1;
    }

    // Using a key makes it the newest
    const node = this.nodeOf.get(key);
    this.unlink(node);
    this.linkAsNewest(node);

    return node.value;
  }

  put(key, value) {
    if (this.nodeOf.has(key)) {
      this.unlink(this.nodeOf.get(key)); // replaced below
    } else if (this.nodeOf.size === this.capacity) {
      const oldest = this.tail.prev;
      this.unlink(oldest);
      this.nodeOf.delete(oldest.key); // this is why a node stores its key
    }

    const node = { key: key, value: value };
    this.linkAsNewest(node);
    this.nodeOf.set(key, node);
    //> put: key, keysInCache: [...this.nodeOf.keys()], oldest: this.tail.prev.key
  }
}

// DRY RUN of LruCache   (your own input: npm run dry 146 ...)
//   input: start with 2, then put(1, 1), put(2, 2), get(1), put(3, 3), get(2), put(4, 4), get(1),
//          get(3), get(4)
//
//   put | keysInCache | oldest
//   ----|-------------|-------
//   1   | [1]         | 1
//   2   | [1, 2]      | 1
//   3   | [1, 3]      | 1
//   4   | [3, 4]      | 3

// ---------------------------------------------------------------
// WAY 3 · Map alone (JavaScript only)
// time: O(1)   space: O(n)
// ---------------------------------------------------------------
// A JS Map remembers insertion order. Delete and set again = move to the newest place.
class MapCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.items = new Map();
  }

  get(key) {
    if (!this.items.has(key)) {
      return -1;
    }

    const value = this.items.get(key);
    this.items.delete(key);
    this.items.set(key, value);

    return value;
  }

  put(key, value) {
    this.items.delete(key); // no error if it's missing

    if (this.items.size === this.capacity) {
      const oldestKey = this.items.keys().next().value; // the first key
      this.items.delete(oldestKey);
    }

    this.items.set(key, value);
  }
}

// COMPARE
//   way                           time                 space   right when
//   Timestamps                    put O(n) when full   O(n)    small caches
//   Map + doubly linked list      O(1)                 O(n)    the interview answer
//   Map alone (JavaScript only)   O(1)                 O(n)    real JS code
//
// REMEMBER
//   Fast lookup + fast reordering = Map pointing into a doubly linked list.

module.exports = { TimestampCache, LruCache, MapCache };
