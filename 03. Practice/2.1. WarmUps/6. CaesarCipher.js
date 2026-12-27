// Caesar Cipher Encryptor (Easy)
// On your AlgoExpert list: number 14
//
// 1. IN PLAIN WORDS
//   Move every lowercase letter forward by key places. After z comes a again.
//
// 2. EXAMPLES
//   "xyz", 2   -> "zab"
//   "abc", 26  -> "abc"   26 steps is a full circle
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Stepping one letter at a time takes key steps per letter, and key can be huge.
//
// 4. THE PROPERTY
//   The alphabet is a circle of 26, so only key % 26 matters.

// ---------------------------------------------------------------
// WAY 1 · One step at a time
// time: O(n * key)   space: O(n)
// ---------------------------------------------------------------
function caesarBrute(text, key) {
  let result = "";

  for (const letter of text) {
    let current = letter;

    for (let step = 0; step < key; step++) {
      if (current === "z") {
        current = "a";
      } else {
        current = String.fromCharCode(current.charCodeAt(0) + 1);
      }
    }

    result += current;
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Remainder (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function caesarCipher(text, key) {
  const codeOfA = "a".charCodeAt(0); // 97
  let result = "";

  for (let i = 0; i < text.length; i++) {
    // Step 1: letter -> 0 to 25
    const position = text.charCodeAt(i) - codeOfA;

    // Step 2: move around the circle
    const moved = (position + key) % 26;

    // Step 3: 0 to 25 -> letter
    const letter = String.fromCharCode(moved + codeOfA);
    //> from: text[i], position, moved, to: letter
    result += letter;
  }

  return result;
}

// DRY RUN of caesarCipher   (your own input: npm run dry caesar-cipher ...)
//   input: "xyz", 2
//
//   from | position | moved | to
//   -----|----------|-------|---
//   x    | 23       | 25    | z
//   y    | 24       | 0     | a
//   z    | 25       | 1     | b
//
//   answer: zab

// COMPARE
//   way                  time         space   right when
//   One step at a time   O(n * key)   O(n)    seeing the idea
//   Remainder            O(n)         O(n)    the default answer
//
// REMEMBER
//   Going around in circles -> remainder. Shift to 0-based first, then % size.

module.exports = { caesarBrute, caesarCipher };
