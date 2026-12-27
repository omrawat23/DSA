// BST Construction (Medium)
// On your AlgoExpert list: number 18
//
// 1. IN PLAIN WORDS
//   Build a binary search tree with insert(value), contains(value), remove(value) and values(),
//   which lists everything in order. Equal values go right. remove takes away one copy.
//
// 2. EXAMPLES
//   insert 10, 5, 15, 12, then remove 10: values -> [5, 12, 15]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   A sorted array finds things fast, but inserting shifts items: O(n).
//
// 4. THE PROPERTY
//   Each node splits the values into smaller and bigger-or-equal, so all three operations just
//   walk down one path. The hard case is removing a node with two children: replace it by
//   the smallest value on its right. That one is next in order, so the rule still holds.

// ---------------------------------------------------------------
// WAY 1 · Sorted array
// time: insert, remove O(n)   space: O(n)
// ---------------------------------------------------------------
class SortedArray {
  constructor() {
    this.items = [];
  }

  insert(value) {
    this.items.push(value);
    this.items.sort((a, b) => a - b);
  }

  contains(value) {
    return this.items.includes(value);
  }

  remove(value) {
    const index = this.items.indexOf(value);

    if (index !== -1) {
      this.items.splice(index, 1);
    }
  }

  values() {
    return [...this.items];
  }
}

// ---------------------------------------------------------------
// WAY 2 · Tree (write this one)
// time: all O(height)   space: O(n)
// ---------------------------------------------------------------
class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  insert(value) {
    const node = { value: value, left: null, right: null };

    if (this.root === null) {
      this.root = node;
      return;
    }

    let current = this.root;

    while (true) {
      //> insert: value, at: current.value, goes: value < current.value ? "left" : "right"
      let side = "right";

      if (value < current.value) {
        side = "left";
      }

      if (current[side] === null) {
        current[side] = node; // an empty place: this is home
        return;
      }

      current = current[side];
    }
  }

  contains(value) {
    let current = this.root;

    while (current !== null) {
      if (value === current.value) {
        return true;
      }

      if (value < current.value) {
        current = current.left;
      } else {
        current = current.right;
      }
    }

    return false;
  }

  remove(value) {
    this.root = this.removeFrom(this.root, value);
  }

  // Removes value below node, and returns what should stand in node's place
  removeFrom(node, value) {
    if (node === null) {
      return null; // not found
    }

    if (value < node.value) {
      node.left = this.removeFrom(node.left, value);
      return node;
    }

    if (value > node.value) {
      node.right = this.removeFrom(node.right, value);
      return node;
    }

    // Found. No child or one child: the child (or null) moves up
    if (node.left === null) {
      return node.right;
    }

    if (node.right === null) {
      return node.left;
    }

    // Two children: borrow the smallest value on the right, then remove it there
    let next = node.right;

    while (next.left !== null) {
      next = next.left;
    }

    node.value = next.value;
    node.right = this.removeFrom(node.right, next.value);

    return node;
  }

  values() {
    const result = [];

    function visit(node) {
      if (node === null) {
        return;
      }

      visit(node.left);
      result.push(node.value);
      visit(node.right);
    }

    visit(this.root);

    return result;
  }
}

// DRY RUN of BinarySearchTree   (your own input: npm run dry bst-construction ...)
//   input: insert(10), insert(5), insert(15), insert(12)
//
//   insert | at | goes
//   -------|----|------
//   5      | 10 | left
//   15     | 10 | right
//   12     | 10 | right
//   12     | 15 | left

// COMPARE
//   way            time                  space   right when
//   Sorted array   insert, remove O(n)   O(n)    few changes, many lookups
//   Tree           all O(height)         O(n)    the default answer
//
// REMEMBER
//   Remove with two children: take the leftmost value of the right side.

module.exports = { SortedArray, BinarySearchTree };
