#!/usr/bin/env python3
"""Cheapest seat on sale per home game, for the hub's "Next up" list. Reads AVAIL (and the footer's checked date) in the
trips page, the one place seat availability is kept, and writes static/manutd/seats.json. Run after changing AVAIL."""
import json, os, re
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "static", "manutd")
t = open(os.path.join(R, "trips", "index.html"), encoding="utf-8").read()
raw = re.search(r"var AVAIL=(\{.*?\n\});", t, re.S).group(1)
av = json.loads(re.sub(r",\s*\}$", "}", raw))
low = {o: min(float(x.split(":")[1]) for x in v.split()) for o, v in av.items() if v.strip()}
low = {o: int(p) if p == int(p) else p for o, p in low.items()}
m = re.search(r"seat availability read from tickets\.manutd\.com on (\d+ \w+(?: \d{4})?)", t)
json.dump({"checked": m.group(1) if m else "", "from": low}, open(os.path.join(R, "seats.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(m and m.group(1), low)
