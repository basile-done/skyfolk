#!/usr/bin/env python3
"""Build dev/preview.build.html: dev/preview.html with dist/skyfolk.js
inlined, so the preview is one self-contained page (it can be opened from disk or
hosted anywhere). The built file is not committed.

    python3 dev/build-preview.py                      # the shipped dist/skyfolk.js
    python3 dev/build-preview.py tests/.build/skyfolk.js   # a fresh test build
                                                      # (node dev/build.mjs --test), e.g. on a
                                                      # holiday branch where dist/ is not rebuilt"""
from pathlib import Path
import re
import sys

root = Path(__file__).resolve().parent.parent
template = (root / "dev" / "preview.html").read_text(encoding="utf-8")
src = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else root / "dist" / "skyfolk.js"
card = src.read_text(encoding="utf-8")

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
