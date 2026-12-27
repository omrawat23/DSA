// LeetCode 706 · Hash Table From Scratch (Easy)
// https://leetcode.com/problems/design-hashmap/
//
// 1. IN PLAIN WORDS
//   Build put(key, value), get(key) and remove(key) without a Map. Keys are whole numbers >= 0.
//   get returns -1 if the key is missing.
//
// 2. EXAMPLES
//   put(1, 1), put(1, 5), get(1) -> 5
//
// 3. WHY THE FIRST IDEA IS SLOW
//   A list of [key, value] pairs has to be searched from the start every time.
//
// 4. THE PROPERTY
//   Compute WHERE a key belongs from the key itself: key % size. Now only one short bucket is
//   searched. This is the trick that makes every Map lookup O(1).
//
// FROM YOUR NOTION
//   your set() always pushed a new pair, so setting the same key twice kept both, and get()
//   returned the OLD value. put() must look for the key first. Your string hash is below.

// ---------------------------------------------------------------
// WAY 1 · List of pairs
// time: O(n) each   space: O(n)
// ---------------------------------------------------------------
class PairList {
  constructor() {
    this.pairs = [];
  }

  put(key, value) {
    for (const pair of this.pairs) {
      if (pair[0] === key) {
        pair[1] = value;
        return;
      }
    }

    this.pairs.push([key, value]);
  }

  get(key) {
    for (const pair of this.pairs) {
      if (pair[0] === key) {
        return pair[1];
      }
    }

    return -1;
  }

  remove(key) {
    this.pairs = this.pairs.filter((pair) => pair[0] !== key);
  }
}

// ---------------------------------------------------------------
// WAY 2 · Buckets that grow (write this one)
// time: O(1) average each   space: O(n)
// ---------------------------------------------------------------
class HashTable {
  constructor() {
    this.size = 0;
    this.buckets = this.makeBuckets(8);
  }

  makeBuckets(count) {
    const buckets = [];

    for (let i = 0; i < count; i++) {
      buckets.push([]); // two keys may land in the same place, so each place is a list
    }

    return buckets;
  }

  bucketFor(key) {
    const position = key % this.buckets.length;
    return this.buckets[position];
  }

  put(key, value) {
    const bucket = this.bucketFor(key);

    // Step 1: the key exists? Replace its value
    for (const pair of bucket) {
      if (pair[0] === key) {
        pair[1] = value;
        return;
      }
    }

    // Step 2: a new key
    bucket.push([key, value]);
    this.size++;
    //> key, position: key % this.buckets.length, bucket, size: this.size

    // Step 3: keep buckets short. Without this, lookups slowly become O(n)
    if (this.size > this.buckets.length) {
      this.grow();
    }
  }

  grow() {
    const oldBuckets = this.buckets;
    this.buckets = this.makeBuckets(oldBuckets.length * 2);

    // Positions depend on the number of buckets, so every pair moves house
    for (const bucket of oldBuckets) {
      for (const pair of bucket) {
        this.bucketFor(pair[0]).push(pair);
      }
    }
  }

  get(key) {
    for (const pair of this.bucketFor(key)) {
      if (pair[0] === key) {
        return pair[1];
      }
    }

    return -1;
  }

  remove(key) {
    const bucket = this.bucketFor(key);
    const index = bucket.findIndex((pair) => pair[0] === key);

    if (index !== -1) {
      bucket.splice(index, 1);
      this.size--;
    }
  }
}

// DRY RUN of HashTable   (your own input: npm run dry 706 ...)
//   input: put(1, 10), put(9, 90), put(4, 40)
//
//   key | position | bucket             | size
//   ----|----------|--------------------|-----
//   1   | 1        | [[1, 10]]          | 1
//   9   | 1        | [[1, 10], [9, 90]] | 2
//   4   | 4        | [[4, 40]]          | 3

// COMPARE
//   way                 time                space   right when
//   List of pairs       O(n) each           O(n)    a few keys
//   Buckets that grow   O(1) average each   O(n)    the default answer
//
// FOLLOW-UPS
//   Text keys? Turn the text into a number first, as on your page:
//     for each letter: hash = (hash * 31 + letter code) % bucket count
//
// REMEMBER
//   key -> number -> bucket. Collisions share a bucket. Growing keeps the buckets short.

module.exports = { PairList, HashTable };
