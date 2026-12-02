// 7. Controlling loops: break, continue, and labels.

// break: leave the loop right away.
function firstNegativeIndex(arr) {
  let found = -1;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) {
      found = i;
      break;
    }
  }
  return found;
}

// continue: skip the rest of this iteration and go to the next one.
function sumSkippingMultiplesOf3(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0) continue;
    sum += i;
  }
  return sum;
}

// Labels: break out of BOTH nested loops at once (a plain break only exits the inner one).
function findInMatrix(matrix, target) {
  let pos = null;
  outer: for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix[r].length; c++) {
      if (matrix[r][c] === target) {
        pos = [r, c];
        break outer;
      }
    }
  }
  return pos;
}

// continue with a label: skip straight to the next outer iteration.
// Counts rows that contain no zeros.
function rowsWithoutZero(matrix) {
  let count = 0;
  rows: for (const row of matrix) {
    for (const x of row) {
      if (x === 0) continue rows;
    }
    count++;
  }
  return count;
}

// Inside a function, `return` exits every loop at once (often cleaner than labels).
function hasPairWithSum(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) return true;
    }
  }
  return false;
}

module.exports = { firstNegativeIndex, sumSkippingMultiplesOf3, findInMatrix, rowsWithoutZero, hasPairWithSum };

if (require.main === module) {
  console.log("first negative:", firstNegativeIndex([3, 1, -4, -1]));
  console.log("sum 1..10 skipping multiples of 3:", sumSkippingMultiplesOf3(10));
  console.log("find 5:", findInMatrix([[1, 2], [3, 4], [5, 6]], 5));
  console.log("rows without zero:", rowsWithoutZero([[1, 2], [0, 3], [4, 5]]));
  console.log("pair sums to 9:", hasPairWithSum([2, 7, 11], 9));
}
