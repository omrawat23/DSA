// LeetCode 238 · Product of Array Except Self (Medium)
// https://leetcode.com/problems/product-of-array-except-self/
// Also read: https://allahabadi.dev/blogs/dsa-interview-questions/product-of-array-except-self-javascript/
//
// 1. IN PLAIN WORDS
//   For each position, multiply everything EXCEPT the number at that position.
//   Traps: "except self" is about the position, so other equal values still count.
//          LeetCode bans division and wants O(n).
//
// 2. EXAMPLES
//   [1, 2, 3, 4]       -> [24, 12, 8, 6]
//   [-1, 1, 0, -3, 3]  -> [0, 0, 9, 0, 0]   only the zero's own slot avoids the zero
//   [0, 0]             -> [0, 0]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each position, multiply all the others.
//   Neighbouring answers share almost all of their work: the stretch on the left
//   and the stretch on the right are multiplied again and again.
//
// 4. THE PROPERTY
//   everything except i = (everything left of i) * (everything right of i)
//   Each side is a running product. That's a prefix sum with * in place of +.

// ---------------------------------------------------------------
// WAY 1 · Multiply the others                 O(n^2) time, O(1) extra
// ---------------------------------------------------------------
function productExceptSelfBrute(nums) {
  const answer = [];

  for (let i = 0; i < nums.length; i++) {
    let product = 1;

    for (let j = 0; j < nums.length; j++) {
      if (j !== i) {
        product *= nums[j];
      }
    }

    answer.push(product);
  }

  return answer;
}

// ---------------------------------------------------------------
// WAY 2 · Total product, then divide            O(n) time, O(1) extra
// ---------------------------------------------------------------
// Not allowed on LeetCode, but the first thing people think of. Zeros need care:
//   no zeros   -> total / nums[i]
//   one zero   -> only the zero's slot is non-zero
//   two zeros  -> every slot is 0
function productExceptSelfDivide(nums) {
  // Step 1: product of the non-zero numbers, and how many zeros there are
  let product = 1;
  let zeros = 0;

  for (const num of nums) {
    if (num === 0) {
      zeros++;
    } else {
      product *= num;
    }
  }

  // Step 2: decide each slot
  const answer = [];

  for (const num of nums) {
    if (zeros >= 2) {
      answer.push(0);
    } else if (zeros === 1) {
      if (num === 0) {
        answer.push(product);
      } else {
        answer.push(0);
      }
    } else {
      answer.push(product / num);
    }
  }

  return answer;
}

// ---------------------------------------------------------------
// WAY 3 · Left and right arrays                 O(n) time, O(n) extra
// ---------------------------------------------------------------
// The property written out directly. Understand this one before way 4.
function productExceptSelfArrays(nums) {
  const n = nums.length;

  // Nothing is outside the ends, and multiplying nothing gives 1
  const leftOf = new Array(n).fill(1);
  const rightOf = new Array(n).fill(1);

  // Step 1: left products, moving right
  for (let i = 1; i < n; i++) {
    leftOf[i] = leftOf[i - 1] * nums[i - 1];
  }

  // Step 2: right products, moving left
  for (let i = n - 2; i >= 0; i--) {
    rightOf[i] = rightOf[i + 1] * nums[i + 1];
  }
  //> nums, leftOf, rightOf

  // Step 3: join the two sides
  const answer = [];

  for (let i = 0; i < n; i++) {
    answer.push(leftOf[i] * rightOf[i]);
  }

  return answer;
}

// DRY RUN of productExceptSelfArrays   (your own input: npm run dry 238 ...)
//   input: [1,2,3,4]
//
//   nums         | leftOf       | rightOf
//   -------------|--------------|---------------
//   [1, 2, 3, 4] | [1, 1, 2, 6] | [24, 12, 4, 1]
//
//   answer: [24, 12, 8, 6]

// ---------------------------------------------------------------
// WAY 4 · Two sweeps, one array (write this one) O(n) time, O(1) extra
// ---------------------------------------------------------------
// The answer array can hold the left products itself, and the right side
// only needs one running number. The output doesn't count as extra space.
function productExceptSelf(nums) {
  const answer = new Array(nums.length).fill(1);

  // Step 1: sweep right, writing the product of everything before i
  let left = 1;

  for (let i = 0; i < nums.length; i++) {
    answer[i] = left; // write first...
    left *= nums[i]; // ...then include nums[i], for the next slot
    //> sweep: "right", i, num: nums[i], answer, running: left
  }

  // Step 2: sweep left, multiplying in the product of everything after i
  let right = 1;

  for (let i = nums.length - 1; i >= 0; i--) {
    answer[i] *= right;
    right *= nums[i];
    //> sweep: "left", i, num: nums[i], answer, running: right
  }

  return answer;
}

// DRY RUN of productExceptSelf   (your own input: npm run dry 238 ...)
//   input: [1,2,3,4]
//
//   sweep | i | num | answer         | running
//   ------|---|-----|----------------|--------
//   right | 0 | 1   | [1, 1, 1, 1]   | 1
//   right | 1 | 2   | [1, 1, 1, 1]   | 2
//   right | 2 | 3   | [1, 1, 2, 1]   | 6
//   right | 3 | 4   | [1, 1, 2, 6]   | 24
//   left  | 3 | 4   | [1, 1, 2, 6]   | 4
//   left  | 2 | 3   | [1, 1, 8, 6]   | 12
//   left  | 1 | 2   | [1, 12, 8, 6]  | 24
//   left  | 0 | 1   | [24, 12, 8, 6] | 24
//
//   answer: [24, 12, 8, 6]

// COMPARE
//   way            time     extra   right when
//   the others     O(n^2)   O(1)    never; shows the waste
//   divide         O(n)     O(1)    division is allowed and you handle zeros
//   two arrays     O(n)     O(n)    easiest correct answer to explain
//   two sweeps     O(n)     O(1)    the default answer
//
// FOLLOW-UPS
//   Same with sums?  total - nums[i], because subtraction has no zero problem.
//   JS trap: above Number.MAX_SAFE_INTEGER products go wrong silently. Use BigInt.
//
// REMEMBER
//   "All except me" = left part combined with right part.
//   brute force -> re-multiplying both sides -> running products -> two sweeps

module.exports = {
  productExceptSelfBrute,
  productExceptSelfDivide,
  productExceptSelfArrays,
  productExceptSelf,
};
