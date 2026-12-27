// LeetCode 190 · Reverse Bits (Easy)
// https://leetcode.com/problems/reverse-bits/
//
// 1. IN PLAIN WORDS
//   Reverse the order of the 32 bits of a number, and return it as a number >= 0.
//
// 2. EXAMPLES
//   1  -> 2147483648   the 1 moves from the last to the first place
//   0  -> 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Through text works, but the zeros at the front must be added by hand.
//
// 4. THE PROPERTY
//   Reverse Integer with base 2: take the last bit, move the result one place left, add the bit.

// ---------------------------------------------------------------
// WAY 1 · Through text
// time: O(32)   space: O(32)
// ---------------------------------------------------------------
function reverseBitsText(n) {
  const bits = n.toString(2).padStart(32, "0");
  const reversed = bits.split("").reverse().join("");

  return parseInt(reversed, 2);
}

// ---------------------------------------------------------------
// WAY 2 · Bit by bit (write this one)
// time: O(32)   space: O(1)
// ---------------------------------------------------------------
function reverseBits(n) {
  let result = 0;

  for (let i = 0; i < 32; i++) {
    const lastBit = n & 1;
    result = (result << 1) | lastBit; // make room, then add the bit
    n = n >>> 1;
  }

  // JS bit operations give signed numbers. >>> 0 reads the same bits as a number >= 0
  return result >>> 0;
}

// COMPARE
//   way            time    space   right when
//   Through text   O(32)   O(32)   quick to write
//   Bit by bit     O(32)   O(1)    the default answer
//
// REMEMBER
//   JS trap: bit operators work with SIGNED 32-bit numbers. Finish with >>> 0.

module.exports = { reverseBitsText, reverseBits };
