// Previous / Next buttons for the practice folder.
// The solution and the attempt move together, each staying in its own pane.
const fs = require("fs");
const path = require("path");
const vscode = require("vscode");

const byNumber = new Intl.Collator("en", { numeric: true }).compare;

// ".../03. Practice/attempts/2.2. Recursion/1. Factorial.js"
//   -> { root: ".../03. Practice", isAttempt: true, problem: "2.2. Recursion/1. Factorial.js" }
function parse(file) {
  const problem = path.join(path.basename(path.dirname(file)), path.basename(file));
  const parent = path.dirname(path.dirname(file));
  const isAttempt = path.basename(parent) === "attempts";
  const root = isAttempt ? path.dirname(parent) : parent;
  return { root, isAttempt, problem };
}

// Every problem in order: 1.1, 1.2 ... 2.9, 2.10, and 1, 2 ... 10 inside each section
function listProblems(root) {
  const sections = fs.readdirSync(root).filter((name) => /^\d+\.\d+\. /.test(name));
  sections.sort(byNumber);

  const problems = [];
  for (const section of sections) {
    const files = fs.readdirSync(path.join(root, section)).filter((name) => /^\d+\. .*\.js$/.test(name));
    files.sort(byNumber);
    for (const file of files) {
      problems.push(path.join(section, file));
    }
  }
  return problems;
}

function samePath(a, b) {
  return path.normalize(a).toLowerCase() === path.normalize(b).toLowerCase();
}

function findTab(file) {
  for (const group of vscode.window.tabGroups.all) {
    for (const tab of group.tabs) {
      if (tab.input instanceof vscode.TabInputText && samePath(tab.input.uri.fsPath, file)) {
        return tab;
      }
    }
  }
  return null;
}

async function move(step, uri) {
  // A click passes the file of that pane. A key press passes nothing.
  const current = uri || vscode.window.activeTextEditor?.document.uri;
  if (!current) {
    return;
  }

  const { root, isAttempt, problem } = parse(current.fsPath);
  const problems = listProblems(root);
  const index = problems.findIndex((name) => samePath(name, problem));
  if (index === -1) {
    return;
  }

  const target = problems[index + step];
  if (!target) {
    vscode.window.showInformationMessage(step > 0 ? "That was the last problem." : "This is the first problem.");
    return;
  }

  // Move only the sides that are open, so a hidden solution stays hidden.
  // The clicked side goes last, which leaves the cursor there.
  const clicked = isAttempt ? "attempts" : "";
  const other = isAttempt ? "" : "attempts";
  for (const side of [other, clicked]) {
    const oldTab = findTab(path.join(root, side, problem));
    const newFile = path.join(root, side, target);
    if (!oldTab || !fs.existsSync(newFile)) {
      continue;
    }

    await vscode.window.showTextDocument(vscode.Uri.file(newFile), {
      viewColumn: oldTab.group.viewColumn,
      preview: false,
    });

    // Close the old tab so they don't pile up, unless it has unsaved work
    const finished = findTab(path.join(root, side, problem));
    if (finished && !finished.isDirty) {
      await vscode.window.tabGroups.close(finished, true);
    }
  }
}

// One move at a time, so quick clicks don't overlap
let queue = Promise.resolve();
function enqueue(step, uri) {
  const result = queue.then(() => move(step, uri));
  queue = result.catch(() => {});
  return result;
}

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand("dsa.next", (uri) => enqueue(1, uri)),
    vscode.commands.registerCommand("dsa.previous", (uri) => enqueue(-1, uri)),
  );
}

module.exports = { activate };
