// Same BSTs (Hard)
// On your AlgoExpert list: number 46
//
// 1. IN PLAIN WORDS
//   Two lists are inserted, in order, into two empty BSTs. Do they give the same tree? Decide,
//   ideally without building the trees. Equal values go right.
//
// 2. EXAMPLES
//   [10, 15, 8, 12], [10, 8, 15, 12]  -> true
//   [10, 15, 8], [15, 10, 8]          -> false   different roots
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Building both trees and comparing them works, but it uses extra structures.
//
// 4. THE PROPERTY
//   The first number is the root. The smaller ones form the left tree IN THE SAME ORDER, the
//   others the right tree. So compare first numbers, split both lists, repeat.

// ---------------------------------------------------------------
// WAY 1 · Build both and compare
// time: O(n * height)   space: O(n)
// ---------------------------------------------------------------
function build(values) {
  let root = null;

  function insert(node, value) {
    if (node === null) {
      return { value: value, left: null, right: null };
    }

    if (value < node.value) {
      node.left = insert(node.left, value);
    } else {
      node.right = insert(node.right, value);
    }

    return node;
  }

  for (const value of values) {
    root = insert(root, value);
  }

  return root;
}

function isSameTree(a, b) {
  if (a === null || b === null) {
    return a === b; // true only if both are empty
  }

  return a.value === b.value && isSameTree(a.left, b.left) && isSameTree(a.right, b.right);
}

function sameBstsBuild(first, second) {
  return isSameTree(build(first), build(second));
}

// ---------------------------------------------------------------
// WAY 2 · Split the lists (write this one)
// time: O(n^2) at worst   space: O(n^2) at worst
// ---------------------------------------------------------------
function sameBsts(first, second) {
  //> first, second
  if (first.length !== second.length) {
    return false;
  }

  if (first.length === 0) {
    return true;
  }

  // Step 1: the same root?
  const root = first[0];

  if (second[0] !== root) {
    return false;
  }

  // Step 2: split, keeping the order. Leave out the root itself
  const firstRest = first.slice(1);
  const secondRest = second.slice(1);

  const firstSmaller = firstRest.filter((value) => value < root);
  const secondSmaller = secondRest.filter((value) => value < root);
  const firstBigger = firstRest.filter((value) => value >= root);
  const secondBigger = secondRest.filter((value) => value >= root);

  // Step 3: the same question for both sides
  return sameBsts(firstSmaller, secondSmaller) && sameBsts(firstBigger, secondBigger);
}

// DRY RUN of sameBsts   (your own input: npm run dry same-bsts ...)
//   input: [10,15,8,12], [10,8,15,12]
//
//   first           | second
//   ----------------|----------------
//   [10, 15, 8, 12] | [10, 8, 15, 12]
//   [8]             | [8]
//   []              | []
//   []              | []
//   [15, 12]        | [15, 12]
//   [12]            | [12]
//   []              | []
//   []              | []
//   []              | []
//
//   answer: true

// COMPARE
//   way                      time              space             right when
//   Build both and compare   O(n * height)     O(n)              clearest
//   Split the lists          O(n^2) at worst   O(n^2) at worst   the usual answer
//
// REMEMBER
//   First inserted = root. Everything after it splits into two smaller lists.

module.exports = { sameBstsBuild, sameBsts };
