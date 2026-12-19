// The builder digest (dev/builder-digest.mjs): dev/BUILDER.md is exactly the
// page generated from the passages marked <!-- builder: <topic> --> in the
// guides, and the marker parser fails loudly on a bad marker.
//
// Not skipped under SF_SKIP_BUILT_CHECK=1: that variable is for dist/, which
// a show branch does not rebuild. dev/BUILDER.md changes only with the guides,
// which a show branch does not touch either, so a stale page is always a
// guide edited without `npm run build`.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { builderDigest, parseSource, rewriteLinks, slug, OUT_REL, SOURCES, TOPICS } from "../../dev/builder-digest.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const ids = TOPICS.map((t) => t.id);
const parse = (lines, file = "dev/X.md") => parseSource(lines.join("\n"), file, ids);

describe("builder digest", () => {
  test("dev/BUILDER.md is what `npm run build` generates from the marked passages", () => {
    const want = builderDigest(ROOT), have = fs.readFileSync(path.join(ROOT, OUT_REL), "utf8").replace(/\r\n/g, "\n");
    assert.ok(have === want, `${OUT_REL} is stale or was edited by hand: edit the marked passage in its source and run npm run build`);
  });

  test("the sources hold more than 20 marked passages, and every topic is used", () => {
    const all = SOURCES.flatMap((f) => parseSource(fs.readFileSync(path.join(ROOT, f), "utf8"), f).passages);
    for (const t of ids) assert.ok(all.some((p) => p.topic === t), `no passage of topic ${t}`);
    assert.ok(all.length > 20);
  });

  test("a passage: its text without the markers, its topic and its nearest heading", () => {
    const { passages, headings } = parse(["# T", "", "## A b", "", "<!-- builder: content -->", "", "- one", "- two", "", "<!-- /builder -->", "", "### C", "", "<!-- builder: files -->", "x", "<!-- /builder -->"]);
    assert.deepEqual(passages.map((p) => [p.topic, p.text, p.heading.anchor]), [["content", "- one\n- two", "a-b"], ["files", "x", "c"]]);
    assert.deepEqual(headings.map((h) => h.level), [1, 2, 3]);
  });

  test("an unclosed, nested or stray marker, a heading inside a passage, an unknown or missing topic and an empty passage fail with the file and line", () => {
    assert.throws(() => parse(["<!-- builder: files -->", "text"]), /dev\/X\.md:1: .*never closed/);
    assert.throws(() => parse(["<!-- builder: files -->", "<!-- builder: content -->", "<!-- /builder -->"]), /dev\/X\.md:2: .*do not nest/);
    assert.throws(() => parse(["text", "<!-- /builder -->"]), /dev\/X\.md:2: .*without an opening marker/);
    assert.throws(() => parse(["<!-- builder: files -->", "", "### Heading", "<!-- /builder -->"]), /dev\/X\.md:3: a heading inside/);
    assert.throws(() => parse(["<!-- builder: nonsense -->", "x", "<!-- /builder -->"]), /unknown builder topic "nonsense"/);
    assert.throws(() => parse(["<!-- builder -->", "x", "<!-- /builder -->"]), /names no topic/);
    assert.throws(() => parse(["<!-- builder: files -->", "", "<!-- /builder -->"]), /an empty builder passage/);
    assert.throws(() => parse(["<!-- builders: files -->"]), /malformed builder marker/);
  });

  test("a # line in a code block is no heading, and a marker in one is text", () => {
    const { passages, headings } = parse(["<!-- builder: tests -->", "```sh", "# a comment", "<!-- /builder -->", "```", "<!-- /builder -->"]);
    assert.equal(headings.length, 0);
    assert.equal(passages[0].text, "```sh\n# a comment\n<!-- /builder -->\n```");
  });

  test("anchors follow GitHub's rules: lower case, punctuation dropped but - and _, spaces to hyphens, repeats numbered", () => {
    assert.equal(slug("The season object (`defineSeason({...})`)"), "the-season-object-defineseason");
    assert.equal(slug("Wind: `windOf(ctx)`, `sway(el, wind, o)`"), "wind-windofctx-swayel-wind-o");
    assert.equal(slug("The 'what's on today' card"), "the-whats-on-today-card");
    assert.equal(slug("seasonal_preview and the preview date"), "seasonal_preview-and-the-preview-date");
    assert.equal(slug("The file `<id>.json`"), "the-file-idjson", "a code span keeps its text, the angle brackets dropped");
    assert.equal(slug("A <b>bold</b> [link](x.md)"), "a-bold-link", "HTML tags go, a link gives its text");
    assert.deepEqual(parse(["## Same", "## Same", "## Same"]).headings.map((h) => h.anchor), ["same", "same-1", "same-2"]);
  });

  test("links in a passage are made to work from dev/", () => {
    assert.equal(rewriteLinks("[a](#calendar) and [b](images/x.png)", "docs/DECISIONS.md"), "[a](../docs/DECISIONS.md#calendar) and [b](../docs/images/x.png)");
    assert.equal(rewriteLinks("[c](COVERAGE.md#top)", "tests/README.md"), "[c](../tests/COVERAGE.md#top)");
    assert.equal(rewriteLinks("[d](SEASONS.md) [e](#tests)", "dev/DEVELOPER.md"), "[d](SEASONS.md) [e](DEVELOPER.md#tests)");
    assert.equal(rewriteLinks("[f](../README.md)", "tools/README.md"), "[f](../README.md)");
    assert.equal(rewriteLinks("[g](https://example.com/#x) [h](mailto:a@example.com)", "docs/DECISIONS.md"), "[g](https://example.com/#x) [h](mailto:a@example.com)");
    assert.equal(rewriteLinks("[i]: #calendar", "docs/DECISIONS.md"), "[i]: ../docs/DECISIONS.md#calendar");
    assert.equal(rewriteLinks("```\n[j](#x)\n```", "docs/DECISIONS.md"), "```\n[j](#x)\n```", "code blocks stay as they are");
    assert.equal(rewriteLinks("~~~md\n[j](#x)\n~~~\n[k](#y)", "docs/DECISIONS.md"), "~~~md\n[j](#x)\n~~~\n[k](../docs/DECISIONS.md#y)", "a fence ends at its closing line");
    assert.equal(rewriteLinks("see `[a](#x)` and [b](#y), ``[c](#z)``", "docs/DECISIONS.md"), "see `[a](#x)` and [b](../docs/DECISIONS.md#y), ``[c](#z)``", "inline code spans stay as they are");
  });

  test("the page: the header, the groups in TOPICS order with a link to each source heading, then the toolkit's sections", () => {
    const files = {
      "dev/SEASONS.md": ["# S", "## Rules", "<!-- builder: content -->", "S content [k](#the-toolkit)", "<!-- /builder -->", "<!-- builder: files -->", "S files", "<!-- /builder -->", "## The toolkit", "### Pixel art", "### Pixel art", "## Testing", "### Not a toolkit one"].join("\n"),
      "docs/DECISIONS.md": ["# D", "## Content rules", "<!-- builder: content -->", "D content", "<!-- /builder -->"].join("\n"),
    };
    const page = builderDigest("/nowhere", { read: (f) => files[f] ?? "", sources: Object.keys(files) });
    assert.match(page, /^# Building a show: the rules\n/);
    assert.match(page, /GENERATED by npm run build/);
    assert.match(page, /Never edit it by hand/);
    const at = (s) => { const i = page.indexOf(s); assert.ok(i >= 0, s); return i; };
    assert.ok(at("## The files of a show") < at("S files") && at("S files") < at("## Content rules") && at("## Content rules") < at("S content") && at("S content") < at("D content") && at("D content") < at("## Where to look things up"));
    assert.ok(page.includes('From [SEASONS.md, "Rules"](SEASONS.md#rules):\n\nS content [k](SEASONS.md#the-toolkit)'));
    assert.ok(page.includes('From [DECISIONS.md, "Content rules"](../docs/DECISIONS.md#content-rules):\n\nD content'));
    assert.ok(page.includes("- [Pixel art](SEASONS.md#pixel-art)\n- [Pixel art](SEASONS.md#pixel-art-1)\n"));
    assert.ok(!page.includes("Not a toolkit one"));
    assert.ok(!page.includes("## The season object"), "a topic without passages has no group");
  });
});
