// LeetCode 150 · Evaluate Reverse Polish Notation (Medium)
// https://leetcode.com/problems/evaluate-reverse-polish-notation/
//
// 1. IN PLAIN WORDS
//   Numbers come first, then the operator that uses the last two results. Division cuts towards 0.
//
// 2. EXAMPLES
//   ["2", "1", "+", "3", "*"]   -> 9   (2 + 1) * 3
//   ["4", "13", "5", "/", "+"]  -> 6   4 + (13 / 5)
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Finding the first operator, replacing three items by one, and starting again shifts the list each time.
//
// 4. THE PROPERTY
//   An operator always uses the two MOST RECENT values. Most recent first = stack.

// ---------------------------------------------------------------
// Helpers (used by several ways)
// ---------------------------------------------------------------
function calculate(a, operator, b) {
  if (operator === "+") {
    return a + b;
  }

  if (operator === "-") {
    return a - b;
  }

  if (operator === "*") {
    return a * b;
  }

  return Math.trunc(a / b); // towards 0. floor would turn -0.5 into -1
}

const OPERATORS = new Set(["+", "-", "*", "/"]);

// ---------------------------------------------------------------
// WAY 1 · Replace the first operator
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function rpnBrute(tokens) {
  const items = [...tokens];

  while (items.length > 1) {
    const at = items.findIndex((item) => OPERATORS.has(item));
    const a = Number(items[at - 2]);
    const b = Number(items[at - 1]);

    items.splice(at - 2, 3, calculate(a, items[at], b));
  }

  return Number(items[0]);
}

// ---------------------------------------------------------------
// WAY 2 · Stack (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function evalRpn(tokens) {
  const stack = [];

  for (const token of tokens) {
    if (!OPERATORS.has(token)) {
      stack.push(Number(token));
    } else {
      // The top is the SECOND operand. This order matters for - and /
      const b = stack.pop();
      const a = stack.pop();
      stack.push(calculate(a, token, b));
    }
    //> token, stack
  }

  return stack.pop();
}

// DRY RUN of evalRpn   (your own input: npm run dry 150 ...)
//   input: ["2","1","+","3","*"]
//
//   token | stack
//   ------|-------
//   2     | [2]
//   1     | [2, 1]
//   +     | [3]
//   3     | [3, 3]
//   *     | [9]
//
//   answer: 9

// COMPARE
//   way                          time     space   right when
//   Replace the first operator   O(n^2)   O(n)    seeing the idea
//   Stack                        O(n)     O(n)    the default answer
//
// REMEMBER
//   Pop b first, then a.

module.exports = { rpnBrute, evalRpn };
