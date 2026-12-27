// LeetCode 2677 · Chunk Array (Easy)
// https://leetcode.com/problems/chunk-array/
//
// 1. IN PLAIN WORDS
//   Cut the list into pieces of the given size. The last piece may be shorter.
//
// 2. EXAMPLES
//   [1, 2, 3, 4, 5, 6, 7, 8], 3  -> [[1, 2, 3], [4, 5, 6], [7, 8]]
//   [], 2                        -> []
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Nothing is slow. Each item moves once.
//
// 4. THE PROPERTY
//   Every piece starts at a multiple of size, so the loop can jump by size.
//
// FROM YOUR NOTION
//   this covers your pages Array Chunk and Divide the array into many subarrays.

// ---------------------------------------------------------------
// WAY 1 · Fill one piece at a time
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function chunkFill(array, size) {
  const chunks = [];

  for (const item of array) {
    const last = chunks[chunks.length - 1];

    // No piece yet, or the last one is full: open a new one
    if (last === undefined || last.length === size) {
      chunks.push([item]);
    } else {
      last.push(item);
    }
  }

  return chunks;
}

// ---------------------------------------------------------------
// WAY 2 · Jump and slice (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function chunk(array, size) {
  const chunks = [];

  for (let start = 0; start < array.length; start += size) {
    // slice stops at the end of the array by itself, so the last piece just works
    const piece = array.slice(start, start + size);
    chunks.push(piece);
    //> start, piece
  }

  return chunks;
}

// DRY RUN of chunk   (your own input: npm run dry 2677 ...)
//   input: [1,2,3,4,5,6,7,8], 3
//
//   start | piece
//   ------|----------
//   0     | [1, 2, 3]
//   3     | [4, 5, 6]
//   6     | [7, 8]
//
//   answer: [[1, 2, 3], [4, 5, 6], [7, 8]]

// COMPARE
//   way                        time   space   right when
//   Fill one piece at a time   O(n)   O(n)    slice isn't allowed
//   Jump and slice             O(n)   O(n)    the default answer
//
// REMEMBER
//   Fixed-size steps -> i += size. slice never reads past the end.

module.exports = { chunkFill, chunk };
