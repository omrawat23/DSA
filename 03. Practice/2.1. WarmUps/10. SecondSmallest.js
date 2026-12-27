// Second Smallest Number (Easy)
//
// 1. IN PLAIN WORDS
//   Return the second smallest DIFFERENT value, or null if there isn't one.
//
// 2. EXAMPLES
//   [3, 1, 4, 1, 2]  -> 2   the second 1 doesn't count
//   [5, 5]           -> null
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Sorting everything to read one item near the front is more work than needed.
//
// 4. THE PROPERTY
//   Only two values matter at any time: the smallest and the second smallest so far.
//
// FROM YOUR NOTION
//   your sort version returned index 1, so [1, 1, 2] gave 1. Your one-pass version is right.

// ---------------------------------------------------------------
// WAY 1 · Sort, skip repeats
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function secondSmallestSort(nums) {
  const unique = [...new Set(nums)];
  unique.sort((a, b) => a - b);

  if (unique.length < 2) {
    return null;
  }

  return unique[1];
}

// ---------------------------------------------------------------
// WAY 2 · Track two values (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function secondSmallest(nums) {
  let smallest = Infinity;
  let second = Infinity;

  for (const num of nums) {
    if (num < smallest) {
      // New champion: the old one becomes second. The order of these lines matters
      second = smallest;
      smallest = num;
    } else if (num > smallest && num < second) {
      second = num; // strictly between them
    }
    //> num, smallest, second
  }

  if (second === Infinity) {
    return null;
  }

  return second;
}

// DRY RUN of secondSmallest   (your own input: npm run dry second-smallest ...)
//   input: [3,1,4,1,2]
//
//   num | smallest | second
//   ----|----------|---------
//   3   | 3        | Infinity
//   1   | 1        | 3
//   4   | 1        | 3
//   1   | 1        | 3
//   2   | 1        | 2
//
//   answer: 2

// COMPARE
//   way                  time         space   right when
//   Sort, skip repeats   O(n log n)   O(n)    simple
//   Track two values     O(n)         O(1)    the default answer
//
// REMEMBER
//   Pass the old value down before you overwrite it.

module.exports = { secondSmallestSort, secondSmallest };
