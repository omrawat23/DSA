// LeetCode 443 · String Compression (Medium)
// https://leetcode.com/problems/string-compression/
//
// 1. IN PLAIN WORDS
//   Replace each run of equal letters by the letter and its length, in the same array. A run of 1 gets
//   no number, and 12 takes two places: "1", "2". Return the new length.
//
// 2. EXAMPLES
//   ["a", "a", "b", "b", "c", "c", "c"]  -> 6, array starts a 2 b 2 c 3
//   ["a"]                                -> 1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Building a second string costs O(n) memory.
//
// 4. THE PROPERTY
//   A compressed run is never longer than the run itself. So a write pointer can never overtake
//   the read pointer, and we can write into the same array.

// ---------------------------------------------------------------
// WAY 1 · Build a string, copy it back
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function compressCopy(chars) {
  let text = "";
  let start = 0;

  while (start < chars.length) {
    let end = start;

    while (end < chars.length && chars[end] === chars[start]) {
      end++;
    }

    text += chars[start];

    if (end - start > 1) {
      text += end - start;
    }

    start = end;
  }

  for (let i = 0; i < text.length; i++) {
    chars[i] = text[i];
  }

  return text.length;
}

// ---------------------------------------------------------------
// WAY 2 · Read and write pointers (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function compress(chars) {
  let write = 0;
  let read = 0;

  while (read < chars.length) {
    // Step 1: measure the run
    const letter = chars[read];
    let count = 0;

    while (read < chars.length && chars[read] === letter) {
      read++;
      count++;
    }

    // Step 2: write the letter
    chars[write] = letter;
    write++;

    // Step 3: write the count, one digit per place, only if it's above 1
    if (count > 1) {
      for (const digit of String(count)) {
        chars[write] = digit;
        write++;
      }
    }
    //> letter, count, write, written: chars.slice(0, write)
  }

  return write;
}

// DRY RUN of compress   (your own input: npm run dry 443 ...)
//   input: ["a","a","b","b","c","c","c"]
//
//   letter | count | write | written
//   -------|-------|-------|-------------------
//   a      | 2     | 2     | [a, 2]
//   b      | 2     | 4     | [a, 2, b, 2]
//   c      | 3     | 6     | [a, 2, b, 2, c, 3]
//
//   answer: [a, 2, b, 2, c, 3]

// COMPARE
//   way                            time   space   right when
//   Build a string, copy it back   O(n)   O(n)    say it first
//   Read and write pointers        O(n)   O(1)    the default answer
//
// REMEMBER
//   Output never longer than input -> read/write pointers in the same array.

module.exports = { compressCopy, compress };
