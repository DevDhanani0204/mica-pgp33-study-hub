# usage: python3 -I assemble.py <out_dir_with_topic_subdirs> <hub_sps_dir> <text_dir>
import json, pathlib, subprocess, sys
src, dst, txt = map(pathlib.Path, sys.argv[1:4])
(dst / "audio").mkdir(exist_ok=True)
meta = {}
def dur(p): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)]).decode())
for tf in sorted(txt.glob("*.json")):
    tid = tf.stem; segs = json.loads(tf.read_text()); clips = sorted((src / tid).glob("*.mp3"))
    if len(clips) != len(segs): print("skip", tid, len(clips), len(segs)); continue
    gap = 0.45; lst = []; t = 0.0; out = []
    sil = dst / "audio" / "_sil.mp3"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", str(gap), "-c:a", "libmp3lame", "-b:a", "64k", str(sil)], check=True)
    for (b, _), c in zip(segs, clips):
        d = dur(c); out.append([b, round(t, 2), round(t + d, 2)]); t += d + gap
        lst += [f"file '{c.resolve()}'", f"file '{sil.resolve()}'"]
    (dst / "audio" / "_list.txt").write_text("\n".join(lst))
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(dst / "audio" / "_list.txt"), "-ac", "1", "-ar", "24000", "-c:a", "libmp3lame", "-b:a", "64k", str(dst / "audio" / f"{tid}.mp3")], check=True)
    meta[tid] = {"dur": round(t, 1), "segs": out}; print(tid, round(t / 60, 1), "min")
for f in ("_sil.mp3", "_list.txt"): (dst / "audio" / f).unlink(missing_ok=True)
(dst / "audio" / "index.js").write_text("window.SPS_AUDIO = " + json.dumps(meta, separators=(",", ":")) + ";\n")
