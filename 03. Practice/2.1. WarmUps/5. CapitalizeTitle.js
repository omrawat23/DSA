// LeetCode 2129 · Capitalize the Title (Easy)
// https://leetcode.com/problems/capitalize-the-title/
//
// 1. IN PLAIN WORDS
//   Capitalize the first letter of each word and make the rest lowercase.
//   Words of one or two letters are all lowercase. Words are split by single spaces.
//
// 2. EXAMPLES
//   "capiTalIze tHe titLe"        -> "Capitalize The Title"
//   "First leTTeR of EACH Word"   -> "First Letter of Each Word"
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Nothing is slow. The hard part is handling the word that ends the text.
//
// 4. THE PROPERTY
//   Each word can be handled on its own, so split first, fix each word, join.
//
// FROM YOUR NOTION
//   this covers your pages Sentence Capitalization and Capitalize First Letter. In your
//   "not two-letter words" version each word was added twice: letter by letter, and
//   again at the space. Your last LeetCode version is correct.

// ---------------------------------------------------------------
// WAY 1 · Split, fix, join (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function capitalizeTitle(title) {
  const words = title.toLowerCase().split(" ");
  const result = [];

  for (const word of words) {
    if (word.length <= 2) {
      result.push(word);
      continue;
    }

    const first = word[0].toUpperCase();
    const rest = word.slice(1);
    result.push(first + rest);
  }

  return result.join(" ");
}

// ---------------------------------------------------------------
// WAY 2 · One scan, no split
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function capitalizeTitleScan(title) {
  const lower = title.toLowerCase();
  let result = "";
  let start = 0; // where the current word begins

  // One step past the end closes the last word
  for (let i = 0; i <= lower.length; i++) {
    const wordEnded = i === lower.length || lower[i] === " ";

    if (!wordEnded) {
      continue;
    }

    const word = lower.slice(start, i);

    if (word.length > 2) {
      result += word[0].toUpperCase() + word.slice(1);
    } else {
      result += word;
    }

    if (i < lower.length) {
      result += " ";
    }

    start = i + 1;
  }

  return result;
}

// COMPARE
//   way                  time   space   right when
//   Split, fix, join     O(n)   O(n)    the default answer
//   One scan, no split   O(n)   O(n)    split isn't allowed
//
// FOLLOW-UPS
//   Capitalize sentences instead? Keep a flag that turns on after . ! or ? and off after a letter.
//
// REMEMBER
//   Collect the whole word first, then decide. You can't know its length from its first letter.

module.exports = { capitalizeTitle, capitalizeTitleScan };
