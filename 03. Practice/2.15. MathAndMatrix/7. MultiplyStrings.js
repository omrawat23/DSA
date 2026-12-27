// LeetCode 43 · Multiply Strings (Medium)
// https://leetcode.com/problems/multiply-strings/
//
// 1. IN PLAIN WORDS
//   Multiply two big numbers given as text, without turning them into numbers.
//
// 2. EXAMPLES
//   "123", "456"  -> "56088"
//   "0", "99"     -> "0"
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Adding the first number to itself that many times.
//
// 4. THE PROPERTY
//   Multiply as in school, digit by digit. The digit at i times the digit at j always lands at places
//   i + j and i + j + 1. So collect everything in one list of digits.

// ---------------------------------------------------------------
// WAY 1 · BigInt
// time: O(n * m)   space: O(n + m)
// ---------------------------------------------------------------
function multiplyBigInt(a, b) {
  return String(BigInt(a) * BigInt(b));
}

// ---------------------------------------------------------------
// WAY 2 · Digit by digit (write this one)
// time: O(n * m)   space: O(n + m)
// ---------------------------------------------------------------
function multiply(a, b) {
  // n digits times m digits has at most n + m digits
  const places = new Array(a.length + b.length).fill(0);

  // From the last digits to the first, so carries move left
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      const product = Number(a[i]) * Number(b[j]);
      const sum = product + places[i + j + 1];

      places[i + j + 1] = sum % 10; // the ones stay here
      places[i + j] += Math.floor(sum / 10); // the tens go one place left
    }
    //> digit: a[i], places
  }

  // Remove zeros at the front, but keep one if that's all there is
  const text = places.join("").replace(/^0+/, "");

  if (text === "") {
    return "0";
  }

  return text;
}

// DRY RUN of multiply   (your own input: npm run dry 43 ...)
//   input: "123", "456"
//
//   digit | places
//   ------|-------------------
//   3     | [0, 0, 1, 3, 6, 8]
//   2     | [0, 1, 0, 4, 8, 8]
//   1     | [0, 5, 6, 0, 8, 8]
//
//   answer: 56088

// COMPARE
//   way              time       space      right when
//   BigInt           O(n * m)   O(n + m)   a quick check, not allowed in the interview
//   Digit by digit   O(n * m)   O(n + m)   the default answer
//
// REMEMBER
//   Digit i times digit j -> places i + j and i + j + 1.

module.exports = { multiplyBigInt, multiply };
