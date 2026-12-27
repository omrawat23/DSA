// Checks your own attempt.
//   npm run check 1          LeetCode 1
//   npm run check knapsack   a problem without a LeetCode number
//   npm run check            progress on all problems
const path = require("node:path");
const os = require("node:os");
const { execFile } = require("node:child_process");
const { problems, findProblem, copy, sameAnswer } = require("./problems.js");

const root = path.join(__dirname, "..");
const show = (value) => (value === undefined ? "nothing" : JSON.stringify(value));

// Returns { status, detail } for one function
function checkOne(problem, fn) {
  const body = fn.toString().replace(/\/\/.*$/gm, "");
  if (body.includes('"TODO"')) {
    return { status: "not started" };
  }

  const solution = require(path.join(root, problem.file));
  const answerKey = Object.values(solution)[0]; // brute force: slow but surely right
  const tests = problem.cases.map(([args, expected]) => ({ args, expected }));
  for (let i = 0; i < 300; i++) {
    const args = problem.random();
    tests.push({ args, expected: problem.run(answerKey, copy(args)) });
  }

  for (const { args, expected } of tests) {
    let got;
    try {
      got = problem.run(fn, copy(args));
    } catch (error) {
      return { status: "error", detail: [`input:    ${args.map(show).join(", ")}`, `error:    ${error.message}`] };
    }
    if (!sameAnswer(problem, got, expected, args)) {
      return {
        status: "wrong",
        detail: [`input:    ${args.map(show).join(", ")}`, `expected: ${show(expected)}`, `yours:    ${show(got)}`],
      };
    }
  }
  return { status: "pass" };
}

// Runs in a child process (see below) and prints the results as JSON
if (process.argv[2] === "--run") {
  const problem = findProblem(process.argv[3]);
  const name = process.argv[4];
  const attempt = require(path.join(root, "attempts", problem.file));
  const result = checkOne(problem, attempt[name]);
  process.stdout.write("\nRESULT" + JSON.stringify(result));
  process.exit(0);
}

// A separate process per check, so an endless loop can be stopped
function checkSafely(problem, name) {
  return new Promise((resolve) => {
    execFile(process.execPath, [__filename, "--run", String(problem.lc), name], { timeout: 5000, maxBuffer: 5e7 }, (error, stdout, stderr) => {
      if (error && error.killed) {
        resolve({
          status: "endless loop (stopped after 5 seconds)",
          detail: ["Does every branch move a pointer or return?", "Does the while condition use something the body changes?"],
        });
        return;
      }
      const [log, json] = stdout.split("\nRESULT");
      if (json === undefined) {
        resolve({ status: "crashed", detail: stderr.split("\n").filter((line) => line.trim() !== "").slice(0, 6) });
        return;
      }
      resolve({ ...JSON.parse(json), log });
    });
  });
}

async function checkProblem(problem) {
  // Attempts of the class problems export Brute/Best, the others brute/best
  const names = problem.methods ? ["Brute", "Best"] : ["brute", "best"];
  return Promise.all(names.map(async (name) => ({ name, ...(await checkSafely(problem, name)) })));
}

async function main() {
  if (process.argv[2] === undefined) {
    // Several problems at a time. Each one runs two processes, so this uses about half of the cores
    const results = [];
    let next = 0;
    const worker = async () => {
      while (next < problems.length) {
        const index = next;
        next++;
        results[index] = await checkProblem(problems[index]);
      }
    };
    await Promise.all(Array.from({ length: Math.max(1, Math.floor(os.availableParallelism() / 4)) }, worker));

    let done = 0;
    problems.forEach((problem, index) => {
      if (results[index].every((r) => r.status === "pass")) {
        done++;
      }
      const summary = results[index].map((r) => `${r.name}: ${r.status}`).join(" | ");
      console.log(`${String(problem.lc).padEnd(20)}  ${problem.title.padEnd(48)} ${summary}`);
    });
    console.log(`\n${done} of ${problems.length} fully solved`);
  } else {
    const problem = findProblem(process.argv[2]);
    if (!problem) {
      console.log("No such problem here. Use the LeetCode number or the name from the README, for example: npm run check 1");
      process.exit(1);
    }
    console.log(`\n${problem.lc} · ${problem.title}`);
    for (const result of await checkProblem(problem)) {
      console.log(`\n${result.name}: ${result.status}`);
      for (const line of result.detail || []) {
        console.log(`  ${line}`);
      }
      if (result.log && result.status !== "pass") {
        console.log(`  your console.log output (first lines):`);
        console.log(result.log.split("\n").slice(0, 15).map((line) => `    ${line}`).join("\n"));
      }
    }
  }
}

main();
