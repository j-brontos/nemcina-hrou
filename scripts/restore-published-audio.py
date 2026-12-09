"""Recover already-published Katja/Vlasta clips after an Actions cache eviction."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import urlopen
import json
import sys
import time

site = "https://j-brontos.github.io/nemcina-hrou/"
marker = Path("audio/.published.json")


def recover(path):
    target = Path(path)
    if target.is_file() and target.stat().st_size > 1000:
        return None
    for attempt in range(3):
        try:
            with urlopen(site + path, timeout=30) as response:
                data = response.read()
                if len(data) <= 1000 or response.headers.get_content_type() not in ("audio/mp3", "audio/mpeg"):
                    raise ValueError("Unexpected audio response for " + path)
            target.write_bytes(data)
            return path
        except HTTPError as exc:
            if exc.code == 404:
                return None
            if attempt == 2:
                raise
        except OSError:
            if attempt == 2:
                raise
        time.sleep(attempt + 1)


if __name__ == "__main__":
    marker.parent.mkdir(exist_ok=True)
    processed = set(json.loads(marker.read_text())) if marker.exists() else set()
    with ThreadPoolExecutor(max_workers=8) as pool:
        recovered = {p for p in pool.map(recover, (item["path"] for item in json.load(sys.stdin))) if p}
    marker.write_text(json.dumps(sorted(processed | recovered)))
    print(f"Recovered {len(recovered)} published MP3 files.")
