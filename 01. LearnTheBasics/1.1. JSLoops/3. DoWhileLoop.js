// 3. The `do...while` loop: the body runs first, then the condition is checked.
// It always runs at least once, which a plain while loop doesn't guarantee.

// Digits of n as an array. do...while handles n = 0 for free (gives [0]),
// whereas a plain while (n > 0) would return [].
function digitsOf(n) {
  n = Math.abs(n);
  const digits = [];
  do {
    digits.unshift(n % 10);
    n = Math.floor(n / 10);
  } while (n > 0);
  return digits;
}

// Same idea for converting to any base (2..36).
function toBase(n, base) {
  const symbols = "0123456789abcdefghijklmnopqrstuvwxyz";
  let out = "";
  do {
    out = symbols[n % base] + out;
    n = Math.floor(n / base);
  } while (n > 0);
  return out;
}

// Comparison: how many times each loop body runs when the condition is false from the start.
function runsWhenFalse() {
  let whileRuns = 0;
  while (false) whileRuns++;
  let doWhileRuns = 0;
  do doWhileRuns++; while (false);
  return { whileRuns, doWhileRuns }; // { whileRuns: 0, doWhileRuns: 1 }
}

module.exports = { digitsOf, toBase, runsWhenFalse };

if (require.main === module) {
  console.log("digits of 9081:", digitsOf(9081), "digits of 0:", digitsOf(0));
  console.log("10 in base 2:", toBase(10, 2), "255 in base 16:", toBase(255, 16));
  console.log("runs when false:", runsWhenFalse());
}
