// node --test with the quiet reporter: the totals and each failure in full.
// Options go before the files (node --test ignores an option after the first file).
//
//   node tests/tools/quiet.mjs tests/browser/caps.test.mjs
//   npm run test:quiet -- tests/browser/caps.test.mjs
//   npm run test:quiet -- --test-name-pattern="fling" tests/browser/scroll.test.mjs
//   SF_SEASON=<id> npm run test:quiet -- tests/browser/conformance-*.test.mjs tests/browser/seasons/<id>.test.mjs
//
// Every argument goes to node --test as given (files, globs, options), and
// the environment (SF_SEASON, SF_BROWSER, …) passes through; the exit code is
// node's. Use it for the browser suites a change touches; the unit tests have
// npm run test:unit:quiet. tests/tools/quiet-reporter.mjs says what it prints.
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

export const QUIET_REPORTER = path.join(path.dirname(fileURLToPath(import.meta.url)), "quiet-reporter.mjs");
// The node --test options that make a run quiet: the reporter, to the console.
export const quietArgs = () => [`--test-reporter=${pathToFileURL(QUIET_REPORTER).href}`, "--test-reporter-destination=stdout"];
// --quiet on the command line, or SF_QUIET=1 in the environment.
export const wantsQuiet = (argv, env = process.env) => argv.includes("--quiet") || env.SF_QUIET === "1";

export function main(argv) {
  if (!argv.length) {
    console.error("usage: node tests/tools/quiet.mjs [node --test options] <test files>");
    return 2;
  }
  const r = spawnSync(process.execPath, ["--test", ...quietArgs(), ...argv], { stdio: "inherit" });
  return r.status ?? 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
