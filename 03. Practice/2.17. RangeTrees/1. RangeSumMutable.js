// LeetCode 307 · Range Sum Query, Mutable (Segment Tree, Fenwick Tree) (Medium)
// https://leetcode.com/problems/range-sum-query-mutable/
//
// 1. IN PLAIN WORDS
//   update(index, value) changes one number. sumRange(left, right) returns the sum, both ends included.
//
// 2. EXAMPLES
//   [1, 3, 5]: sumRange(0, 2) -> 9, update(1, 2), sumRange(0, 2) -> 8
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Adding up on every question is O(n). Prefix sums answer in O(1), but then every update costs O(n).
//
// 4. THE PROPERTY
//   Store sums of blocks: halves, quarters, eighths... Any range is made of a few blocks, and one number
//   belongs to only log n blocks. So both operations cost log n.

// ---------------------------------------------------------------
// WAY 1 · Plain array
// time: update O(1), sum O(n)   space: O(n)
// ---------------------------------------------------------------
class PlainArraySum {
  constructor(nums) {
    this.nums = [...nums];
  }

  update(index, value) {
    this.nums[index] = value;
  }

  sumRange(left, right) {
    let sum = 0;

    for (let i = left; i <= right; i++) {
      sum += this.nums[i];
    }

    return sum;
  }
}

// ---------------------------------------------------------------
// WAY 2 · Segment tree (write this one)
// time: both O(log n)   space: O(n)
// ---------------------------------------------------------------
// The leaves are the numbers, at positions n to 2n - 1. Every node above holds the sum of its two
// children, 2i and 2i + 1. The parent of i is i / 2, just like in a heap.
class SegmentTree {
  constructor(nums) {
    this.n = nums.length;
    this.tree = new Array(2 * this.n).fill(0);

    for (let i = 0; i < this.n; i++) {
      this.tree[this.n + i] = nums[i];
    }

    for (let i = this.n - 1; i >= 1; i--) {
      this.tree[i] = this.tree[2 * i] + this.tree[2 * i + 1];
    }
  }

  update(index, value) {
    let node = this.n + index;
    this.tree[node] = value;

    // Repair the sums on the way up
    while (node > 1) {
      node = Math.floor(node / 2);
      this.tree[node] = this.tree[2 * node] + this.tree[2 * node + 1];
    }
  }

  sumRange(left, right) {
    let low = this.n + left;
    let high = this.n + right;
    let sum = 0;

    while (low <= high) {
      // A right child on the left border: its parent reaches too far left, so take it alone
      if (low % 2 === 1) {
        sum += this.tree[low];
        low++;
      }

      // A left child on the right border: the same, mirrored
      if (high % 2 === 0) {
        sum += this.tree[high];
        high--;
      }
      //> question: [left, right], low, high, sum

      // Everything in between is covered by the parents
      low = Math.floor(low / 2);
      high = Math.floor(high / 2);
    }

    return sum;
  }
}

// DRY RUN of SegmentTree   (your own input: npm run dry 307 ...)
//   input: start with [1,3,5,7,9], then sumRange(1, 3), update(2, 0), sumRange(0, 4)
//
//   question | low | high | sum
//   ---------|-----|------|----
//   [1, 3]   | 6   | 7    | 7
//   [1, 3]   | 4   | 3    | 15
//   [0, 4]   | 6   | 9    | 1
//   [0, 4]   | 4   | 3    | 20

// ---------------------------------------------------------------
// WAY 3 · Fenwick tree
// time: both O(log n)   space: O(n)
// ---------------------------------------------------------------
// tree[i] (counting from 1) holds the sum of the last (i & -i) numbers up to i.
// i & -i is the lowest 1 in binary: for 6 = 110 it is 2, so tree[6] covers numbers 5 and 6.
class FenwickTree {
  constructor(nums) {
    this.nums = new Array(nums.length).fill(0);
    this.tree = new Array(nums.length + 1).fill(0);

    for (let i = 0; i < nums.length; i++) {
      this.update(i, nums[i]);
    }
  }

  update(index, value) {
    const change = value - this.nums[index];
    this.nums[index] = value;

    // Every block that contains this number
    for (let i = index + 1; i < this.tree.length; i += i & -i) {
      this.tree[i] += change;
    }
  }

  // Sum of the first "count" numbers
  prefix(count) {
    let sum = 0;

    // Take a block, then jump to the end of the block before it
    for (let i = count; i > 0; i -= i & -i) {
      sum += this.tree[i];
    }

    return sum;
  }

  sumRange(left, right) {
    return this.prefix(right + 1) - this.prefix(left);
  }
}

// COMPARE
//   way            time                    space   right when
//   Plain array    update O(1), sum O(n)   O(n)    few questions
//   Segment tree   both O(log n)           O(n)    sums, but also min, max and others
//   Fenwick tree   both O(log n)           O(n)    sums only, shortest code
//
// FOLLOW-UPS
//   Range minimum? Use the segment tree with Math.min in place of +. Fenwick can't subtract a minimum.
//
// REMEMBER
//   Numbers never change -> prefix sums. They change -> Fenwick (sums) or segment tree (anything).

module.exports = { PlainArraySum, SegmentTree, FenwickTree };
