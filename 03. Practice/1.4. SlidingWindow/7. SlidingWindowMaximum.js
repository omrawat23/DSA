// LeetCode 239 · Sliding Window Maximum (Hard, optional)
// https://leetcode.com/problems/sliding-window-maximum/
//
// 1. IN PLAIN WORDS
//   A window of k numbers slides right one step at a time.
//   Return the largest number in each position of the window.
//   Traps: there are n - k + 1 answers. Numbers can be negative.
//
// 2. EXAMPLES
//   [1, 3, -1, -3, 5, 3, 6, 7], 3  -> [3, 3, 5, 5, 6, 7]
//   [1], 1                         -> [1]
//   [9, 8, 7], 2                   -> [9, 8]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Scan all k numbers for every window. A sum can be fixed by subtracting what
//   leaves, but a max can't: when the max leaves, who is next? So we re-scan.
//
// 4. THE PROPERTY
//   Say 3 is in the window and 5 arrives after it. The 5 is bigger AND stays longer,
//   so 3 can never be the maximum again. Throw it away.
//   What survives is always in falling order, with the current max at the front.

// ---------------------------------------------------------------
// WAY 1 · Scan every window                 O(n * k) time, O(1) extra
// ---------------------------------------------------------------
function maxSlidingWindowBrute(nums, k) {
  const result = [];

  for (let start = 0; start + k <= nums.length; start++) {
    let max = nums[start];

    for (let i = start + 1; i < start + k; i++) {
      max = Math.max(max, nums[i]);
    }

    result.push(max);
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Max-heap, removing late        O(n log n) time, O(n) space
// ---------------------------------------------------------------
// The heap keeps the largest on top. Deleting from its middle is hard, so don't:
// leave old entries inside and drop one only when it reaches the top.
function swap(array, i, j) {
  const temp = array[i];
  array[i] = array[j];
  array[j] = temp;
}

function heapPush(heap, item) {
  heap.push(item);
  let child = heap.length - 1;

  while (child > 0) {
    const parent = Math.floor((child - 1) / 2);

    if (heap[parent].value >= heap[child].value) {
      break;
    }

    swap(heap, parent, child);
    child = parent;
  }
}

function heapRemoveTop(heap) {
  const last = heap.pop();

  if (heap.length === 0) {
    return;
  }

  heap[0] = last;
  let parent = 0;

  while (true) {
    const left = 2 * parent + 1;
    const right = 2 * parent + 2;
    let largest = parent;

    if (left < heap.length && heap[left].value > heap[largest].value) {
      largest = left;
    }

    if (right < heap.length && heap[right].value > heap[largest].value) {
      largest = right;
    }

    if (largest === parent) {
      return;
    }

    swap(heap, parent, largest);
    parent = largest;
  }
}

function maxSlidingWindowHeap(nums, k) {
  const heap = [];
  const result = [];

  for (let right = 0; right < nums.length; right++) {
    heapPush(heap, { value: nums[right], index: right });

    const left = right - k + 1; // first index still inside the window

    // The top may have left the window already
    while (heap[0].index < left) {
      heapRemoveTop(heap);
    }

    if (left >= 0) {
      result.push(heap[0].value);
    }
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 3 · Blocks of k                           O(n) time, O(n) space
// ---------------------------------------------------------------
// Cut the array into blocks of size k. Any window touches at most two blocks:
// the end of one and the start of the next. Precompute the max of each part.
function maxSlidingWindowBlocks(nums, k) {
  const n = nums.length;
  const fromBlockStart = new Array(n).fill(0); // max from my block's start to me
  const toBlockEnd = new Array(n).fill(0); // max from me to my block's end

  for (let i = 0; i < n; i++) {
    if (i % k === 0) {
      fromBlockStart[i] = nums[i]; // a new block
    } else {
      fromBlockStart[i] = Math.max(fromBlockStart[i - 1], nums[i]);
    }
  }

  for (let i = n - 1; i >= 0; i--) {
    const isBlockEnd = i % k === k - 1 || i === n - 1;

    if (isBlockEnd) {
      toBlockEnd[i] = nums[i];
    } else {
      toBlockEnd[i] = Math.max(toBlockEnd[i + 1], nums[i]);
    }
  }

  const result = [];

  for (let start = 0; start + k <= n; start++) {
    const end = start + k - 1;
    const max = Math.max(toBlockEnd[start], fromBlockStart[end]);
    result.push(max);
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 4 · Queue of survivors (write this one)   O(n) time, O(n) space
// ---------------------------------------------------------------
// Usually called a monotonic deque. We remove from both ends.
// array.shift() can be slow, so "head" marks the front instead. That keeps old
// entries around (O(n) space); a real deque would need only O(k).
function maxSlidingWindow(nums, k) {
  const queue = []; // indexes; their values fall from front to back
  let head = 0; // the front of the queue is queue[head]
  const result = [];

  for (let right = 0; right < nums.length; right++) {
    // Step 1: drop everyone at the back who isn't bigger than the newcomer
    while (queue.length > head && nums[queue[queue.length - 1]] <= nums[right]) {
      queue.pop();
    }

    // Step 2: the newcomer joins. It may be the maximum later
    queue.push(right);

    // Step 3: has the front left the window? At most one leaves per step
    const left = right - k + 1;

    if (queue[head] < left) {
      head++;
    }
    //> right, num: nums[right], survivors: queue.slice(head).map((i) => nums[i]), windowFull: left >= 0, front: nums[queue[head]]

    // Step 4: once the first window is full, the front is its maximum
    if (left >= 0) {
      result.push(nums[queue[head]]);
    }
  }

  return result;
}

// DRY RUN of maxSlidingWindow   (your own input: npm run dry 239 ...)
//   input: [1,3,-1,-3,5,3,6,7], 3
//
//   right | num | survivors   | windowFull | front
//   ------|-----|-------------|------------|------
//   0     | 1   | [1]         | false      | 1
//   1     | 3   | [3]         | false      | 3
//   2     | -1  | [3, -1]     | true       | 3
//   3     | -3  | [3, -1, -3] | true       | 3
//   4     | 5   | [5]         | true       | 5
//   5     | 3   | [5, 3]      | true       | 5
//   6     | 6   | [6]         | true       | 6
//   7     | 7   | [7]         | true       | 7
//
//   answer: [3, 3, 5, 5, 6, 7]

// COMPARE
//   way             time         space   right when
//   scan            O(n * k)     O(1)    k is small
//   heap            O(n log n)   O(n)    you need the top few, not only the max
//   blocks          O(n)         O(n)    no queue; easy to run in parallel
//   survivors       O(n)         O(n)    the default answer; each index joins and leaves once
//
// FOLLOW-UPS
//   Sliding minimum?  Flip the comparison in step 1.
//   JS trap: store indexes, not values, or you can't tell when the front has expired.
//
// REMEMBER
//   Newer and bigger beats older and smaller: delete whoever can never win.
//   brute force -> re-scanning for the max -> beaten numbers never return -> falling queue

module.exports = {
  maxSlidingWindowBrute,
  maxSlidingWindowHeap,
  maxSlidingWindowBlocks,
  maxSlidingWindow,
};
