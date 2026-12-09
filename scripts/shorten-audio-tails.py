"""Shorten only long, quiet endings in the generated German game clips."""
from array import array
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

SAMPLE_RATE = 24000
QUIET_LEVEL = 32  # Approximately -60 dBFS for signed 16-bit samples.
KEEP_TAIL = 0.38
MAX_CUT = 0.48


def cutoff(samples):
    """Return the end time to retain, or None if trimming isn't useful."""
    for index in range(len(samples) - 1, -1, -1):
        if abs(samples[index]) > QUIET_LEVEL:
            end = max((index + 1) / SAMPLE_RATE + KEEP_TAIL,
                      len(samples) / SAMPLE_RATE - MAX_CUT)
            if len(samples) / SAMPLE_RATE - end >= 0.10:
                return end
            break
    return None


def shorten(path):
    command = ["ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-i", str(path)]
    pcm = subprocess.check_output(command + ["-ar", str(SAMPLE_RATE), "-ac", "1",
                                             "-f", "s16le", "pipe:1"])
    samples = array("h")
    samples.frombytes(pcm)
    if sys.byteorder != "little":
        samples.byteswap()
    end = cutoff(samples)
    if end is None:
        return False
    # Copy whole MP3 frames. The large quiet margin absorbs frame rounding.
    with TemporaryDirectory(dir=path.parent) as directory:
        output = Path(directory) / "clip.mp3"
        subprocess.run(command + ["-map", "0:a:0", "-c:a", "copy", "-write_xing", "0", "-t", str(end),
                                  str(output)], check=True)
        output.replace(path)
    return True


if __name__ == "__main__":
    marker = Path("audio/.published.json")
    published = set(json.loads(marker.read_text())) if marker.exists() else set()
    paths = [Path(item["path"]) for item in json.load(sys.stdin) if item["path"] not in published]
    with ThreadPoolExecutor(max_workers=4) as workers:
        count = sum(workers.map(shorten, paths))
    print(f"Shortened trailing silence in {count} of {len(paths)} game clips.")
