// Reverse the 32 bits of an unsigned integer.
// JS concept: bitwise ops work on signed 32-bit ints; `>>> 0` turns the result back into unsigned.
function reverseBits(n) {
  let result = 0;
  for (let i = 0; i < 32; i++) {
    result = (result << 1) | (n & 1);
    n >>>= 1;
  }
  return result >>> 0;
}

module.exports = { reverseBits };

// Link: https://www.codingninjas.com/studio/problems/reverse-bits_2181102
