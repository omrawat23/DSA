// LeetCode 344 · Reverse String / Array (Easy)
// https://leetcode.com/problems/reverse-string/
//
// 1. IN PLAIN WORDS
//   Reverse the list of characters in place. The same code reverses any array.
//
// 2. EXAMPLES
//   ["h", "e", "l", "l", "o"]  -> ["o", "l", "l", "e", "h"]
//   []                         -> []
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Building a reversed copy is O(n) time already. The waste is the second array.
//
// 4. THE PROPERTY
//   The first and last items swap places, then the second and second-last, and so on.
//   Two pointers name each pair. After the middle, everything is done.
//
// FROM YOUR NOTION
//   this covers your pages Reverse a string, Reverse an Array and "reverse a string".
//   For a plain string use split, reverse, join, because strings can't be changed in place.

// ---------------------------------------------------------------
// WAY 1 · Build a copy backwards
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function reverseCopy(chars) {
  const reversed = [];

  for (let i = chars.length - 1; i >= 0; i--) {
    reversed.push(chars[i]);
  }

  // Copy back, so the original array changes
  for (let i = 0; i < chars.length; i++) {
    chars[i] = reversed[i];
  }
}

// ---------------------------------------------------------------
// WAY 2 · Swap from both ends (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function reverseInPlace(chars) {
  let left = 0;
  let right = chars.length - 1;

  // Equal pointers mean the middle item, which stays where it is
  while (left < right) {
    const temp = chars[left];
    chars[left] = chars[right];
    chars[right] = temp;
    //> left, right, charsAfter: chars

    left++;
    right--;
  }
}

// DRY RUN of reverseInPlace   (your own input: npm run dry 344 ...)
//   input: ["h","e","l","l","o"]
//
//   left | right | charsAfter
//   -----|-------|----------------
//   0    | 4     | [o, e, l, l, h]
//   1    | 3     | [o, l, l, e, h]
//
//   answer: [o, l, l, e, h]

// ---------------------------------------------------------------
// WAY 3 · Recursion
// time: O(n)   space: O(n) call stack
// ---------------------------------------------------------------
function reverseRecursive(chars, left = 0, right = chars.length - 1) {
  // Base case: nothing left to swap
  if (left >= right) {
    return;
  }

  const temp = chars[left];
  chars[left] = chars[right];
  chars[right] = temp;

  reverseRecursive(chars, left + 1, right - 1);
}

// COMPARE
//   way                      time   space             right when
//   Build a copy backwards   O(n)   O(n)              a new array is wanted
//   Swap from both ends      O(n)   O(1)              the default answer
//   Recursion                O(n)   O(n) call stack   recursion practice
//
// REMEMBER
//   Swap the ends, move inward, stop when they meet.

module.exports = { reverseCopy, reverseInPlace, reverseRecursive };
