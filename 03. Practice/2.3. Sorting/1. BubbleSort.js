// Bubble Sort (Easy)
// On your AlgoExpert list: number 10
//
// 1. IN PLAIN WORDS
//   Sort by swapping neighbours that are in the wrong order, again and again.
//
// 2. EXAMPLES
//   [5, 3, 8, 4, 2]  -> [2, 3, 4, 5, 8]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   A swap moves a number by only one place, so a far-away number needs many swaps.
//
// 4. THE PROPERTY
//   After pass 1 the largest number is at the end, after pass 2 the second largest, and so on.
//   So each pass can be shorter, and a pass without swaps means we're done.
//
// FROM YOUR NOTION
//   your two versions are the same algorithm: a for loop with break, and a while loop.

// ---------------------------------------------------------------
// WAY 1 · Plain
// time: O(n^2) always   space: O(1)
// ---------------------------------------------------------------
function bubbleSortPlain(nums) {
  for (let pass = 0; pass < nums.length; pass++) {
    for (let i = 0; i < nums.length - 1; i++) {
      if (nums[i] > nums[i + 1]) {
        const temp = nums[i];
        nums[i] = nums[i + 1];
        nums[i + 1] = temp;
      }
    }
  }

  return nums;
}

// ---------------------------------------------------------------
// WAY 2 · Shorter passes, early stop (write this one)
// time: O(n^2), O(n) if sorted   space: O(1)
// ---------------------------------------------------------------
function bubbleSort(nums) {
  let end = nums.length - 1; // everything after end is in its final place
  let swapped = true;

  while (swapped) {
    swapped = false;

    for (let i = 0; i < end; i++) {
      if (nums[i] > nums[i + 1]) {
        const temp = nums[i];
        nums[i] = nums[i + 1];
        nums[i + 1] = temp;
        swapped = true;
      }
    }
    //> end, numsAfterPass: nums, swapped

    end--;
  }

  return nums;
}

// DRY RUN of bubbleSort   (your own input: npm run dry bubble-sort ...)
//   input: [5,3,8,4,2]
//
//   end | numsAfterPass   | swapped
//   ----|-----------------|--------
//   4   | [3, 5, 4, 2, 8] | true
//   3   | [3, 4, 2, 5, 8] | true
//   2   | [3, 2, 4, 5, 8] | true
//   1   | [2, 3, 4, 5, 8] | true
//   0   | [2, 3, 4, 5, 8] | false
//
//   answer: [2, 3, 4, 5, 8]

// COMPARE
//   way                          time                     space   right when
//   Plain                        O(n^2) always            O(1)    seeing the idea
//   Shorter passes, early stop   O(n^2), O(n) if sorted   O(1)    nearly sorted, tiny lists
//
// REMEMBER
//   Swap neighbours. The biggest floats to the end in each pass. Stable, and rarely used.

module.exports = { bubbleSortPlain, bubbleSort };
