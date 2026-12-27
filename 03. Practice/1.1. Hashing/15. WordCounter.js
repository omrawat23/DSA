// Word Instance Counter (Easy)
//
// 1. IN PLAIN WORDS
//   Count how often each word appears. Ignore case and punctuation.
//   Return [word, count] pairs.
//
// 2. EXAMPLES
//   "Hello my name name name is huxn"  -> name 3, all the others 1
//   "It's 5, it's 5!"                  -> it 2, s 2, 5 2   an apostrophe splits a word here
//
// 3. WHY THE FIRST IDEA IS SLOW
//   List the words, then for each different word scan the list again to count it.
//
// 4. THE PROPERTY
//   Counting is a lookup: "what's this word's count so far?" -> Map, one pass.
//
// FROM YOUR NOTION
//   you built words letter by letter (way 2). The trick was reading one step past
//   the end as a space, so the last word gets saved too.

// ---------------------------------------------------------------
// WAY 1 · Scan the list for each word
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function wordCounterBrute(text) {
  const words = text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const result = [];

  for (const word of new Set(words)) {
    const matches = words.filter((other) => other === word);
    result.push([word, matches.length]);
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Build words letter by letter (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function wordCounter(text) {
  const count = new Map();
  let word = "";

  // <= on purpose: one extra step, treated as a space, closes the last word
  for (let i = 0; i <= text.length; i++) {
    let char = " ";

    if (i < text.length) {
      char = text[i].toLowerCase();
    }

    const isLetter = char >= "a" && char <= "z";
    const isDigit = char >= "0" && char <= "9";

    if (isLetter || isDigit) {
      word += char; // still inside a word
      continue;
    }

    // The word just ended. word is "" when there are several separators in a row
    if (word !== "") {
      const oldCount = count.get(word) || 0;
      count.set(word, oldCount + 1);
      word = "";
    }
  }

  return [...count.entries()];
}

// ---------------------------------------------------------------
// WAY 3 · Regular expression + Map
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function wordCounterRegex(text) {
  // match() returns null when nothing matches, so fall back to []
  const words = text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const count = new Map();

  for (const word of words) {
    const oldCount = count.get(word) || 0;
    count.set(word, oldCount + 1);
  }

  return [...count.entries()];
}

// COMPARE
//   way                            time     space   right when
//   Scan the list for each word    O(n^2)   O(n)    tiny texts
//   Build words letter by letter   O(n)     O(n)    no regular expressions
//   Regular expression + Map       O(n)     O(n)    everyday code
//
// REMEMBER
//   When you build pieces in a loop, don't forget the last piece after the loop ends.
//   JS trap: with a plain object, the word "constructor" is already "in" it. Use a Map.

module.exports = { wordCounterBrute, wordCounter, wordCounterRegex };
