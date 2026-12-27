// LeetCode 271 · Encode and Decode Strings (Medium)
// https://leetcode.com/problems/encode-and-decode-strings/
//
// 1. IN PLAIN WORDS
//   encode(list) turns a list of strings into ONE string. decode(text) turns it back into the list.
//   The strings may contain any character at all.
//
// 2. EXAMPLES
//   ["a,b", "", "c"]  -> one string -> ["a,b", "", "c"]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Joining with a comma breaks as soon as a string contains a comma. Any separator has this problem.
//
// 4. THE PROPERTY
//   Don't look for a safe separator. Say in advance how LONG the next string is. Then the
//   decoder never has to guess, whatever the letters are.

// ---------------------------------------------------------------
// WAY 1 · Escape the separator
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
// "/" becomes "//", and each string ends with "/:". A lone "/:" can't appear by accident.
class EscapeCodec {
  encode(strings) {
    let text = "";

    for (const string of strings) {
      for (const char of string) {
        if (char === "/") {
          text += "//";
        } else {
          text += char;
        }
      }

      text += "/:";
    }

    return text;
  }

  decode(text) {
    const strings = [];
    let current = "";
    let i = 0;

    while (i < text.length) {
      if (text[i] !== "/") {
        current += text[i];
        i++;
        continue;
      }

      if (text[i + 1] === "/") {
        current += "/"; // an escaped slash
      } else {
        strings.push(current); // "/:" ends the string
        current = "";
      }

      i += 2;
    }

    return strings;
  }
}

// ---------------------------------------------------------------
// WAY 2 · Length first (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
class LengthCodec {
  encode(strings) {
    let text = "";

    for (const string of strings) {
      text += `${string.length}#${string}`; // "cat" -> "3#cat"
    }

    return text;
  }

  decode(text) {
    const strings = [];
    let i = 0;

    while (i < text.length) {
      // Step 1: the number before the next "#". We always stand at the start of a number,
      // so a "#" inside a string can't confuse us
      const hash = text.indexOf("#", i);
      const length = Number(text.slice(i, hash));

      // Step 2: take exactly that many characters
      const start = hash + 1;
      strings.push(text.slice(start, start + length));
      //> readsAt: i, length, string: text.slice(start, start + length)

      i = start + length;
    }

    return strings;
  }
}

// DRY RUN of LengthCodec   (your own input: npm run dry 271 ...)
//   input: ["a,b","","c"]
//
//   readsAt | length | string
//   --------|--------|-------
//   0       | 3      | a,b
//   5       | 0      | ""
//   7       | 1      | c

// COMPARE
//   way                    time   space   right when
//   Escape the separator   O(n)   O(n)    the text should stay readable
//   Length first           O(n)   O(n)    the default answer
//
// REMEMBER
//   Send the length before the content. Network protocols do the same.

module.exports = { EscapeCodec, LengthCodec };
