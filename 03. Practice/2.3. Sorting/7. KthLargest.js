// LeetCode 215 · Kth Largest Element (Quickselect) (Medium)
// https://leetcode.com/problems/kth-largest-element-in-an-array/
// On your AlgoExpert list: number 65
//
// 1. IN PLAIN WORDS
//   Return the kth largest number. Repeats count separately.
//
// 2. EXAMPLES
//   [3, 2, 1, 5, 6, 4], 2           -> 5
//   [3, 2, 3, 1, 2, 4, 5, 5, 6], 4  -> 4
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Sorting puts every number in order when we need just one.
//
// 4. THE PROPERTY
//   A quicksort partition puts the pivot in its final place. If that is the place we want,
//   we're done. If not, only ONE side can contain the answer.
//
// FROM YOUR NOTION
//   this is your page, with your random pivot fix. You also noted that many equal numbers
//   stay slow. Three regions (as here) fix that too.

// ---------------------------------------------------------------
// WAY 1 · Sort
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function findKthLargestSort(nums, k) {
  const sorted = [...nums];
  sorted.sort((a, b) => b - a);

  return sorted[k - 1];
}

// ---------------------------------------------------------------
// WAY 2 · Quickselect (write this one)
// time: O(n) average   space: O(1)
// ---------------------------------------------------------------
function findKthLargest(nums, k) {
  // Step 1: the kth largest sits at this index in rising order
  const target = nums.length - k;
  let low = 0;
  let high = nums.length - 1;

  function swap(i, j) {
    const temp = nums[i];
    nums[i] = nums[j];
    nums[j] = temp;
  }

  while (low < high) {
    // Step 2: random pivot
    const range = high - low + 1;
    const pivot = nums[low + Math.floor(Math.random() * range)];

    // Step 3: three regions: smaller, equal, bigger (see Sort Colors)
    let less = low;
    let mid = low;
    let more = high;

    while (mid <= more) {
      if (nums[mid] < pivot) {
        swap(less, mid);
        less++;
        mid++;
      } else if (nums[mid] > pivot) {
        swap(mid, more);
        more--;
      } else {
        mid++;
      }
    }

    // Step 4: which region holds the target?
    if (target < less) {
      high = less - 1;
    } else if (target > more) {
      low = more + 1;
    } else {
      return pivot; // the equal region
    }
  }

  return nums[target];
}

// ---------------------------------------------------------------
// WAY 3 · Min-heap of size k
// time: O(n log k)   space: O(k)
// ---------------------------------------------------------------
// Keep the k largest so far, with the smallest of them on top.
function findKthLargestHeap(nums, k) {
  const heap = [];

  function swap(i, j) {
    const temp = heap[i];
    heap[i] = heap[j];
    heap[j] = temp;
  }

  function push(num) {
    heap.push(num);
    let child = heap.length - 1;

    while (child > 0) {
      const parent = Math.floor((child - 1) / 2);

      if (heap[parent] <= heap[child]) {
        return;
      }

      swap(parent, child);
      child = parent;
    }
  }

  function replaceTop(num) {
    heap[0] = num;
    let parent = 0;

    while (true) {
      const left = 2 * parent + 1;
      const right = 2 * parent + 2;
      let smallest = parent;

      if (left < heap.length && heap[left] < heap[smallest]) {
        smallest = left;
      }

      if (right < heap.length && heap[right] < heap[smallest]) {
        smallest = right;
      }

      if (smallest === parent) {
        return;
      }

      swap(parent, smallest);
      parent = smallest;
    }
  }

  for (const num of nums) {
    if (heap.length < k) {
      push(num);
    } else if (num > heap[0]) {
      replaceTop(num); // beats the weakest of the top k
    }
  }

  return heap[0];
}

// COMPARE
//   way                  time           space   right when
//   Sort                 O(n log n)     O(n)    everyday code
//   Quickselect          O(n) average   O(1)    the default answer
//   Min-heap of size k   O(n log k)     O(k)    numbers keep streaming in
//
// REMEMBER
//   Quicksort visits both sides. Quickselect visits one, so n + n/2 + n/4 + ... = 2n.

module.exports = { findKthLargestSort, findKthLargest, findKthLargestHeap };
