// Print x..1 with recursion (no loops).
function printNos(x) {
  const result = [];
  const recur = (i) => {
    if (i === 0) return;
    result.push(i);
    recur(i - 1);
  };
  recur(x);
  return result;
}

module.exports = { printNos };

// Link: https://www.codingninjas.com/studio/problems/n-to-1-without-loop_8357243
