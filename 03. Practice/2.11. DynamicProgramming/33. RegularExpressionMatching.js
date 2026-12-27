// LeetCode 10 · Regular Expression Matching (Hard)
// https://leetcode.com/problems/regular-expression-matching/
//
// 1. IN PLAIN WORDS
//   "." matches any letter. "x*" matches zero or more of x. Does the pattern match the WHOLE text?
//
// 2. EXAMPLES
//   "aab", "c*a*b"  -> true
//   "ab", ".*"      -> true
//   "aa", "a"       -> false
//
// 3. WHY THE FIRST IDEA IS SLOW
//   At every star, trying all possible numbers of repeats leads to the same (text left, pattern left).
//
// 4. THE PROPERTY
//   For "x*" there are only two choices: use it zero times and drop it, or use up one letter and KEEP
//   it. The state is a pair of positions -> n * m table.

// ---------------------------------------------------------------
// WAY 1 · Recursion
// time: exponential at worst   space: O(n + m)
// ---------------------------------------------------------------
function matchBrute(text, pattern) {
  if (pattern === "") {
    return text === "";
  }

  const firstFits = text !== "" && (pattern[0] === text[0] || pattern[0] === ".");

  if (pattern[1] === "*") {
    const useZero = matchBrute(text, pattern.slice(2));
    return useZero || (firstFits && matchBrute(text.slice(1), pattern));
  }

  return firstFits && matchBrute(text.slice(1), pattern.slice(1));
}

// ---------------------------------------------------------------
// WAY 2 · Table from the back (write this one)
// time: O(n * m)   space: O(n * m)
// ---------------------------------------------------------------
function isMatch(text, pattern) {
  // fits[i][j] = does text from i match pattern from j?
  const fits = [];

  for (let i = 0; i <= text.length; i++) {
    fits.push(new Array(pattern.length + 1).fill(false));
  }

  fits[text.length][pattern.length] = true; // nothing matches nothing

  // From the back, because each cell needs later positions
  for (let i = text.length; i >= 0; i--) {
    for (let j = pattern.length - 1; j >= 0; j--) {
      const letterFits = i < text.length && (pattern[j] === text[i] || pattern[j] === ".");

      if (pattern[j + 1] === "*") {
        const useZero = fits[i][j + 2];
        const useOne = letterFits && fits[i + 1][j]; // stay on the star
        fits[i][j] = useZero || useOne;
      } else {
        fits[i][j] = letterFits && fits[i + 1][j + 1];
      }
    }
    //> textFrom: text.slice(i), row: fits[i]
  }

  return fits[0][0];
}

// DRY RUN of isMatch   (your own input: npm run dry 10 ...)
//   input: "aab", "c*a*b"
//
//   textFrom | row
//   ---------|------------------------------------------
//   ""       | [false, false, false, false, false, true]
//   b        | [true, false, true, false, true, false]
//   ab       | [true, false, true, false, false, false]
//   aab      | [true, false, true, false, false, false]
//
//   answer: true

// COMPARE
//   way                   time                   space      right when
//   Recursion             exponential at worst   O(n + m)   say it first
//   Table from the back   O(n * m)               O(n * m)   the default answer
//
// REMEMBER
//   A star is a yes/no choice repeated: skip it, or eat one letter and stay.

module.exports = { matchBrute, isMatch };
