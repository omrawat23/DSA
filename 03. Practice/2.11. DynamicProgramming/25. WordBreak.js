// LeetCode 139 · Word Break (Medium)
// https://leetcode.com/problems/word-break/
//
// 1. IN PLAIN WORDS
//   Can the text be cut into words from the list? Words may be used again.
//
// 2. EXAMPLES
//   "leetcode", ["leet", "code"]                     -> true
//   "catsandog", ["cats", "dog", "sand", "and", "cat"]  -> false
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every first word and recursing on the rest. The same rest is tried many times.
//
// 4. THE PROPERTY
//   The rest depends only on where it starts, so there are n subproblems: "can the first i letters
//   be cut?" That's true if some shorter prefix can be cut and the piece after it is a word.

// ---------------------------------------------------------------
// WAY 1 · Every first word
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function wordBreakBrute(text, words) {
  if (text === "") {
    return true;
  }

  for (const word of words) {
    if (text.startsWith(word) && wordBreakBrute(text.slice(word.length), words)) {
      return true;
    }
  }

  return false;
}

// ---------------------------------------------------------------
// WAY 2 · Table over prefixes (write this one)
// time: O(n * words * L)   space: O(n)
// ---------------------------------------------------------------
// L = length of the longest word.
function wordBreak(text, words) {
  // canCut[end] = can the first "end" letters be cut into words?
  const canCut = new Array(text.length + 1).fill(false);
  canCut[0] = true; // nothing left to cut

  for (let end = 1; end <= text.length; end++) {
    for (const word of words) {
      const start = end - word.length;

      // Is this word the LAST piece, and could everything before it be cut?
      if (start >= 0 && canCut[start] && text.slice(start, end) === word) {
        canCut[end] = true;
        break;
      }
    }
    //> prefix: text.slice(0, end), canCut: canCut[end]
  }

  return canCut[text.length];
}

// DRY RUN of wordBreak   (your own input: npm run dry 139 ...)
//   input: "leetcode", ["leet","code"]
//
//   prefix   | canCut
//   ---------|-------
//   l        | false
//   le       | false
//   lee      | false
//   leet     | true
//   leetc    | false
//   leetco   | false
//   leetcod  | false
//   leetcode | true
//
//   answer: true

// COMPARE
//   way                   time               space   right when
//   Every first word      O(2^n)             O(n)    say it first
//   Table over prefixes   O(n * words * L)   O(n)    the default answer
//
// REMEMBER
//   Cutting a string: which piece came last, and was the part before it fine?

module.exports = { wordBreakBrute, wordBreak };
