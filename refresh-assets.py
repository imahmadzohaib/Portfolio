"""Refresh asset fingerprints after editing the existing CSS or JS. Run from any directory."""
from pathlib import Path
import hashlib, json, re

root = Path(__file__).resolve().parent
html = root / "index.html"
s = html.read_text()
config = root / "vercel.json"
cfg = json.loads(config.read_text())
for pattern, base, ext in [
    (r'src/assets/style\.[a-f0-9]{12}\.css', "style", "css"),
    (r'main\.[a-f0-9]{12}\.js', "main", "js")
]:
    matches = set(re.findall(pattern, s))
    if len(matches) != 1:
        raise SystemExit(f"Expected one referenced {base} asset, got {matches}")
    old = matches.pop()
    path = root / old
    digest = hashlib.sha256(path.read_bytes()).hexdigest()[:12]
    dest = path.with_name(f"{base}.{digest}.{ext}")
    new = dest.relative_to(root).as_posix()
    if dest != path:
        if dest.exists() and dest.read_bytes() != path.read_bytes():
            raise SystemExit(f"Refusing to overwrite {dest}")
        path.replace(dest)
        s = s.replace(old, new)
        for rule in cfg["headers"]:
            if rule["source"] == "/" + old:
                rule["source"] = "/" + new
        print(f"{old} -> {new}")
html.write_text(s)
config.write_text(json.dumps(cfg, indent=2) + "\n")
