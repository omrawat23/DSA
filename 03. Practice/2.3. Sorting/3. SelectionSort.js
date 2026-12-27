// Selection Sort (Easy)
// On your AlgoExpert list: number 12
//
// 1. IN PLAIN WORDS
//   Find the smallest number and put it first. Find the smallest of the rest, and so on.
//
// 2. EXAMPLES
//   [5, 3, 8, 4, 2]  -> [2, 3, 4, 5, 8]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Each round scans all the remaining numbers, even if the list is already sorted.
//
// 4. THE PROPERTY
//   The left part is final. One swap per round is enough, so it makes at most n - 1 swaps.

// ---------------------------------------------------------------
// WAY 1 · Pull out the smallest
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function selectionSortCopy(nums) {
  const remaining = [...nums];
  const sorted = [];

  while (remaining.length > 0) {
    const smallest = Math.min(...remaining);
    const position = remaining.indexOf(smallest);

    sorted.push(smallest);
    remaining.splice(position, 1);
  }

  return sorted;
}

// ---------------------------------------------------------------
// WAY 2 · In place (write this one)
// time: O(n^2) always   space: O(1)
// ---------------------------------------------------------------
function selectionSort(nums) {
  for (let start = 0; start < nums.length - 1; start++) {
    // Step 1: where is the smallest of the rest?
    let smallest = start;

    for (let i = start + 1; i < nums.length; i++) {
      if (nums[i] < nums[smallest]) {
        smallest = i;
      }
    }

    // Step 2: swap it into place
    const temp = nums[start];
    nums[start] = nums[smallest];
    nums[smallest] = temp;
    //> start, numsAfterSwap: nums
  }

  return nums;
}

// DRY RUN of selectionSort   (your own input: npm run dry selection-sort ...)
//   input: [5,3,8,4,2]
//
//   start | numsAfterSwap
//   ------|----------------
//   0     | [2, 3, 8, 4, 5]
//   1     | [2, 3, 8, 4, 5]
//   2     | [2, 3, 4, 8, 5]
//   3     | [2, 3, 4, 5, 8]
//
//   answer: [2, 3, 4, 5, 8]

// COMPARE
//   way                     time            space   right when
//   Pull out the smallest   O(n^2)          O(n)    easiest to picture
//   In place                O(n^2) always   O(1)    writing to memory is expensive
//
// REMEMBER
//   Heap sort is this same idea with a faster way to find the next one.

module.exports = { selectionSortCopy, selectionSort };
