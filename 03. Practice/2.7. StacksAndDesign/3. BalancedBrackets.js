// LeetCode 20 · Valid Parentheses (Balanced Brackets) (Easy)
// https://leetcode.com/problems/valid-parentheses/
// On your AlgoExpert list: number 37
//
// 1. IN PLAIN WORDS
//   Is every ( [ { closed by the right partner, in the right order?
//
// 2. EXAMPLES
//   "([]){}"  -> true
//   "([)]"    -> false   crossed
//   "("       -> false   never closed
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Deleting "()", "[]" and "{}" again and again works, but re-reads the text each time.
//
// 4. THE PROPERTY
//   The bracket opened LAST must be closed FIRST. Last in, first out is a stack.

// ---------------------------------------------------------------
// WAY 1 · Delete matching pairs
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function isValidBrute(text) {
  let current = text;
  let before = null;

  while (current !== before) {
    before = current;
    current = current.replace("()", "").replace("[]", "").replace("{}", "");
  }

  return current === "";
}

// ---------------------------------------------------------------
// WAY 2 · Stack (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function isValid(text) {
  const partner = new Map();
  partner.set(")", "(");
  partner.set("]", "[");
  partner.set("}", "{");

  const stack = [];

  for (const bracket of text) {
    //> bracket, stackBefore: stack
    // Step 1: an opening bracket waits for its partner
    if (!partner.has(bracket)) {
      stack.push(bracket);
      continue;
    }

    // Step 2: a closing one must match the most recent opening one.
    // pop() on an empty stack gives undefined, which never matches
    const lastOpened = stack.pop();

    if (lastOpened !== partner.get(bracket)) {
      return false;
    }
  }

  // Step 3: anything still waiting was never closed
  return stack.length === 0;
}

// DRY RUN of isValid   (your own input: npm run dry 20 ...)
//   input: "([]){}"
//
//   bracket | stackBefore
//   --------|------------
//   (       | []
//   [       | [(]
//   ]       | [(, []
//   )       | [(]
//   {       | []
//   }       | [{]
//
//   answer: true

// COMPARE
//   way                     time     space   right when
//   Delete matching pairs   O(n^2)   O(n)    seeing the idea
//   Stack                   O(n)     O(n)    the default answer
//
// REMEMBER
//   "The most recent one first" -> stack. Check for leftovers at the end.

module.exports = { isValidBrute, isValid };
