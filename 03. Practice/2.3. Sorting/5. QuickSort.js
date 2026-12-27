// Quick Sort (Hard)
// On your AlgoExpert list: number 66
//
// 1. IN PLAIN WORDS
//   Choose a pivot. Put smaller numbers on its left and bigger ones on its right. Repeat on each side.
//
// 2. EXAMPLES
//   [5, 3, 8, 4, 2]  -> [2, 3, 4, 5, 8]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   If the pivot is always the smallest or biggest, one side is empty and we get n^2.
//
// 4. THE PROPERTY
//   After one partition the pivot is in its FINAL place, and no number has to cross it again.
//   So the two sides are separate problems. A random pivot makes a bad split unlikely.

// ---------------------------------------------------------------
// WAY 1 · New arrays
// time: O(n log n) average   space: O(n)
// ---------------------------------------------------------------
function quickSortCopy(nums) {
  if (nums.length <= 1) {
    return nums;
  }

  const pivot = nums[Math.floor(nums.length / 2)];
  const smaller = nums.filter((num) => num < pivot);
  const equal = nums.filter((num) => num === pivot);
  const bigger = nums.filter((num) => num > pivot);

  return [...quickSortCopy(smaller), ...equal, ...quickSortCopy(bigger)];
}

// ---------------------------------------------------------------
// WAY 2 · In place, random pivot (write this one)
// time: O(n log n) average, O(n^2) worst   space: O(log n) average
// ---------------------------------------------------------------
function swap(nums, i, j) {
  const temp = nums[i];
  nums[i] = nums[j];
  nums[j] = temp;
}

function partition(nums, low, high) {
  // Step 1: random pivot, parked at the end
  const range = high - low + 1;
  const pivotIndex = low + Math.floor(Math.random() * range);
  swap(nums, pivotIndex, high);
  const pivot = nums[high];

  // Step 2: read/write pointers: smaller numbers go to the front
  let write = low;

  for (let read = low; read < high; read++) {
    if (nums[read] < pivot) {
      swap(nums, read, write);
      write++;
    }
  }

  // Step 3: the pivot goes right after them, into its final place
  swap(nums, write, high);

  return write;
}

function quickSort(nums, low = 0, high = nums.length - 1) {
  if (low >= high) {
    return nums; // zero or one item
  }

  const pivotIndex = partition(nums, low, high);

  quickSort(nums, low, pivotIndex - 1);
  quickSort(nums, pivotIndex + 1, high);

  return nums;
}

// COMPARE
//   way                      time                               space              right when
//   New arrays               O(n log n) average                 O(n)               easiest to read
//   In place, random pivot   O(n log n) average, O(n^2) worst   O(log n) average   the default answer
//
// FOLLOW-UPS
//   Many equal numbers? Use three regions, as in Sort Colors.
//
// REMEMBER
//   Partition puts one number in its final place, then solve the two sides. Not stable.

module.exports = { quickSortCopy, quickSort };
