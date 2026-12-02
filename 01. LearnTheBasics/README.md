# Overview

JavaScript solutions for Step 1 of Striver's A2Z DSA sheet, ported from
[SatyamVyas04/Strivers_A2Z_DSA](https://github.com/SatyamVyas04/Strivers_A2Z_DSA/tree/main/01.%20LearnTheBasics)
(originally in Python). Each file exports its functions and keeps the problem link at the bottom.
Comments marked `JS concept:` point out where JavaScript behaves differently from Python.

## 1.1. Things to know about any language

User I/O, data types, if/else, switch, loops, arrays, strings, functions, pass by value vs pass by reference,
and the basics of time and space complexity.

**Loops:** every JavaScript loop (`for`, `while`, `do...while`, `for...of`, `for...in`, array methods,
`break`/`continue`/labels, `for await...of`) has its own file in [1.1. JSLoops](./1.1.%20JSLoops/README.md).

In JavaScript specifically:

- Primitives (`number`, `string`, `boolean`, `bigint`) are copied; objects and arrays are passed by reference.
- `===` compares without type coercion. Prefer it to `==`.
- `let`/`const` are block scoped. Avoid `var`.
- Read stdin in Node with `require("fs").readFileSync(0, "utf8")`.

Resources:

- https://javascript.info/
- https://www.bigocheatsheet.com/

## 1.2. Build up Logical Thinking

Pattern problems (stars, numbers, pyramids). They build logical thinking but aren't included here.

## 1.3. JS Collections

What Python's `collections`/`heapq`/`functools` give you, in JavaScript. See [1.3. JSCollections](./1.3.%20JSCollections/README.md).

## 1.4. Basic Maths

Digit extraction, reversing numbers, palindromes, GCD/LCM, Armstrong numbers, divisors, primes and the Sieve of Eratosthenes.

## 1.5. Learning Basic Recursion

Base case, recursive case, and the call stack. Builds toward backtracking, dynamic programming,
divide and conquer, and tree traversals.

Note: Node's default call stack overflows at roughly 10,000 frames, so deep recursion on large inputs
needs an iterative version.

## 1.6. Learn Basic Hashing

Frequency counting with arrays (small integer keys) and `Map` (anything else).

- https://www.geeksforgeeks.org/hashing-data-structure/

## Running

```bash
node --test          # run every test from the DSA folder
echo 153 | node "01. LearnTheBasics/1.4. KnowBasicMaths/5. CheckArmstrong.js"
```

## Important Questions

| Topic           | Rating | Question         | Solution Link                                          |
| :-------------- | :----- | :--------------- | :----------------------------------------------------- |
| Basic Maths     | Easy   | GCD or HCF       | [Here](./1.4.%20KnowBasicMaths/4.%20GCDorHCF.js)       |
| Basic Recursion | Easy   | Fibonacci Series | [Here](./1.5.%20LearnBasicRecursion/8.%20Fibonacci.js) |
| Basic Hashing   | Medium | Frequency of the Most Frequent Element | [Here](./1.6.%20LearnBasicHashing/3.%20FrequencyLeet.js) |
