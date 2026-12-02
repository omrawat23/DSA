// Armstrong number: the sum of each digit raised to the number of digits equals n.
// JS concept: `**` is the power operator; reduce() sums an array.
function isArmstrong(n) {
  const digits = String(n).split("").map(Number);
  const size = digits.length;
  return digits.reduce((sum, d) => sum + d ** size, 0) === n;
}

module.exports = { isArmstrong };

if (require.main === module) {
  const n = Number(require("fs").readFileSync(0, "utf8").trim());
  console.log(isArmstrong(n) ? "true" : "false");
}

// Link: https://www.codingninjas.com/studio/problems/check-armstrong_589
