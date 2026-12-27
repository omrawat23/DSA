// Count Vowels (Easy)
//
// 1. IN PLAIN WORDS
//   How many vowels (a, e, i, o, u) does the text contain? Capitals count too.
//
// 2. EXAMPLES
//   "Hi There!"  -> 3
//   "why?"       -> 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Comparing each letter with five vowels is a tiny search.
//
// 4. THE PROPERTY
//   "Is this a vowel?" is a lookup -> Set. It also keeps the condition short.
//
// FROM YOUR NOTION
//   yours also counted each vowel in a map that was never returned, so it isn't needed here.

// ---------------------------------------------------------------
// WAY 1 · Five comparisons
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function countVowelsIf(text) {
  let count = 0;

  for (const char of text.toLowerCase()) {
    if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
      count++;
    }
  }

  return count;
}

// ---------------------------------------------------------------
// WAY 2 · Set (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function countVowels(text) {
  const vowels = new Set(["a", "e", "i", "o", "u"]);
  let count = 0;

  for (const char of text.toLowerCase()) {
    if (vowels.has(char)) {
      count++;
    }
  }

  return count;
}

// ---------------------------------------------------------------
// WAY 3 · Regular expression
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function countVowelsRegex(text) {
  const matches = text.match(/[aeiou]/gi); // null when there are none

  if (matches === null) {
    return 0;
  }

  return matches.length;
}

// COMPARE
//   way                  time   space   right when
//   Five comparisons     O(n)   O(1)    first version
//   Set                  O(n)   O(1)    the default answer
//   Regular expression   O(n)   O(n)    everyday code
//
// REMEMBER
//   A long chain of === || === is really a membership question: use a Set.

module.exports = { countVowelsIf, countVowels, countVowelsRegex };
