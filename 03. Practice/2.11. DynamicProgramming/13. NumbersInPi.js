// Numbers in Pi (Hard)
// On your AlgoExpert list: number 54
//
// 1. IN PLAIN WORDS
//   Cut a string of digits into pieces that are all in a list of favourite numbers. What's the
//   smallest number of cuts? Impossible -> -1.
//
// 2. EXAMPLES
//   "3141592", ["314", "49", "9001", "15926535", "14", "9323", "159", "2", "3"]  -> 2   314|159|2
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Try every first piece, then solve the rest. The same "rest" is solved many times.
//
// 4. THE PROPERTY
//   The rest depends only on where it starts, so there are only n different subproblems.
//   And "is this piece a favourite?" is a lookup -> Set.

// ---------------------------------------------------------------
// WAY 1 · Every first piece
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function pieces(text, numbers) {
  if (text === "") {
    return 0;
  }

  let best = Infinity;

  for (let end = 1; end <= text.length; end++) {
    if (numbers.includes(text.slice(0, end))) {
      best = Math.min(best, 1 + pieces(text.slice(end), numbers));
    }
  }

  return best;
}

function piBrute(text, numbers) {
  const best = pieces(text, numbers);

  if (best === Infinity) {
    return -1;
  }

  return best - 1; // 3 pieces need 2 cuts
}

// ---------------------------------------------------------------
// WAY 2 · Table over ends (write this one)
// time: O(n^3)   space: O(n + numbers)
// ---------------------------------------------------------------
// n^2 pieces, and cutting out a piece costs up to n.
function numbersInPi(text, numbers) {
  const favourites = new Set(numbers);

  // fewest[end] = fewest pieces that cover the first "end" digits
  const fewest = new Array(text.length + 1).fill(Infinity);
  fewest[0] = 0;

  for (let end = 1; end <= text.length; end++) {
    for (let start = 0; start < end; start++) {
      const lastPiece = text.slice(start, end);

      if (favourites.has(lastPiece)) {
        fewest[end] = Math.min(fewest[end], fewest[start] + 1);
      }
    }
    //> covered: text.slice(0, end), pieces: fewest[end]
  }

  if (fewest[text.length] === Infinity) {
    return -1;
  }

  return fewest[text.length] - 1;
}

// DRY RUN of numbersInPi   (your own input: npm run dry numbers-in-pi ...)
//   input: "3141592", ["314","49","9001","15926535","14","9323","159","2","3"]
//
//   covered | pieces
//   --------|---------
//   3       | 1
//   31      | Infinity
//   314     | 1
//   3141    | Infinity
//   31415   | Infinity
//   314159  | 2
//   3141592 | 3
//
//   answer: 2

// COMPARE
//   way                 time     space            right when
//   Every first piece   O(2^n)   O(n)             say it first
//   Table over ends     O(n^3)   O(n + numbers)   the default answer
//
// FOLLOW-UPS
//   Word Break (LC 139)? The same table with true/false instead of a count.
//
// REMEMBER
//   Cutting a string: try every LAST piece, reuse the answer for what's before it.

module.exports = { piBrute, numbersInPi };
