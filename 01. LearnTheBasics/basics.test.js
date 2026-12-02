// Tests for Step 1. Run from the DSA folder: node --test
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

const load = (p) => require(path.join(__dirname, p));
const maths = (f) => load("1.4. KnowBasicMaths/" + f);
const rec = (f) => load("1.5. LearnBasicRecursion/" + f);
const hash = (f) => load("1.6. LearnBasicHashing/" + f);

test("basic maths", () => {
  assert.equal(maths("1. CountDigits.js").countDigits(336), 3);
  assert.equal(maths("1. CountDigits.js").countDigits(105), 2);
  assert.equal(maths("2. ReverseBits.js").reverseBits(43261596), 964176192);
  assert.equal(maths("2. ReverseBits.js").reverseBits(1), 2147483648);
  const { reverse } = maths("2. ReverseBitsLeet.js");
  assert.equal(reverse(123), 321);
  assert.equal(reverse(-120), -21);
  assert.equal(reverse(1534236469), 0);
  assert.equal(maths("3. Palindrome.js").isPalindromeNumber(121), true);
  const { isPalindrome } = maths("3. PalindromeLeet.js");
  assert.equal(isPalindrome(121), true);
  assert.equal(isPalindrome(-121), false);
  assert.equal(isPalindrome(10), false);
  assert.equal(isPalindrome(1221), true);
  const { calcGCD, calcLCM } = maths("4. GCDorHCF.js");
  assert.equal(calcGCD(12, 18), 6);
  assert.equal(calcLCM(4, 6), 12);
  const { isArmstrong } = maths("5. CheckArmstrong.js");
  assert.equal(isArmstrong(153), true);
  assert.equal(isArmstrong(123), false);
  const d = maths("6. PrintAllDivisors.js");
  for (const n of [1, 5, 10, 97, 1000]) assert.equal(d.sumOfAllDivisors(n), d.sumOfAllDivisorsNaive(n));
  assert.deepEqual(d.printAllDivisors(36), [1, 2, 3, 4, 6, 9, 12, 18, 36]);
  const { isPrime, sieve } = maths("7. Prime.js");
  assert.equal(isPrime(1), false);
  assert.equal(isPrime(97), true);
  assert.equal(isPrime(91), false);
  assert.deepEqual(sieve(20), [2, 3, 5, 7, 11, 13, 17, 19]);
});

test("basic recursion", () => {
  assert.deepEqual(rec("1. 1toNRecursion.js").printNos(5), [1, 2, 3, 4, 5]);
  assert.equal(rec("2. PrintNTimes.js").printNtimes(2), "Coding Ninjas Coding Ninjas ");
  assert.deepEqual(rec("3. Nto1Recursion.js").printNos(3), [3, 2, 1]);
  const s = rec("4. SumOfFirstNNumbers.js");
  assert.equal(s.sumFirstN(100), 5050);
  assert.equal(s.sumFirstNRecursive(100), 5050);
  assert.deepEqual(rec("5. FactorialLessThanN.js").factorialNumbers(7), [1, 2, 6]);
  assert.deepEqual(rec("6. ReverseArrayRecursion.js").reverseArray(5, [1, 2, 3, 4, 5]), [5, 4, 3, 2, 1]);
  assert.deepEqual(rec("6. ReverseArrayRecursion.js").reverseArray(0, []), []);
  const p = rec("7. PalindromeRecursive.js").isPalindrome;
  assert.equal(p("abba"), true);
  assert.equal(p("racecar"), true);
  assert.equal(p("abc"), false);
  const v = rec("7. ValidPalindromeLeet.js").isPalindrome;
  assert.equal(v("A man, a plan, a canal: Panama"), true);
  assert.equal(v("race a car"), false);
  assert.equal(v(" "), true);
  const g = rec("8. Fibonacci.js").generateFibonacciNumbers;
  assert.deepEqual(g(1), [0]);
  assert.deepEqual(g(6), [0, 1, 1, 2, 3, 5]);
  const { fib, fibMemo } = rec("FibonacciLeet.js");
  assert.equal(fib(0), 0);
  assert.equal(fib(10), 55);
  assert.equal(fibMemo(30), 832040);
});

test("basic hashing", () => {
  assert.deepEqual(hash("1. CountFrequency.js").countFrequency(6, 9, [1, 3, 1, 9, 2, 7]), [2, 1, 1, 0, 0, 0]);
  assert.deepEqual(hash("2. HighLowFreq.js").getFrequencies([1, 2, 3, 1, 1, 4]), [1, 2]);
  assert.deepEqual(hash("2. HighLowFreq.js").getFrequencies([10, 10, 10, 3, 3, 3]), [3, 3]);
  const { maxFrequency } = hash("3. FrequencyLeet.js");
  assert.equal(maxFrequency([1, 2, 4], 5), 3);
  assert.equal(maxFrequency([1, 4, 8, 13], 5), 2);
  assert.equal(maxFrequency([3, 9, 6], 2), 1);
});
