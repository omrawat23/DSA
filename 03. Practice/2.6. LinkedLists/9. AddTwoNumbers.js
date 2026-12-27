// LeetCode 2 · Add Two Numbers (Medium)
// https://leetcode.com/problems/add-two-numbers/
//
// 1. IN PLAIN WORDS
//   Two numbers are stored as lists with the LAST digit first. Return their sum in the same form.
//
// 2. EXAMPLES
//   2 -> 4 -> 3 (342) plus 5 -> 6 -> 4 (465)  gives  7 -> 0 -> 8 (807)
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Turning the lists into JS numbers is wrong above 2^53, where numbers lose digits.
//
// 4. THE PROPERTY
//   Adding on paper goes from the last digit to the first and carries 1. The lists are already in
//   that order.

// ---------------------------------------------------------------
// WAY 1 · Through BigInt
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function addThroughBigInt(a, b) {
  function toBigInt(head) {
    let digits = "";
    let node = head;

    while (node !== null) {
      digits = node.value + digits; // the last digit came first
      node = node.next;
    }

    return BigInt(digits);
  }

  const sum = String(toBigInt(a) + toBigInt(b));
  let head = null;

  for (const digit of sum) {
    head = { value: Number(digit), next: head };
  }

  return head;
}

// ---------------------------------------------------------------
// WAY 2 · Digit by digit (write this one)
// time: O(n)   space: O(1) extra
// ---------------------------------------------------------------
function addTwoNumbers(a, b) {
  const dummy = { value: null, next: null };
  let tail = dummy;
  let carry = 0;

  // "carry" keeps the loop alive for a last 1, as in 99 + 1
  while (a !== null || b !== null || carry > 0) {
    let sum = carry;

    if (a !== null) {
      sum += a.value;
      a = a.next;
    }

    if (b !== null) {
      sum += b.value;
      b = b.next;
    }

    const digit = sum % 10;
    carry = Math.floor(sum / 10);
    tail.next = { value: digit, next: null };
    tail = tail.next;
    //> sum, digit, carry
  }

  return dummy.next;
}

// DRY RUN of addTwoNumbers   (your own input: npm run dry 2 ...)
//   input: [2,4,3], [5,6,4]
//
//   sum | digit | carry
//   ----|-------|------
//   7   | 7     | 0
//   10  | 0     | 1
//   8   | 8     | 0
//
//   answer: [7, 0, 8]

// COMPARE
//   way              time     space        right when
//   Through BigInt   O(n^2)   O(n)         a quick check
//   Digit by digit   O(n)     O(1) extra   the default answer
//
// REMEMBER
//   Loop while a, b OR carry is left.

module.exports = { addThroughBigInt, addTwoNumbers };
