#!/usr/bin/env python3
"""Validate only this package's simple frontmatter and manifest, not full Kiro runtime."""
from pathlib import Path
import hashlib, json, re
root = Path(__file__).resolve().parent
manifest = json.loads((root / "MANIFEST.json").read_text(encoding="utf-8"))["skills"]
assert [x["catalog"] for x in manifest] == list(range(80, 92)), "catalog order"
expected = {x["name"] for x in manifest}
assert len(expected) == 12, "duplicate skills"
base = root / ".kiro" / "skills"
assert {p.name for p in base.iterdir() if p.is_dir()} == expected, "skill folders"
for x in manifest:
    p = root / x["path"]
    raw = p.read_bytes()
    s = raw.decode("utf-8")
    assert hashlib.sha256(raw).hexdigest() == x["sha256"], p
    _, fm, body = s.split("---\n", 2)
    assert _ == "", p
    name = re.search(r"^name: (.+)$", fm, re.M).group(1)
    desc = json.loads(re.search(r"^description: (.+)$", fm, re.M).group(1))
    assert name == p.parent.name == x["name"], p
    assert re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name) and len(name) <= 64, p
    assert 0 < len(desc) <= 1024, p
    for section in ["Trigger", "Goal", "Allowed evidence", "Inputs", "Workflow", "Outputs", "Failure handling", "Acceptance checks", "Research references"]:
        assert f"## {section}\n" in body, (p, section)
    assert f'owner: "{x["owner"]}"' in fm, p
assert json.loads((root / "examples/evaluation-cases.json").read_text(encoding="utf-8"))["nonContractual"] is True
print("PASS: 12 skills; manifest order, naming, descriptions, headings, ownership, hashes and sample label")
