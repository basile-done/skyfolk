// Installs the git hooks of tools/ into this clone (npm run hooks, once after
// cloning): tools/pre-push -> .git/hooks/pre-push. It writes only that file
// and changes no git setting. A different pre-push hook already there is
// kept (renamed to pre-push.old) so nothing is lost.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "tools", "pre-push");
const hooks = path.resolve(ROOT, execFileSync("git", ["rev-parse", "--git-path", "hooks"], { cwd: ROOT, encoding: "utf8" }).trim());
const dest = path.join(hooks, "pre-push");
// LF line endings, whatever the checkout did (bash refuses a CR at line ends)
const text = Buffer.from(fs.readFileSync(SRC, "utf8").replace(/\r\n/g, "\n"));

fs.mkdirSync(hooks, { recursive: true });
if (fs.existsSync(dest) && !fs.readFileSync(dest).equals(text)) {
  const mine = fs.readFileSync(dest, "utf8").includes("tools/privacy-check.sh");
  if (!mine) {
    fs.renameSync(dest, dest + ".old");
    console.log(`kept the previous hook as ${path.relative(ROOT, dest)}.old`);
  }
}
fs.writeFileSync(dest, text);
fs.chmodSync(dest, 0o755);
console.log(`installed ${path.relative(ROOT, dest)} (the privacy check before every push)`);
