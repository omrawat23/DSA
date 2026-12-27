// LeetCode 347 · Top K Frequent Elements (Medium)
// https://leetcode.com/problems/top-k-frequent-elements/
// Also read: https://allahabadi.dev/blogs/dsa-interview-questions/top-k-frequent-elements-javascript/
//
// 1. IN PLAIN WORDS
//   Return the k values that appear most often. Any order is accepted.
//   Traps: return the values, not their counts. The answer is guaranteed unique.
//
// 2. EXAMPLES
//   [1, 1, 1, 2, 2, 3], 2  -> [1, 2]
//   [1], 1                 -> [1]
//   [4, -1, 4, -1, -1], 1  -> [-1]   negative values can win
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each distinct value, scan the whole list to count it.
//   The inner loop only answers: "how many of these are there?"
//
// 4. THE PROPERTIES (there are two)
//   a) Counting is a lookup: "what is my count so far?" -> Map, one pass.
//   b) Now rank the counts. Sorting works, but a count is never more than n.
//      A small whole number can be an ARRAY INDEX, so no comparing is needed.

// Shared by ways 2 to 5: count every value in one pass
function countValues(nums) {
  const count = new Map(); // value -> times seen

  for (const num of nums) {
    const oldCount = count.get(num) || 0;
    count.set(num, oldCount + 1);
  }

  return count;
}

// ---------------------------------------------------------------
// WAY 1 · Re-count by scanning, then sort      O(n^2) time, O(n) space
// ---------------------------------------------------------------
function topKFrequentBrute(nums, k) {
  const entries = []; // { value, count }
  const unique = new Set(nums);

  for (const value of unique) {
    let count = 0;

    // The repeated work: a full scan for every distinct value
    for (const num of nums) {
      if (num === value) {
        count++;
      }
    }

    entries.push({ value: value, count: count });
  }

  entries.sort((a, b) => b.count - a.count);

  const result = [];

  for (let i = 0; i < k; i++) {
    result.push(entries[i].value);
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Map, then sort by count        O(n log n) time, O(n) space
// ---------------------------------------------------------------
function topKFrequentSort(nums, k) {
  // Step 1: count once
  const count = countValues(nums);

  // Step 2: entries look like [value, count]; highest count first
  const entries = [...count.entries()];
  entries.sort((a, b) => b[1] - a[1]);

  // Step 3: take the first k values
  const result = [];

  for (let i = 0; i < k; i++) {
    result.push(entries[i][0]);
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 3 · Map, then a min-heap of size k  O(n log k) time, O(n) space
// ---------------------------------------------------------------
// We don't need everything in order, only the best k.
// Keep k candidates with the WEAKEST on top. When a (k+1)th arrives, drop the top.
// JavaScript has no built-in heap, so here is a small one.
function swap(array, i, j) {
  const temp = array[i];
  array[i] = array[j];
  array[j] = temp;
}

function heapPush(heap, entry) {
  // Put it at the bottom, then swap up while it's smaller than its parent
  heap.push(entry);
  let child = heap.length - 1;

  while (child > 0) {
    const parent = Math.floor((child - 1) / 2);

    if (heap[parent][1] <= heap[child][1]) {
      break;
    }

    swap(heap, parent, child);
    child = parent;
  }
}

function heapRemoveTop(heap) {
  // Move the last entry to the top, then sink it below its smaller child
  const last = heap.pop();

  if (heap.length === 0) {
    return;
  }

  heap[0] = last;
  let parent = 0;

  while (true) {
    const left = 2 * parent + 1;
    const right = 2 * parent + 2;
    let smallest = parent;

    if (left < heap.length && heap[left][1] < heap[smallest][1]) {
      smallest = left;
    }

    if (right < heap.length && heap[right][1] < heap[smallest][1]) {
      smallest = right;
    }

    if (smallest === parent) {
      return;
    }

    swap(heap, parent, smallest);
    parent = smallest;
  }
}

function topKFrequentHeap(nums, k) {
  const count = countValues(nums);
  const heap = []; // [value, count], weakest count at index 0

  for (const entry of count) {
    heapPush(heap, entry);

    // One too many: throw out the weakest
    if (heap.length > k) {
      heapRemoveTop(heap);
    }
  }

  const result = [];

  for (const entry of heap) {
    result.push(entry[0]);
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 4 · Map, then quickselect    O(n) average, O(n^2) worst; O(n) space
// ---------------------------------------------------------------
// Partition around a random pivot, like quicksort, but only continue into the
// side that contains the boundary between "top k" and "the rest".
function topKFrequentQuickselect(nums, k) {
  const count = countValues(nums);
  const entries = [...count.entries()];

  let low = 0;
  let high = entries.length - 1;

  while (low < high) {
    // Step 1: random pivot, parked at the end
    const range = high - low + 1;
    const pivotIndex = low + Math.floor(Math.random() * range);
    swap(entries, pivotIndex, high);
    const pivotCount = entries[high][1];

    // Step 2: bigger counts go to the front
    let write = low;

    for (let read = low; read < high; read++) {
      if (entries[read][1] > pivotCount) {
        swap(entries, read, write);
        write++;
      }
    }

    // Step 3: the pivot lands in its final sorted position
    swap(entries, write, high);

    // Step 4: is that position the boundary?
    if (write === k - 1) {
      break;
    }

    if (write < k - 1) {
      low = write + 1; // need more, look right
    } else {
      high = write - 1; // too many, look left
    }
  }

  const result = [];

  for (let i = 0; i < k; i++) {
    result.push(entries[i][0]);
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 5 · Map, then buckets (write this one)    O(n) time, O(n) space
// ---------------------------------------------------------------
// buckets[c] holds every value that appeared exactly c times.
function topKFrequent(nums, k) {
  // Step 1: count each value
  const count = countValues(nums);

  // Step 2: one bucket per possible count. 0 to n means n + 1 buckets
  const buckets = [];

  for (let c = 0; c <= nums.length; c++) {
    buckets.push([]);
  }

  // Step 3: the count IS the index
  for (const [value, c] of count) {
    buckets[c].push(value);
  }

  // Step 4: read from the highest count down until we have k
  const result = [];

  for (let c = nums.length; c >= 1; c--) {
    //> c, bucket: buckets[c], resultBefore: result
    for (const value of buckets[c]) {
      result.push(value);

      if (result.length === k) {
        return result;
      }
    }
  }

  return result;
}

// DRY RUN of topKFrequent   (your own input: npm run dry 347 ...)
//   input: [1,1,1,2,2,3], 2
//
//   c | bucket | resultBefore
//   --|--------|-------------
//   6 | []     | []
//   5 | []     | []
//   4 | []     | []
//   3 | [1]    | []
//   2 | [2]    | [1]
//
//   answer: [1, 2]

// COMPARE
//   way            time         space   right when
//   re-count       O(n^2)       O(n)    never, but it shows what to fix
//   sort           O(n log n)   O(n)    quick to write, fine in real code
//   min-heap       O(n log k)   O(n)    k is small, or values keep streaming in
//   quickselect    O(n) avg     O(n)    you want linear time without buckets
//   buckets        O(n)         O(n)    the best worst case
//
// FOLLOW-UPS
//   Words with alphabetical ties (LC 692)?  Same buckets, sort inside each one.
//   JS trap: sort() with no comparator sorts as text, so 10 comes before 9.
//   JS trap: new Array(n).fill([]) puts ONE shared array in every slot.
//
// REMEMBER
//   Count with a Map. If the number you rank by is small and whole, use it as an index.
//   brute force -> re-counting -> count once, counts <= n -> Map + buckets
//   Your old bug: map.get(x || 0). The default goes outside: (map.get(x) || 0) + 1.

module.exports = {
  topKFrequentBrute,
  topKFrequentSort,
  topKFrequentHeap,
  topKFrequentQuickselect,
  topKFrequent,
};
