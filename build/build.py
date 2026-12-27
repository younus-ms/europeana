#!/usr/bin/env python3
"""Assemble the single-file app from the snapshot, the shell and the scripts."""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def main():
    snap = open(os.path.join(ROOT, "data", "snapshot.json"), encoding="utf-8").read()
    shell = open(os.path.join(ROOT, "build", "shell.html"), encoding="utf-8").read()
    appjs = open(os.path.join(ROOT, "build", "app.js"), encoding="utf-8").read()
    anadir = os.path.join(ROOT, "build", "ana")
    files = sorted(f for f in os.listdir(anadir) if f.endswith(".js"))
    anajs = "\n".join(open(os.path.join(anadir, f), encoding="utf-8").read() for f in files)
    assert "/*__ANALYSES__*/" in appjs
    appjs = appjs.replace("/*__ANALYSES__*/", anajs)
    html = shell.replace("/*__DATA__*/", snap).replace("/*__APPJS__*/", appjs)
    out = os.path.join(ROOT, "app", "Europeana.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(html)
    print("analyses files:", len(files))
    print("app/Europeana.html:", os.path.getsize(out), "bytes")

if __name__ == "__main__":
    main()
