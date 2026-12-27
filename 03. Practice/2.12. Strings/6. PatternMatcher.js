// Pattern Matcher (Hard)
// On your AlgoExpert list: number 70
//
// 1. IN PLAIN WORDS
//   The pattern contains only x and y. Which texts can replace x and y so that the pattern becomes
//   the string? Return [x, y], or [] if impossible. A letter missing from the pattern gives "".
//   A letter that is present can't be empty. If several answers work, take the shortest x.
//
// 2. EXAMPLES
//   "xxyxxy", "gogopowerrangergogopowerranger"  -> ["go", "powerranger"]
//   "yxx", "abaa"                               -> ["a", "ab"]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every length for x together with every length for y.
//
// 4. THE PROPERTY
//   The total length ties them together:
//     count of x * length of x + count of y * length of y = length of the string
//   So choosing the length of x decides the length of y. One loop is enough.

// ---------------------------------------------------------------
// Helpers (used by several ways)
// ---------------------------------------------------------------
// With known lengths, read x and y from the string and check the whole pattern
function tryLengths(pattern, text, xLength, yLength) {
  let x = "";
  let y = "";
  let position = 0;

  for (const letter of pattern) {
    let length = yLength;

    if (letter === "x") {
      length = xLength;
    }

    const piece = text.slice(position, position + length);
    position += length;

    if (letter === "x") {
      if (x !== "" && x !== piece) {
        return null; // two different texts for x
      }

      x = piece;
    } else {
      if (y !== "" && y !== piece) {
        return null;
      }

      y = piece;
    }
  }

  if (position !== text.length) {
    return null;
  }

  return [x, y];
}

function countLetter(pattern, letter) {
  return [...pattern].filter((other) => other === letter).length;
}

// ---------------------------------------------------------------
// WAY 1 · Every pair of lengths
// time: O(n^2 * (n + m))   space: O(n)
// ---------------------------------------------------------------
function patternBrute(pattern, text) {
  const hasX = pattern.includes("x");
  const hasY = pattern.includes("y");

  for (let xLength = 0; xLength <= text.length; xLength++) {
    for (let yLength = 0; yLength <= text.length; yLength++) {
      // Length 0 exactly when the letter is missing
      const xAllowed = xLength > 0 === hasX;
      const yAllowed = yLength > 0 === hasY;

      if (!xAllowed || !yAllowed) {
        continue;
      }

      const found = tryLengths(pattern, text, xLength, yLength);

      if (found !== null) {
        return found;
      }
    }
  }

  return [];
}

// ---------------------------------------------------------------
// WAY 2 · Work out y's length (write this one)
// time: O(n * (n + m))   space: O(n)
// ---------------------------------------------------------------
function patternMatcher(pattern, text) {
  const xCount = countLetter(pattern, "x");
  const yCount = countLetter(pattern, "y");

  // Only one letter in the pattern: its length is decided straight away
  if (xCount === 0 || yCount === 0) {
    const length = text.length / pattern.length;

    if (!Number.isInteger(length) || length === 0) {
      return [];
    }

    return tryLengths(pattern, text, length, length) || [];
  }

  for (let xLength = 1; xLength * xCount < text.length; xLength++) {
    // What's left must be shared equally by all the y's
    const left = text.length - xLength * xCount;
    const yLength = left / yCount;
    //> xLength, leftForY: left, yLength

    if (!Number.isInteger(yLength)) {
      continue;
    }

    const found = tryLengths(pattern, text, xLength, yLength);

    if (found !== null) {
      return found;
    }
  }

  return [];
}

// DRY RUN of patternMatcher   (your own input: npm run dry pattern-matcher ...)
//   input: "xxyxxy", "gogopowerrangergogopowerranger"
//
//   xLength | leftForY | yLength
//   --------|----------|--------
//   1       | 26       | 13
//   2       | 22       | 11
//
//   answer: [go, powerranger]

// COMPARE
//   way                     time               space   right when
//   Every pair of lengths   O(n^2 * (n + m))   O(n)    say it first
//   Work out y's length     O(n * (n + m))     O(n)    the default answer
//
// REMEMBER
//   Two unknowns and one equation: loop over one, compute the other.

module.exports = { patternBrute, patternMatcher };
