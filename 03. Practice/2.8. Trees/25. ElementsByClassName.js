// Implement getElementsByClassName (Medium)
//
// 1. IN PLAIN WORDS
//   An element is { id, classes: [...], children: [...] }. Return every element BELOW the root that has ALL
//   the classes in a string such as "btn primary", from top to bottom of the page.
//
// 2. EXAMPLES
//   root (a .btn (b .btn .primary), c .btn), "btn"  -> a, b, c
//   the same tree, "btn primary"                    -> b
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Searching the class list with includes for each wanted class is a small loop inside the walk.
//
// 4. THE PROPERTY
//   The page is a tree where a node may have any number of children. Document order is preorder:
//   the element first, then its children from left to right.

// ---------------------------------------------------------------
// WAY 1 · Recursion (write this one)
// time: O(n * classes)   space: O(height)
// ---------------------------------------------------------------
function byClassName(root, classNames) {
  // Extra spaces are allowed, so drop the empty pieces
  const wanted = classNames.split(" ").filter((name) => name !== "");
  const found = [];

  if (wanted.length === 0) {
    return found; // the browser returns nothing for ""
  }

  function visit(element) {
    // every, not some: ALL the classes must be there
    const matches = wanted.every((name) => element.classes.includes(name));
    //> element: element.id, classes: element.classes, matches

    if (matches) {
      found.push(element);
    }

    for (const child of element.children) {
      visit(child);
    }
  }

  // Start with the children: the root itself is never included
  for (const child of root.children) {
    visit(child);
  }

  return found;
}

// DRY RUN of byClassName   (your own input: npm run dry class-name ...)
//   input: root .btn (a .btn (b .primary .btn), c .btn), and the classes "btn"
//
//   element | classes        | matches
//   --------|----------------|--------
//   a       | [btn]          | true
//   b       | [primary, btn] | true
//   c       | [btn]          | true
//
//   answer: [a, b, c]

// ---------------------------------------------------------------
// WAY 2 · Your own stack
// time: O(n * classes)   space: O(n)
// ---------------------------------------------------------------
function byClassNameStack(root, classNames) {
  const wanted = classNames.split(" ").filter((name) => name !== "");
  const found = [];

  if (wanted.length === 0) {
    return found;
  }

  // Reversed, so the first child is popped first
  const stack = [...root.children].reverse();

  while (stack.length > 0) {
    const element = stack.pop();
    const classes = new Set(element.classes);

    if (wanted.every((name) => classes.has(name))) {
      found.push(element);
    }

    const children = [...element.children].reverse();
    stack.push(...children);
  }

  return found;
}

// COMPARE
//   way              time             space       right when
//   Recursion        O(n * classes)   O(height)   the default answer
//   Your own stack   O(n * classes)   O(n)        very deep pages
//
// FOLLOW-UPS
//   In a real browser: element.children gives the child elements, and element.classList.contains(name)
//   checks a class.
//
// REMEMBER
//   All the classes, never the root, in document order (preorder).

module.exports = { byClassName, byClassNameStack };
