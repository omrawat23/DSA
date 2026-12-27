// Most Common Character (Easy)
//
// 1. IN PLAIN WORDS
//   Return the character that appears most. On a tie, the one that appears first in the text.
//
// 2. EXAMPLES
//   "madamm"  -> "m"
//   "abba"    -> "a"   tie, and a comes first
//   ""        -> ""
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each character, scan the whole string to count it.
//   The inner loop only answers: "how many of these are there?"
//
// 4. THE PROPERTY
//   "What's my count so far?" is a lookup -> count everyone in one pass.
//
// FROM YOUR NOTION
//   this covers three of your pages: max character, count character occurrences, and
//   your one-pass object version. That one breaks ties differently: for "abba" it
//   returns "b", because b reaches 2 first.

// ---------------------------------------------------------------
// WAY 1 · Count each by scanning
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function maxCharacterBrute(text) {
  let best = "";
  let bestCount = 0;

  for (const char of text) {
    let count = 0;

    for (const other of text) {
      if (other === char) {
        count++;
      }
    }

    if (count > bestCount) {
      bestCount = count;
      best = char;
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Count in a Map, then pick (write this one)
// time: O(n)   space: O(k)
// ---------------------------------------------------------------
function maxCharacter(text) {
  // Step 1: character -> count
  const count = new Map();

  for (const char of text) {
    const oldCount = count.get(char) || 0;
    count.set(char, oldCount + 1);
  }

  // Step 2: a Map remembers insertion order, so > keeps the earliest on a tie
  let best = "";
  let bestCount = 0;

  for (const [char, times] of count) {
    //> char, times, best, bestCount
    if (times > bestCount) {
      bestCount = times;
      best = char;
    }
  }

  return best;
}

// DRY RUN of maxCharacter   (your own input: npm run dry max-character ...)
//   input: "madamm"
//
//   char | times | best | bestCount
//   -----|-------|------|----------
//   m    | 3     | ""   | 0
//   a    | 2     | m    | 3
//   d    | 1     | m    | 3
//
//   answer: m

// COMPARE
//   way                         time     space   right when
//   Count each by scanning      O(n^2)   O(1)    say it first
//   Count in a Map, then pick   O(n)     O(k)    the default answer
//
// REMEMBER
//   Count first, choose second. > keeps the first winner, >= keeps the last.

module.exports = { maxCharacterBrute, maxCharacter };
