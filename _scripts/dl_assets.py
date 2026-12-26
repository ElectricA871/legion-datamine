# -*- coding: utf-8 -*-
"""Sample asset sizes, then launch full parallel download (resumable)."""
import json, os, sys, random, time, threading
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

BASE = r"C:\Users\Iam\AppData\Local\Temp\opencode\legion"
OUT = r"C:\Users\Iam\legion_extracted"
ASSETS = "https://assets.legiongame.gg/"
SITE = "https://legiongame.gg/"
UA = {"User-Agent": "Mozilla/5.0"}

man = json.load(open(os.path.join(BASE, "asset_manifest.json"), encoding="utf-8"))
cats = man["json_assets"]

# ---- sample sizes ----
def head_size(url):
    try:
        req = urllib.request.Request(url, headers=UA, method="GET")
        r = urllib.request.urlopen(req, timeout=20)
        n = int(r.headers.get("Content-Length", 0))
        r.close()
        return n
    except Exception:
        return -1

random.seed(42)
est = {}
sample_all = {}
for c, paths in cats.items():
    samp = random.sample(paths, min(25, len(paths)))
    sizes = [head_size(ASSETS + p) for p in samp]
    sizes = [s for s in sizes if s > 0]
    if sizes:
        avg = sum(sizes) / len(sizes)
        est[c] = (len(paths), int(avg), int(avg * len(paths) / 1e6))
for c in sorted(est):
    n, avg, tot = est[c]
    print(f"{c:10s}: {n:6d} files, avg {avg:7,d} B, est total {tot:6d} MB")
grand = sum(t[2] for t in est.values())
print(f"GRAND ESTIMATE: ~{grand} MB ({grand/1024:.1f} GB)")

# ---- build full download list ----
tasks = []  # (url, outpath)
for c, paths in cats.items():
    for p in paths:
        tasks.append((ASSETS + p, os.path.join(OUT, "assets", c, p)))
for s in man["site_imgs"]:
    tasks.append((SITE + "/" + s, os.path.join(OUT, "site-img", os.path.basename(s))))
for u in man["css_urls"]:
    if "/fonts/" in u:
        tasks.append((SITE + u, os.path.join(OUT, "fonts", os.path.basename(u))))

print("download tasks:", len(tasks))

log_lock = threading.Lock()
done = [0]; fail = [0]; bytes_dl = [0]
t0 = time.time()
LOG = os.path.join(BASE, "download_progress.log")

def fetch(task):
    url, outp = task
    if os.path.exists(outp) and os.path.getsize(outp) > 0:
        with log_lock:
            done[0] += 1
        return True
    os.makedirs(os.path.dirname(outp), exist_ok=True)
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=45) as r, open(outp + ".part", "wb") as o:
                while True:
                    b = r.read(65536)
                    if not b:
                        break
                    o.write(b)
            os.replace(outp + ".part", outp)
            with log_lock:
                done[0] += 1
                bytes_dl[0] += os.path.getsize(outp)
            return True
        except Exception:
            time.sleep(1 + attempt * 2)
    with log_lock:
        fail[0] += 1
        open(os.path.join(BASE, "download_failures.txt"), "a", encoding="utf-8").write(url + "\n")
    return False

MODE = sys.argv[1] if len(sys.argv) > 1 else "sample"
if MODE == "full":
    limit = int(sys.argv[2]) if len(sys.argv) > 2 else 0
    use = tasks[:limit] if limit else tasks
    with ThreadPoolExecutor(max_workers=48) as ex:
        futs = [ex.submit(fetch, t) for t in use]
        last_report = 0
        for i, f in enumerate(as_completed(futs), 1):
            f.result()
            if i % 500 == 0 or i == len(use):
                el = time.time() - t0
                rate = i / el if el else 0
                eta = (len(use) - i) / rate if rate else 0
                msg = (f"[{i}/{len(use)}] ok={done[0]} fail={fail[0]} "
                       f"{bytes_dl[0]/1e6:.0f}MB rate={rate:.1f}/s eta={eta/60:.0f}min")
                print(msg, flush=True)
                with log_lock:
                    open(LOG, "a", encoding="utf-8").write(msg + "\n")
    print(f"DONE ok={done[0]} fail={fail[0]} {bytes_dl[0]/1e6:.0f}MB in {(time.time()-t0)/60:.1f} min")