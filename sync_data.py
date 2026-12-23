"""Refresh the browser-ready café snapshot embedded in index.html.

Usage: python sync_data.py
Edit cafes.json first, then run this script. No third-party packages are needed.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA_PATH = ROOT / "cafes.json"
HTML_PATH = ROOT / "index.html"


def main() -> None:
    cafes = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    html = HTML_PATH.read_text(encoding="utf-8")
    start_marker = "const CAFES = "
    end_marker = ";\nCAFES.forEach"
    start = html.index(start_marker)
    end = html.index(end_marker, start)
    payload = json.dumps(cafes, ensure_ascii=False, separators=(",", ":"))
    HTML_PATH.write_text(html[:start] + start_marker + payload + html[end:], encoding="utf-8")
    print(f"Embedded {len(cafes)} cafés in {HTML_PATH.name}")


if __name__ == "__main__":
    main()
