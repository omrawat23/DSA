// LeetCode 22 · Generate Parentheses (Medium)
// https://leetcode.com/problems/generate-parentheses/
//
// 1. IN PLAIN WORDS
//   List every correct way to write n pairs of brackets.
//
// 2. EXAMPLES
//   2  -> ["(())", "()()"]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Building all 2^(2n) strings and testing each one.
//
// 4. THE PROPERTY
//   Never build a wrong one. "(" is allowed while some are left. ")" is allowed only if an open one is
//   waiting for it.

// ---------------------------------------------------------------
// WAY 1 · Build all, keep the valid ones
// time: O(n * 4^n)   space: O(n) + output
// ---------------------------------------------------------------
function isCorrect(text) {
  let open = 0;

  for (const bracket of text) {
    if (bracket === "(") {
      open++;
    } else {
      open--;
    }

    if (open < 0) {
      return false;
    }
  }

  return open === 0;
}

function parenthesesBrute(n) {
  const result = [];

  function build(text) {
    if (text.length === 2 * n) {
      if (isCorrect(text)) {
        result.push(text);
      }

      return;
    }

    build(text + "(");
    build(text + ")");
  }

  build("");

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Only allowed steps (write this one)
// time: O(n * answers)   space: O(n) + output
// ---------------------------------------------------------------
function generateParentheses(n) {
  const result = [];

  function build(text, open, close) {
    if (text.length === 2 * n) {
      result.push(text);
      //> found: text
      return;
    }

    if (open < n) {
      build(text + "(", open + 1, close);
    }

    if (close < open) {
      build(text + ")", open, close + 1);
    }
  }

  build("", 0, 0);

  return result;
}

// DRY RUN of generateParentheses   (your own input: npm run dry 22 ...)
//   input: 3
//
//   found
//   ------
//   ((()))
//   (()())
//   (())()
//   ()(())
//   ()()()
//
//   answer: [((())), (()()), (())(), ()(()), ()()()]

// COMPARE
//   way                              time             space           right when
//   Build all, keep the valid ones   O(n * 4^n)       O(n) + output   say it first
//   Only allowed steps               O(n * answers)   O(n) + output   the default answer
//
// REMEMBER
//   Cut wrong branches at once. Strings are copied on +, so there is nothing to undo.

module.exports = { parenthesesBrute, generateParentheses };
