// LeetCode 7 · Reverse Integer (Medium)
// https://leetcode.com/problems/reverse-integer/
//
// 1. IN PLAIN WORDS
//   Reverse the digits and keep the sign. If the result doesn't fit in 32 bits, return 0.
//
// 2. EXAMPLES
//   123   -> 321
//   -120  -> -21   the leading zero disappears
//   1534236469  -> 0   9646324351 is too big
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Text works, but it needs care with the sign and builds several strings.
//
// 4. THE PROPERTY
//   n % 10 is the last digit. Dividing by 10 removes it. Multiplying the result by 10
//   makes room for the next digit.
//
// FROM YOUR NOTION
//   you had both. Your (current / 10) | 0 is a fine way to drop the decimals for 32-bit input.

// ---------------------------------------------------------------
// WAY 1 · Through text
// time: O(d)   space: O(d)
// ---------------------------------------------------------------
// d = number of digits.
function reverseIntegerText(x) {
  const digits = String(Math.abs(x)).split("");
  digits.reverse();
  let reversed = Number(digits.join(""));

  if (x < 0) {
    reversed = -reversed;
  }

  if (reversed > 2 ** 31 - 1 || reversed < -(2 ** 31)) {
    return 0;
  }

  return reversed;
}

// ---------------------------------------------------------------
// WAY 2 · Digit by digit (write this one)
// time: O(d)   space: O(1)
// ---------------------------------------------------------------
function reverseInteger(x) {
  let current = x;
  let reversed = 0;

  while (current !== 0) {
    // Step 1: take the last digit. In JS, -123 % 10 is -3, so the sign takes care of itself
    const digit = current % 10;

    // Step 2: make room, then add it
    reversed = reversed * 10 + digit;

    // Step 3: drop it. trunc cuts towards 0; floor would turn -12.3 into -13
    current = Math.trunc(current / 10);
    //> digit, reversed, current
  }

  if (reversed > 2 ** 31 - 1 || reversed < -(2 ** 31)) {
    return 0;
  }

  return reversed;
}

// DRY RUN of reverseInteger   (your own input: npm run dry 7 ...)
//   input: -120
//
//   digit | reversed | current
//   ------|----------|--------
//   0     | 0        | -12
//   -2    | -2       | -1
//   -1    | -21      | 0
//
//   answer: -21

// COMPARE
//   way              time   space   right when
//   Through text     O(d)   O(d)    quick scripts
//   Digit by digit   O(d)   O(1)    the default answer
//
// REMEMBER
//   % 10 reads the last digit, / 10 removes it, * 10 makes room.

module.exports = { reverseIntegerText, reverseInteger };
