// LeetCode 412 · Fizz Buzz (Easy)
// https://leetcode.com/problems/fizz-buzz/
//
// 1. IN PLAIN WORDS
//   For 1 to n: "Fizz" for multiples of 3, "Buzz" for multiples of 5, "FizzBuzz" for both,
//   otherwise the number as text.
//
// 2. EXAMPLES
//   5  -> ["1", "2", "Fizz", "4", "Buzz"]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Nothing is slow here. The trap is ORDER: test "both" first, or 15 stops at "Fizz".
//
// 4. THE PROPERTY
//   The word is built from independent parts, so each rule can add its own part.
//
// FROM YOUR NOTION
//   yours printed the lines. Returning a list makes it easy to test.

// ---------------------------------------------------------------
// WAY 1 · Test both first
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function fizzBuzzIf(n) {
  const result = [];

  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result.push("FizzBuzz");
    } else if (i % 3 === 0) {
      result.push("Fizz");
    } else if (i % 5 === 0) {
      result.push("Buzz");
    } else {
      result.push(String(i));
    }
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Build the word (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function fizzBuzz(n) {
  const result = [];

  for (let i = 1; i <= n; i++) {
    let text = "";

    if (i % 3 === 0) {
      text += "Fizz";
    }

    if (i % 5 === 0) {
      text += "Buzz";
    }

    if (text === "") {
      text = String(i); // no rule applied
    }

    result.push(text);
  }

  return result;
}

// COMPARE
//   way               time   space   right when
//   Test both first   O(n)   O(1)    the usual answer
//   Build the word    O(n)   O(1)    more rules may come, such as 7 -> "Bazz"
//
// REMEMBER
//   Most specific case first, or build the answer out of parts.

module.exports = { fizzBuzzIf, fizzBuzz };
