"""Records narration clips with edge-tts and saves the time of every spoken word.

Used by scripts/shorts-voice.mjs (python -m pip install edge-tts).
Input: a JSON file [{"text": ..., "mp3": path, "json": path}, ...], the voice and the rate.
For every job it writes the MP3 and a JSON file {"ms": duration, "w": [[start_ms, end_ms, word], ...]}.
Several clips are recorded at the same time; a failed clip is tried again a few times.
"""
import asyncio
import json
import os
import sys

import edge_tts


async def record(job, voice, rate, sem):
    async with sem:
        for attempt in range(1, 5):
            try:
                words = []
                audio = bytearray()
                com = edge_tts.Communicate(job["text"], voice, rate=rate, boundary="WordBoundary")
                async for ch in com.stream():
                    if ch["type"] == "audio":
                        audio.extend(ch["data"])
                    elif ch["type"] == "WordBoundary":
                        start = ch["offset"] / 10000
                        words.append([round(start), round(start + ch["duration"] / 10000), ch["text"]])
                if len(audio) < 1000:
                    raise RuntimeError("no audio")
                tmp = job["mp3"] + ".part"
                with open(tmp, "wb") as f:
                    f.write(audio)
                os.replace(tmp, job["mp3"])
                # 48 kbit/s mono MP3: 6 bytes per millisecond
                ms = max(words[-1][1] if words else 0, round(len(audio) / 6))
                with open(job["json"], "w", encoding="utf-8") as f:
                    json.dump({"ms": ms, "w": words}, f, ensure_ascii=False, separators=(",", ":"))
                print("ok", job["mp3"], flush=True)
                return True
            except Exception as e:  # network hiccup: wait and try again
                await asyncio.sleep(2 * attempt)
                last = e
        print("FAIL", job["mp3"], last, flush=True)
        return False


async def main():
    jobs_file, voice, rate = sys.argv[1], sys.argv[2], sys.argv[3]
    with open(jobs_file, encoding="utf-8") as f:
        jobs = json.load(f)
    sem = asyncio.Semaphore(int(sys.argv[4]) if len(sys.argv) > 4 else 6)
    results = await asyncio.gather(*(record(j, voice, rate, sem) for j in jobs))
    sys.exit(0 if all(results) else 1)


asyncio.run(main())
