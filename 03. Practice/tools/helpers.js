// Shared by problems-notion.js and problems-lists.js: random inputs, building trees and lists,
// calling a solution, and comparing answers that may differ in order.
const { int, list, word } = require("./random.js");

// Random inputs
const sorted = (nums) => [...nums].sort((a, b) => a - b);
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const shuffle = (items) => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = int(0, i);
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
};
const nested = (depth) => Array.from({ length: int(0, 4) }, () => (depth > 0 && int(0, 2) === 0 ? nested(depth - 1) : int(-9, 9)));
const graph = (n) => Array.from({ length: n }, () => [...new Set(list(int(0, 3), 0, n - 1))]);
const parents = (n) => Array.from({ length: n }, (_, i) => (i === 0 ? null : int(0, i - 1)));
const tree = () => {
  let root = null;
  const nodes = [];
  for (let i = int(1, 9); i > 0; i--) {
    const node = { value: int(-9, 9), left: null, right: null };
    if (root === null) {
      root = node;
    } else {
      const free = nodes.flatMap((x) => ["left", "right"].filter((side) => x[side] === null).map((side) => [x, side]));
      const [parent, side] = free[int(0, free.length - 1)];
      parent[side] = node;
    }
    nodes.push(node);
  }
  return fromTree(root);
};
const bst = () => {
  const root = { value: int(0, 20), left: null, right: null };
  for (const value of list(int(0, 8), 0, 20)) {
    let node = root;
    while (true) {
      const side = value < node.value ? "left" : "right";
      if (node[side] === null) {
        node[side] = { value, left: null, right: null };
        break;
      }
      node = node[side];
    }
  }
  return fromTree(root);
};

// Trees are written level by level, null = no node: [1, 2, 3, null, 4]
function toTree(values) {
  if (values.length === 0) {
    return null;
  }
  const make = (value) => ({ value, left: null, right: null });
  const root = make(values[0]);
  const queue = [root];
  let next = 1;
  for (const node of queue) {
    for (const side of ["left", "right"]) {
      if (next < values.length && values[next] !== null) {
        node[side] = make(values[next]);
        queue.push(node[side]);
      }
      next++;
    }
  }
  return root;
}
function fromTree(root) {
  if (!root) {
    return [];
  }
  const values = [];
  const queue = [root];
  for (const node of queue) {
    values.push(node === null ? null : node.value);
    if (node !== null) {
      queue.push(node.left, node.right);
    }
  }
  while (values[values.length - 1] === null) {
    values.pop();
  }
  return values;
}
function toList(values) {
  return values.reduceRight((next, value) => ({ value, next }), null);
}
function fromList(head) {
  const values = [];
  for (let node = head; node && values.length < 100; node = node.next) {
    values.push(node.value);
  }
  return values;
}

// How to call a solution
const inPlace = (fn, args) => {
  fn(...args);
  return args[0];
};
const ops = (Class, args) => {
  const object = new Class(...args[0]);
  return args[1].map(([method, ...rest]) => object[method](...rest));
};
const onTree = (fn, [values, ...rest]) => fn(toTree(values), ...rest);
const treeToTree = (fn, [values]) => fromTree(fn(toTree(values)));
const listToList = (fn, [values, ...rest]) => fromList(fn(toList(values), ...rest));
const twoListsToList = (fn, [a, b]) => fromList(fn(toList(a), toList(b)));
const loopRun = (fn, [values, loopAt]) => {
  const nodes = values.map((value) => ({ value, next: null }));
  nodes.forEach((node, i) => {
    node.next = nodes[i + 1] || null;
  });
  if (loopAt >= 0) {
    nodes[nodes.length - 1].next = nodes[loopAt];
  }
  const start = fn(nodes[0]);
  return start ? nodes.indexOf(start) : start;
};
const ancestorRun = (fn, [above, a, b]) => {
  const nodes = above.map((_, value) => ({ value, ancestor: null }));
  above.forEach((parent, i) => {
    nodes[i].ancestor = parent === null ? null : nodes[parent];
  });
  const found = fn(nodes[a], nodes[b]);
  return found ? found.value : found;
};
const managerRun = (fn, [above, a, b]) => {
  const people = above.map((_, value) => ({ value, reports: [] }));
  above.forEach((parent, i) => {
    if (parent !== null) {
      people[parent].reports.push(people[i]);
    }
  });
  const found = fn(people[0], people[a], people[b]);
  return found ? found.value : found;
};

// For answers that may differ in order, or when several are right
const sortedItems = (items) => (Array.isArray(items) ? items.map((x) => JSON.stringify(x)).sort() : items);
const sortedGroups = (groups) => (Array.isArray(groups) ? sortedItems(groups.map((g) => [...g].sort((a, b) => a - b))) : groups);
const palindromeCheck = (answer, args) => {
  const isOne = typeof answer === "string" && args[0].includes(answer) && [...answer].reverse().join("") === answer;
  return isOne ? answer.length : answer;
};
const topoCheck = (order, [n, pairs]) => {
  if (!Array.isArray(order) || order.length === 0) {
    return order;
  }
  const isValid = new Set(order).size === n && order.length === n && pairs.every(([a, b]) => order.indexOf(a) < order.indexOf(b));
  return isValid ? "valid order" : order;
};

// More random inputs
const matrix = (rows, cols, low, high) => Array.from({ length: rows }, () => list(cols, low, high));
const intervals = (n, max) => Array.from({ length: n }, () => {
  const start = int(0, max);
  return [start, start + int(0, 6)];
});
const smallTree = (most) => {
  const values = tree().slice(0, most);
  return values.map((value) => (value === null ? null : Math.abs(value) % 2));
};
const insertAll = (values) => {
  const root = { value: values[0], left: null, right: null };
  for (const value of values.slice(1)) {
    let node = root;
    while (node.value !== value) {
      const side = value < node.value ? "left" : "right";
      node[side] = node[side] || { value, left: null, right: null };
      node = node[side];
    }
  }
  return root;
};
const bstFrom = (values) => fromTree(insertAll(values));
const traversalPair = (n) => {
  // In-order positions 0 to n - 1 in a random tree shape, then renamed
  const names = shuffle(range(0, n - 1));
  const root = insertAll(shuffle(range(0, n - 1)));
  const preorder = [];
  const visit = (node) => {
    if (node) {
      preorder.push(names[node.value]);
      visit(node.left);
      visit(node.right);
    }
  };
  visit(root);
  return [preorder, names];
};
const connected = (n) => {
  const links = Array.from({ length: n }, () => new Set());
  const join = (a, b) => {
    if (a !== b) {
      links[a].add(b);
      links[b].add(a);
    }
  };
  range(1, n - 1).forEach((b) => join(int(0, b - 1), b));
  list(int(0, 3), 0, n - 1).forEach((a) => join(a, int(0, n - 1)));
  return links.map((set) => [...set]);
};

// More ways to call a solution
const codecList = (Class, [strings]) => {
  const text = new Class().encode(strings);
  return typeof text === "string" ? new Class().decode(text) : "encode must return a string";
};
const codecTree = (Class, [values]) => {
  const text = new Class().serialize(toTree(values));
  return typeof text === "string" ? fromTree(new Class().deserialize(text)) : "serialize must return a string";
};
const listInPlace = (fn, [values]) => {
  const head = toList(values);
  fn(head);
  return fromList(head);
};
const listsToList = (fn, [lists]) => fromList(fn(lists.map(toList)));
const twoTrees = (fn, [a, b]) => fn(toTree(a), toTree(b));
const buildTreeRun = (fn, args) => fromTree(fn(...args));
const hasLoopRun = (fn, [values, loopAt]) => {
  const nodes = values.map((value) => ({ value, next: null }));
  nodes.forEach((node, i) => {
    node.next = nodes[i + 1] || nodes[loopAt] || null;
  });
  return fn(nodes[0] || null);
};
const lcaRun = (fn, [values, a, b]) => {
  const root = toTree(values);
  const find = (node, value) => (node === null || node.value === value ? node : find(node.left, value) || find(node.right, value));
  const found = fn(root, find(root, a), find(root, b));
  return found ? found.value : found;
};
const classNameRun = (fn, args) => {
  const found = fn(...args);
  return Array.isArray(found) ? found.map((element) => element && element.id) : found;
};
const keptPart = (fn, [items]) => {
  const length = fn(items);
  return typeof length === "number" ? items.slice(0, length) : length;
};
// Lists and graphs that must be copied: written as positions, and the copy may not reuse old nodes
const randomListRun = (fn, [rows]) => {
  const nodes = rows.map(([value]) => ({ value, next: null, random: null }));
  nodes.forEach((node, i) => {
    node.next = nodes[i + 1] || null;
    node.random = rows[i][1] === null ? null : nodes[rows[i][1]];
  });
  const copies = [];
  for (let node = fn(nodes[0] || null); node && copies.length < 100; node = node.next) {
    copies.push(node);
  }
  if (copies.some((node) => nodes.includes(node) || nodes.includes(node.random))) {
    return "the copy still uses original nodes";
  }
  return copies.map((node) => [node.value, node.random ? copies.indexOf(node.random) : null]);
};
const cloneRun = (fn, [links]) => {
  const nodes = links.map((_, value) => ({ value, neighbours: [] }));
  links.forEach((others, i) => others.forEach((other) => nodes[i].neighbours.push(nodes[other])));
  const start = fn(nodes[0] || null);
  const found = start ? [start] : [];
  for (const node of found) {
    if (nodes.includes(node)) {
      return "the copy still uses original nodes";
    }
    for (const neighbour of node.neighbours) {
      if (!found.includes(neighbour)) {
        found.push(neighbour);
      }
    }
  }
  const answer = [];
  found.forEach((node) => {
    answer[node.value] = node.neighbours.map((neighbour) => neighbour.value);
  });
  return found.length > links.length ? "too many nodes" : answer;
};

// Several alphabets can be right, so check the answer against the words
const alienCheck = (order, [words]) => {
  if (typeof order !== "string" || order === "") {
    return order;
  }
  const letters = new Set(words.join(""));
  const rank = (letter) => order.indexOf(letter);
  const inOrder = words.slice(1).every((after, i) => {
    const before = words[i];
    const at = [...before].findIndex((letter, k) => letter !== after[k]);
    return at === -1 || (at < after.length && rank(before[at]) < rank(after[at]));
  });
  const isValid = order.length === letters.size && [...order].every((letter) => letters.has(letter)) && inOrder;
  return isValid ? "valid order" : order;
};

module.exports = {
  int, list, word,
  sorted, range, shuffle, nested, graph, parents, tree, bst, toTree, fromTree, toList,
  fromList, inPlace, ops, onTree, treeToTree, listToList, twoListsToList, loopRun, ancestorRun,
  managerRun, sortedItems, sortedGroups, palindromeCheck, topoCheck, matrix, intervals,
  smallTree, insertAll, bstFrom, traversalPair, connected, codecList, codecTree, listInPlace,
  listsToList, twoTrees, buildTreeRun, hasLoopRun, lcaRun, classNameRun, keptPart,
  randomListRun, cloneRun, alienCheck,
};
