// LeetCode 678 · Valid Parenthesis String (Medium)
// https://leetcode.com/problems/valid-parenthesis-string/
//
// 1. IN PLAIN WORDS
//   The text has (, ) and *. Each * can be (, ) or nothing. Can the text be made valid?
//
// 2. EXAMPLES
//   "(*))"  -> true
//   "(()"   -> false
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying three meanings for every *: 3^n.
//
// 4. THE PROPERTY
//   Only the number of open brackets matters. With stars it's a RANGE of possible numbers, from low to
//   high, without holes. Move both ends.

// ---------------------------------------------------------------
// WAY 1 · Three choices per star
// time: O(3^n)   space: O(n)
// ---------------------------------------------------------------
function starBrute(text, index = 0, open = 0) {
  if (open < 0) {
    return false;
  }

  if (index === text.length) {
    return open === 0;
  }

  const canOpen = text[index] !== ")" && starBrute(text, index + 1, open + 1);
  const canClose = text[index] !== "(" && starBrute(text, index + 1, open - 1);
  const canSkip = text[index] === "*" && starBrute(text, index + 1, open);

  return canOpen || canClose || canSkip;
}

// ---------------------------------------------------------------
// WAY 2 · Lowest and highest (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function checkValidString(text) {
  let low = 0; // fewest brackets that may be open
  let high = 0; // most brackets that may be open

  for (const char of text) {
    if (char === "(") {
      low++;
      high++;
    } else if (char === ")") {
      low--;
      high--;
    } else {
      low--; // the star closes one
      high++; // or opens one
    }
    //> char, low, high

    // Even if every star opened one, there are too many )
    if (high < 0) {
      return false;
    }

    // Fewer than 0 open isn't allowed, so those choices are dropped
    low = Math.max(low, 0);
  }

  return low === 0;
}

// DRY RUN of checkValidString   (your own input: npm run dry 678 ...)
//   input: "(*))"
//
//   char | low | high
//   -----|-----|-----
//   (    | 1   | 1
//   *    | 0   | 2
//   )    | -1  | 1
//   )    | -1  | 0
//
//   answer: true

// COMPARE
//   way                      time     space   right when
//   Three choices per star   O(3^n)   O(n)    say it first
//   Lowest and highest       O(n)     O(1)    the default answer
//
// REMEMBER
//   Many possibilities that form a range -> carry only its two ends.

module.exports = { starBrute, checkValidString };
