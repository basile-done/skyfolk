#!/usr/bin/env python3
"""Build dev/preview.build.html: dev/preview.html with the card inlined, so
the preview is one self-contained page (it can be opened from disk or hosted
anywhere). The built file is not committed.

An inlined module cannot load show files from next to itself, so the card is
built here as one file with every show inside (node dev/build.mjs --single,
from src/; never shipped).

    python3 dev/build-preview.py                      # from src/, every show inside
    python3 dev/build-preview.py some/skyfolk.js      # a given single-file build"""
from pathlib import Path
import re
import subprocess
import sys

root = Path(__file__).resolve().parent.parent
template = (root / "dev" / "preview.html").read_text(encoding="utf-8")
if len(sys.argv) > 1:
    card = Path(sys.argv[1]).resolve().read_text(encoding="utf-8")
else:
    card = subprocess.run(["node", str(root / "dev" / "build.mjs"), "--single"], check=True, capture_output=True).stdout.decode("utf-8")

inlined = re.sub(
    r"<!-- CARD -->.*?<!-- /CARD -->",
    lambda _: '<script type="module">\n' + card.replace("</script", "<\\/script") + "\n</script>",
    template,
    flags=re.S,
)
assert inlined != template, "CARD markers not found in dev/preview.html"
out = root / "dev" / "preview.build.html"
out.write_bytes(inlined.encode("utf-8"))  # bytes: the same line ends on every OS
print(f"wrote {out} ({out.stat().st_size} bytes)")
