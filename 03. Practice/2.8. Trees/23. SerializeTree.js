// LeetCode 297 · Serialize and Deserialize Binary Tree (Hard)
// https://leetcode.com/problems/serialize-and-deserialize-binary-tree/
//
// 1. IN PLAIN WORDS
//   serialize(root) turns a tree into a string, deserialize(text) rebuilds exactly the same tree.
//
// 2. EXAMPLES
//   1 (2, 3 (4, 5))  -> a string of your choice -> the same tree
//
// 3. WHY THE FIRST IDEA IS SLOW
//   One traversal alone isn't enough: 1 (2) and 1 with a right child 2 both read "1,2".
//
// 4. THE PROPERTY
//   Write down the EMPTY places as well. Then a single preorder list has one meaning only, and
//   reading it back follows the same recursion.

// ---------------------------------------------------------------
// WAY 1 · Level by level
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
class LevelCodec {
  serialize(root) {
    const values = [];
    const queue = [root];

    for (const node of queue) {
      if (node === null) {
        values.push("-");
        continue;
      }

      values.push(node.value);
      queue.push(node.left);
      queue.push(node.right);
    }

    return values.join(",");
  }

  deserialize(text) {
    const values = text.split(",");
    let next = 0;

    function read() {
      const value = values[next];
      next++;

      if (value === "-") {
        return null;
      }

      return { value: Number(value), left: null, right: null };
    }

    const root = read();
    const queue = [root];

    for (const node of queue) {
      if (node !== null) {
        node.left = read();
        node.right = read();
        queue.push(node.left, node.right);
      }
    }

    return root;
  }
}

// ---------------------------------------------------------------
// WAY 2 · Preorder with empty places (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
class PreorderCodec {
  serialize(root) {
    const parts = [];

    function write(node) {
      if (node === null) {
        parts.push("-");
        return;
      }

      parts.push(node.value);
      write(node.left);
      write(node.right);
    }

    write(root);

    return parts.join(",");
  }

  deserialize(text) {
    const parts = text.split(",");
    let next = 0;

    // The mirror image of write: read a node, then its left side, then its right side
    function read() {
      const part = parts[next];
      next++;
      //> reads: part, rest: parts.slice(next).join(",")

      if (part === "-") {
        return null;
      }

      const node = { value: Number(part), left: null, right: null };
      node.left = read();
      node.right = read();

      return node;
    }

    return read();
  }
}

// DRY RUN of PreorderCodec   (your own input: npm run dry 297 ...)
//   input: [1,2,3,null,null,4,5]
//
//   reads | rest
//   ------|--------------------
//   1     | 2,-,-,3,4,-,-,5,-,-
//   2     | -,-,3,4,-,-,5,-,-
//   -     | -,3,4,-,-,5,-,-
//   -     | 3,4,-,-,5,-,-
//   3     | 4,-,-,5,-,-
//   4     | -,-,5,-,-
//   -     | -,5,-,-
//   -     | 5,-,-
//   5     | -,-
//   -     | -
//   -     | ""

// COMPARE
//   way                          time   space   right when
//   Level by level               O(n)   O(n)    the format LeetCode shows
//   Preorder with empty places   O(n)   O(n)    the default answer
//
// REMEMBER
//   Mark the empty places, and read in the order you wrote.

module.exports = { LevelCodec, PreorderCodec };
