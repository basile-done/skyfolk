// Installs the git hooks of tools/ into this clone (npm run hooks, once after
// cloning): tools/pre-push -> .git/hooks/pre-push and tools/pre-commit ->
// .git/hooks/pre-commit. It writes only those files and changes no git
// setting. A different hook already there is kept (renamed to <name>.old) so
// nothing is lost.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const hooks = path.resolve(ROOT, execFileSync("git", ["rev-parse", "--git-path", "hooks"], { cwd: ROOT, encoding: "utf8" }).trim());
// each hook, the text that tells an older copy of it, and what it does
const HOOKS = [
  ["pre-push", "tools/privacy-check.sh", "the privacy check before every push"],
  ["pre-commit", "tools/show-version.mjs", "a changed show's version"],
];

fs.mkdirSync(hooks, { recursive: true });
for (const [name, mark, what] of HOOKS) {
  const dest = path.join(hooks, name);
  // LF line endings, whatever the checkout did (bash refuses a CR at line ends)
  const text = Buffer.from(fs.readFileSync(path.join(ROOT, "tools", name), "utf8").replace(/\r\n/g, "\n"));
  if (fs.existsSync(dest) && !fs.readFileSync(dest).equals(text) && !fs.readFileSync(dest, "utf8").includes(mark)) {
    fs.renameSync(dest, dest + ".old");
    console.log(`kept the previous hook as ${path.relative(ROOT, dest)}.old`);
  }
  fs.writeFileSync(dest, text);
  fs.chmodSync(dest, 0o755);
  console.log(`installed ${path.relative(ROOT, dest)} (${what})`);
}
