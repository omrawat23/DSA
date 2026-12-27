// Prints a dry run table for a solution, using the real code.
//   npm run dry 1                  LeetCode 1 on its first example
//   npm run dry knapsack           a problem without a LeetCode number
//   npm run dry 1 "[3,2,4]" "6"    the same on your own input (JSON values)
//
// How it works: a line like  //> i, need, seen  inside a solution is a normal
// comment. This tool turns each one into a "save these values" call.
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const { findProblem, copy } = require("./problems.js");

// Short text for any value, so a table cell stays readable
function show(value) {
  if (value instanceof Map) {
    const parts = [];
    for (const [key, item] of value) {
      parts.push(`${show(key)}→${show(item)}`);
    }
    return `{${parts.join(", ")}}`;
  }
  if (value instanceof Set) {
    return `{${[...value].map(show).join(", ")}}`;
  }
  if (Array.isArray(value)) {
    return `[${value.map(show).join(", ")}]`;
  }
  if (value === "") {
    return '""';
  }
  if (value !== null && typeof value === "object") {
    return JSON.stringify(value);
  }
  return String(value);
}

function dryRun(problem, args) {
  const file = path.join(__dirname, "..", problem.file);
  const source = fs.readFileSync(file, "utf8");
  const withRows = source.replace(/^\s*\/\/> (.+)$/gm, "__row({ $1 });");

  let rows = [];
  globalThis.__row = (values) => {
    const row = {};
    for (const key of Object.keys(values)) {
      row[key] = show(values[key]);
    }
    rows.push(row);
  };

  const loaded = new Module(file, null);
  loaded.filename = file;
  loaded.paths = Module._nodeModulePaths(path.dirname(file));
  loaded._compile(withRows, file);

  const tables = [];
  for (const name of Object.keys(loaded.exports)) {
    rows = [];
    const answer = problem.run(loaded.exports[name], copy(args));
    if (rows.length > 0) {
      tables.push({ name, rows, answer: show(answer) });
    }
  }
  return tables;
}

// Plain text table
function format(rows) {
  const headers = Object.keys(rows[0]);
  const widths = headers.map((h) => Math.max(h.length, ...rows.map((r) => r[h].length)));
  const line = (cells) => cells.map((cell, i) => cell.padEnd(widths[i])).join(" | ").trimEnd();
  const rule = widths.map((w) => "-".repeat(w)).join("-|-");
  return [line(headers), rule, ...rows.map((r) => line(headers.map((h) => r[h])))];
}

module.exports = { dryRun, format, show };

if (require.main === module) {
  const problem = findProblem(process.argv[2]);
  if (!problem) {
    console.log("Usage: npm run dry <LeetCode number or name> [inputs as JSON]");
    process.exit(1);
  }
  let args = problem.dry || problem.cases[0][0];
  if (process.argv.length > 3) {
    args = process.argv.slice(3).map((text) => JSON.parse(text));
  }
  console.log(`\n${problem.lc} · ${problem.title}`);
  console.log(`input: ${args.map((a) => JSON.stringify(a)).join(", ")}`);
  const tables = dryRun(problem, args);
  if (tables.length === 0) {
    console.log("No table for this input.");
  }
  for (const table of tables) {
    console.log(`\n${table.name}`);
    console.log(format(table.rows).join("\n"));
    console.log(`answer: ${table.answer}`);
  }
}
