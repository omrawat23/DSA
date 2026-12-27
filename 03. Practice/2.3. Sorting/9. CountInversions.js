// Count Inversions (Hard)
//
// 1. IN PLAIN WORDS
//   Count the pairs that are in the wrong order: i < j, but nums[i] > nums[j].
//
// 2. EXAMPLES
//   [2, 4, 1, 3, 5]  -> 3   (2, 1), (4, 1), (4, 3)
//   [1, 2, 3]        -> 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Comparing every pair.
//
// 4. THE PROPERTY
//   Inside merge sort both halves are sorted. If the front of the right half is smaller than the
//   front of the left half, it's smaller than EVERYTHING left in the left half. One
//   comparison counts all those pairs at once.
//
// FROM YOUR NOTION
//   linked on your Basics of DSA page.

// ---------------------------------------------------------------
// WAY 1 · Every pair
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function inversionsBrute(nums) {
  let count = 0;

  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] > nums[j]) {
        count++;
      }
    }
  }

  return count;
}

// ---------------------------------------------------------------
// WAY 2 · Count while merging (write this one)
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function countInversions(nums) {
  let count = 0;

  function sort(items) {
    if (items.length <= 1) {
      return items;
    }

    const middle = Math.floor(items.length / 2);
    const left = sort(items.slice(0, middle));
    const right = sort(items.slice(middle));

    const merged = [];
    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {
      // <= because equal numbers are not in the wrong order
      if (left[i] <= right[j]) {
        merged.push(left[i]);
        i++;
      } else {
        // right[j] jumps over everything still waiting on the left
        count += left.length - i;
        merged.push(right[j]);
        j++;
      }
    }
    //> left, right, countSoFar: count

    return [...merged, ...left.slice(i), ...right.slice(j)];
  }

  sort(nums);

  return count;
}

// DRY RUN of countInversions   (your own input: npm run dry count-inversions ...)
//   input: [2,4,1,3,5]
//
//   left   | right     | countSoFar
//   -------|-----------|-----------
//   [2]    | [4]       | 0
//   [3]    | [5]       | 0
//   [1]    | [3, 5]    | 0
//   [2, 4] | [1, 3, 5] | 3
//
//   answer: 3

// COMPARE
//   way                   time         space   right when
//   Every pair            O(n^2)       O(1)    say it first
//   Count while merging   O(n log n)   O(n)    the default answer
//
// FOLLOW-UPS
//   Bubble sort makes exactly this many swaps.
//
// REMEMBER
//   Counting pairs across two halves -> do it during the merge, where both halves are sorted.

module.exports = { inversionsBrute, countInversions };
