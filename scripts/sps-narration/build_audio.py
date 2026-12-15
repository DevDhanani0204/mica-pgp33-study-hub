"""Narrate the SPS & HDT Top 10 topics with edge-tts, one mp3 per paragraph block.
Run:  python build_audio.py     (needs: pip install edge-tts)
Reads text/<topic>.json  ->  writes out/<topic>/<nn>.mp3"""
import asyncio, json, pathlib, sys
import edge_tts
VOICE = "en-US-AvaMultilingualNeural"
HERE = pathlib.Path(__file__).parent

async def one(text, path):
    for attempt in range(4):
        try:
            await edge_tts.Communicate(text, VOICE, rate="+0%").save(str(path)); return
        except Exception as e:
            print("  retry", attempt + 1, e); await asyncio.sleep(3)
    raise SystemExit(f"failed: {path}")

async def main():
    files = sorted((HERE / "text").glob("*.json"))
    for f in files:
        segs = json.loads(f.read_text(encoding="utf-8"))
        out = HERE / "out" / f.stem; out.mkdir(parents=True, exist_ok=True)
        for k, (b, text) in enumerate(segs):
            p = out / f"{k:02d}.mp3"
            if p.exists() and p.stat().st_size > 1000: continue
            await one(text, p)
        print(f.stem, "done", len(segs), "clips")
    print("ALL DONE")
asyncio.run(main())
