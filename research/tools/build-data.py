"""Generate the data files the pages load with <script> tags.

index.html and world.html load data through <script> tags so they also work when
opened straight from disk (file://), where fetch() of local files is blocked.

- research/protocols.json -> research/data/protocols.js
- research/shots/**.jpg   -> research/data/shots.js (list of captured screenshots)

Run after editing protocols.json or adding screenshots:  python research/tools/build-data.py
"""
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
(root / "data").mkdir(exist_ok=True)

data = json.loads((root / "protocols.json").read_text(encoding="utf-8"))
out = root / "data" / "protocols.js"
out.write_text(
    "// Generated from research/protocols.json by research/tools/build-data.py. Do not edit.\n"
    "window.PROTOCOLS = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n",
    encoding="utf-8",
)
print(f"wrote {out} ({len(data)} protocols)")

shots = sorted(p.relative_to(root / "shots").as_posix() for p in (root / "shots").rglob("*.jpg"))
out = root / "data" / "shots.js"
out.write_text(
    "// Generated from research/shots/ by research/tools/build-data.py. Do not edit.\n"
    "window.SHOTS = " + json.dumps(shots, indent=0) + ";\n",
    encoding="utf-8",
)
print(f"wrote {out} ({len(shots)} screenshots)")
