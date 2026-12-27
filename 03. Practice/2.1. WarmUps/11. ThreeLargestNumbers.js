// Find Three Largest Numbers (Easy)
// On your AlgoExpert list: number 9
//
// 1. IN PLAIN WORDS
//   Return the three largest numbers in rising order, without sorting the input. Repeats count.
//
// 2. EXAMPLES
//   [141, 1, 17, -7, -17, -27, 18, 541, 8, 7, 7]  -> [18, 141, 541]
//   [10, 5, 9, 10, 12]                            -> [10, 10, 12]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Sorting orders all n numbers when we need only three.
//
// 4. THE PROPERTY
//   Keep a podium of three. A new number either misses it, or takes a place and pushes
//   the smaller ones down.

// ---------------------------------------------------------------
// WAY 1 · Sort
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function threeLargestSort(nums) {
  const sorted = [...nums];
  sorted.sort((a, b) => a - b);

  return sorted.slice(-3);
}

// ---------------------------------------------------------------
// WAY 2 · A podium of three (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function threeLargest(nums) {
  let third = -Infinity;
  let second = -Infinity;
  let first = -Infinity;

  for (const num of nums) {
    if (num > first) {
      third = second; // push down from the bottom up
      second = first;
      first = num;
    } else if (num > second) {
      third = second;
      second = num;
    } else if (num > third) {
      third = num;
    }
    //> num, third, second, first
  }

  return [third, second, first];
}

// DRY RUN of threeLargest   (your own input: npm run dry three-largest ...)
//   input: [141,1,17,-7,-17,-27,18,541,8,7,7]
//
//   num | third     | second    | first
//   ----|-----------|-----------|------
//   141 | -Infinity | -Infinity | 141
//   1   | -Infinity | 1         | 141
//   17  | 1         | 17        | 141
//   -7  | 1         | 17        | 141
//   -17 | 1         | 17        | 141
//   -27 | 1         | 17        | 141
//   18  | 17        | 18        | 141
//   541 | 18        | 141       | 541
//   8   | 18        | 141       | 541
//   7   | 18        | 141       | 541
//   7   | 18        | 141       | 541
//
//   answer: [18, 141, 541]

// COMPARE
//   way                 time         space   right when
//   Sort                O(n log n)   O(n)    everyday code
//   A podium of three   O(n)         O(1)    the default answer
//
// FOLLOW-UPS
//   The largest k instead of 3? A min-heap of size k (see Top K Frequent).
//
// REMEMBER
//   Keep only the few best seen so far.

module.exports = { threeLargestSort, threeLargest };
