# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""Check the migrations a supported Components release has already shipped."""

import subprocess
import sys
from pathlib import Path

import yaml


def git(*args):
    return subprocess.check_output(["git", *args])


def check(module):
    tag = git("describe", "--tags", "--first-parent", "--abbrev=0", "--match",
              f"{module}-v[0-9]*", "HEAD").decode().strip()
    folder = Path(module, "src", "migrations")
    index = folder / "_index.yaml"
    released = yaml.safe_load(git("show", f"{tag}:{index}"))
    current = yaml.safe_load(index.read_bytes())
    if current["namespace"] != released["namespace"]:
        sys.exit(f"{index}: released namespace changed since {tag}")
    entries = {entry["name"]: entry for entry in current["entries"]}
    for old in released["entries"]:
        if old.get("meta", {}).get("type") != "migration":
            continue
        name = old["name"]
        if entries.get(name) != old:
            sys.exit(f"{index}: released migration {name} changed since {tag}")
        source = folder / old["source"].removeprefix("file://")
        if source.read_bytes() != git("show", f"{tag}:{source}"):
            sys.exit(f"{source}: released migration changed since {tag}")
    print(f"{module}: released migrations match {tag}")


if __name__ == "__main__":
    for component in sys.argv[1:]:
        check(component)
