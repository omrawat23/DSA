// Build a Nested Tree From a Flat Array (Medium)
//
// 1. IN PLAIN WORDS
//   Rows are { id, parentId, name } in any order. Return the rows without a parent (parentId null) as a
//   list, where each row gets a children list. Leaves get []. Don't change the input.
//   Here, a row whose parent is missing goes to the top level. Ask about that in an interview.
//
// 2. EXAMPLES
//   2 under 1, 1 at the top, 3 under 2  -> [1 with children [2 with children [3]]]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each row, scan all rows for its children.
//
// 4. THE PROPERTY
//   "Which row has this id?" is a lookup -> Map. Objects are linked by reference, so a child can be
//   attached to its parent before the child has children of its own.

// ---------------------------------------------------------------
// WAY 1 · Scan for the children
// time: O(n^2)   space: O(depth)
// ---------------------------------------------------------------
function flatToTreeBrute(rows) {
  const ids = rows.map((row) => row.id);

  function withChildren(row) {
    const children = rows.filter((other) => other.parentId === row.id);
    return { ...row, children: children.map(withChildren) };
  }

  const top = rows.filter((row) => row.parentId === null || !ids.includes(row.parentId));

  return top.map(withChildren);
}

// ---------------------------------------------------------------
// WAY 2 · Map of ids (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function flatToTree(rows) {
  // Step 1: a copy of every row, findable by id. All copies exist before we link anything,
  // so the order of the rows doesn't matter
  const nodeById = new Map();

  for (const row of rows) {
    nodeById.set(row.id, { ...row, children: [] });
  }

  // Step 2: hang each node under its parent
  const top = [];

  for (const row of rows) {
    const node = nodeById.get(row.id);
    const parent = nodeById.get(row.parentId);

    if (parent === undefined) {
      top.push(node); // no parent, or a parent that isn't in the data
    } else {
      parent.children.push(node);
    }
    //> row: row.name, hangsUnder: parent ? parent.name : "top", top: top.map((n) => n.name)
  }

  return top;
}

// DRY RUN of flatToTree   (your own input: npm run dry flat-to-tree ...)
//   input: rows (id, parentId, name): (2, 1, Docs), (1, null, Home), (3, 2, API)
//
//   row  | hangsUnder | top
//   -----|------------|-------
//   Docs | Home       | []
//   Home | top        | [Home]
//   API  | Docs       | [Home]
//
//   answer: Home with children [Docs with children [API]]

// COMPARE
//   way                     time     space      right when
//   Scan for the children   O(n^2)   O(depth)   small lists
//   Map of ids              O(n)     O(n)       the default answer
//
// REMEMBER
//   Sidebars, comments, org charts: Map by id, then link. Two passes.

module.exports = { flatToTreeBrute, flatToTree };
