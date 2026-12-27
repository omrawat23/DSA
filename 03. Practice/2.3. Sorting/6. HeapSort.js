// Heap Sort (Hard)
// On your AlgoExpert list: number 67
//
// 1. IN PLAIN WORDS
//   Turn the array into a max-heap, then keep moving the largest number to the end.
//
// 2. EXAMPLES
//   [5, 3, 8, 4, 2]  -> [2, 3, 4, 5, 8]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Selection sort scans everything to find the next largest, and forgets what it learned.
//
// 4. THE PROPERTY
//   A heap remembers: the largest is always on top, and repairing it takes log n steps.
//   Inside an array, the children of i sit at 2i + 1 and 2i + 2.

// ---------------------------------------------------------------
// WAY 1 · Selection sort from the back
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function heapSortBrute(nums) {
  for (let end = nums.length - 1; end > 0; end--) {
    let largest = 0;

    for (let i = 1; i <= end; i++) {
      if (nums[i] > nums[largest]) {
        largest = i;
      }
    }

    const temp = nums[end];
    nums[end] = nums[largest];
    nums[largest] = temp;
  }

  return nums;
}

// ---------------------------------------------------------------
// WAY 2 · Heap in the array itself (write this one)
// time: O(n log n) always   space: O(1)
// ---------------------------------------------------------------
function sink(nums, start, size) {
  let parent = start;

  while (true) {
    const left = 2 * parent + 1;
    const right = 2 * parent + 2;
    let largest = parent;

    if (left < size && nums[left] > nums[largest]) {
      largest = left;
    }

    if (right < size && nums[right] > nums[largest]) {
      largest = right;
    }

    if (largest === parent) {
      return; // bigger than both children
    }

    const temp = nums[parent];
    nums[parent] = nums[largest];
    nums[largest] = temp;
    parent = largest;
  }
}

function heapSort(nums) {
  // Step 1: build the heap, starting at the last parent
  const lastParent = Math.floor(nums.length / 2) - 1;

  for (let i = lastParent; i >= 0; i--) {
    sink(nums, i, nums.length);
  }

  // Step 2: move the top to the end, shrink the heap, repair it
  for (let end = nums.length - 1; end > 0; end--) {
    const temp = nums[0];
    nums[0] = nums[end];
    nums[end] = temp;

    sink(nums, 0, end);
    //> end, heap: nums.slice(0, end), sorted: nums.slice(end)
  }

  return nums;
}

// DRY RUN of heapSort   (your own input: npm run dry heap-sort ...)
//   input: [5,3,8,4,2]
//
//   end | heap         | sorted
//   ----|--------------|-------------
//   4   | [5, 4, 2, 3] | [8]
//   3   | [4, 3, 2]    | [5, 8]
//   2   | [3, 2]       | [4, 5, 8]
//   1   | [2]          | [3, 4, 5, 8]
//
//   answer: [2, 3, 4, 5, 8]

// COMPARE
//   way                            time                space   right when
//   Selection sort from the back   O(n^2)              O(1)    what heap sort improves
//   Heap in the array itself       O(n log n) always   O(1)    guaranteed speed without extra memory
//
// REMEMBER
//   Selection sort with a smarter "find the largest". Not stable.

module.exports = { heapSortBrute, heapSort };
