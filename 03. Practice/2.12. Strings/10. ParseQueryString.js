// Parse a Query String Into an Object (Medium)
//
// 1. IN PLAIN WORDS
//   Turn "?user[name]=amy&tags[]=js" into { user: { name: "amy" }, tags: ["js"] }. All values are text.
//   Rules used here (there is no official standard, so say yours out loud): a[b] goes into an object,
//   a[] adds to a list, a repeated plain key keeps the last value, "+" means a space.
//
// 2. EXAMPLES
//   "?user[name]=amy&user[age]=3"  -> { user: { name: "amy", age: "3" } }
//   "tags[]=a&tags[]=b&q=x+y"      -> { tags: ["a", "b"], q: "x y" }
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Nothing is slow. The danger is one tangled loop that splits, decodes and nests all together.
//
// 4. THE PROPERTY
//   Three separate steps: split into pairs, turn "user[name]" into the path ["user", "name"], then walk
//   that path and create what's missing.

// ---------------------------------------------------------------
// Helpers (used by several ways)
// ---------------------------------------------------------------
const FORBIDDEN = new Set(["__proto__", "constructor", "prototype"]);

function decode(text) {
  return decodeURIComponent(text.replaceAll("+", " "));
}

// "user[name]=amy" -> { path: ["user", "name"], value: "amy" }
function readPair(pair) {
  // Only the first "=" separates. The value may contain more of them
  const equals = pair.indexOf("=");
  let key = pair;
  let value = "";

  if (equals !== -1) {
    key = pair.slice(0, equals);
    value = pair.slice(equals + 1);
  }

  const path = decode(key).replaceAll("]", "").split("[");

  return { path: path, value: decode(value) };
}

function readPairs(query) {
  const text = query.replace(/^\?/, "");
  const pairs = text.split("&").filter((pair) => pair !== "").map(readPair);

  // A key like __proto__ could change ALL objects in the program, so drop it
  return pairs.filter((pair) => !pair.path.some((part) => FORBIDDEN.has(part)));
}

// ---------------------------------------------------------------
// WAY 1 · Recursive set
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function parseQueryRecursive(query) {
  function setAt(target, path, value) {
    const [first, ...rest] = path;

    if (first === "") {
      target.push(value); // the [] part
      return;
    }

    if (rest.length === 0) {
      target[first] = value;
      return;
    }

    if (target[first] === undefined) {
      if (rest[0] === "") {
        target[first] = [];
      } else {
        target[first] = {};
      }
    }

    setAt(target[first], rest, value);
  }

  const result = {};

  for (const { path, value } of readPairs(query)) {
    setAt(result, path, value);
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Walk the path in a loop (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function parseQuery(query) {
  const result = {};

  for (const { path, value } of readPairs(query)) {
    let target = result;

    // Step 1: walk to the last container, creating the missing ones
    for (let i = 0; i < path.length - 1; i++) {
      const part = path[i];

      if (target[part] === undefined) {
        // The NEXT part decides what to create: [] needs a list, a name needs an object
        if (path[i + 1] === "") {
          target[part] = [];
        } else {
          target[part] = {};
        }
      }

      target = target[part];
    }

    // Step 2: store the value
    const last = path[path.length - 1];
    //> path, value, addsToList: last === ""

    if (last === "") {
      target.push(value);
    } else {
      target[last] = value;
    }
  }

  return result;
}

// DRY RUN of parseQuery   (your own input: npm run dry parse-query ...)
//   input: "?user[name]=amy&user[age]=3"
//
//   path         | value | addsToList
//   -------------|-------|-----------
//   [user, name] | amy   | false
//   [user, age]  | 3     | false
//
//   answer: {"user":{"name":"amy","age":"3"}}

// COMPARE
//   way                       time   space   right when
//   Recursive set             O(n)   O(n)    small and clear
//   Walk the path in a loop   O(n)   O(n)    the default answer
//
// FOLLOW-UPS
//   Without brackets, the browser does it for you: Object.fromEntries(new URLSearchParams(query)).
//   Mixed use such as a=1&a[b]=2 has no good answer. Ask what should happen.
//
// REMEMBER
//   Text -> pairs -> paths -> object. One job per step.

module.exports = { parseQueryRecursive, parseQuery };
