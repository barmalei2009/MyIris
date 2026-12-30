#!/usr/bin/env python3
import re
import sys
import time
import requests
import pandas as pd
from bs4 import BeautifulSoup
from concurrent.futures import ThreadPoolExecutor, as_completed

INPUT_FULL = "new_one.xlsx"
INPUT_URLS = "new_one_ai.xlsx"
OUTPUT_FILE = "new_one_updated.xlsx"

HEADERS = {
    "User-Agent": "Mozilla/5.0 (X11; Linux x86_64)"
}

# -------------------------------
# Extract hybridizer + year
# -------------------------------
def extract_hybridizer_year(url):
    if not isinstance(url, str) or not url.startswith("http"):
        return ""

    try:
        r = requests.get(url, headers=HEADERS, timeout=15)
        if r.status_code != 200:
            return ""

        soup = BeautifulSoup(r.text, "html.parser")

        # AIS pages store hybridizer/year in the "Description" block
        desc = soup.find("div", {"id": "Description"})
        if desc:
            text = desc.get_text(" ", strip=True)
        else:
            text = soup.get_text(" ", strip=True)

        # Regex patterns
        patterns = [
            r"([A-Za-z .'-]+)\s*\((\d{4})\)",     # Smith (1998)
            r"([A-Za-z .'-]+)\s*-\s*(\d{4})",     # Smith - 1998
            r"Introduced\s+by\s+([A-Za-z .'-]+)\s+in\s+(\d{4})",
        ]

        for pat in patterns:
            m = re.search(pat, text)
            if m:
                return f"{m.group(1).strip()}, {m.group(2)}"

        return ""

    except Exception:
        return ""

# -------------------------------
# Progress bar
# -------------------------------
def print_progress(done, total):
    bar_len = 40
    filled = int(bar_len * done / total)
    bar = "#" * filled + "-" * (bar_len - filled)
    pct = (done / total) * 100
    sys.stdout.write(f"\r[{bar}] {pct:5.1f}%  ({done}/{total})")
    sys.stdout.flush()

# -------------------------------
# Main
# -------------------------------
def main():
    print("Loading Excel files...")
    df_full = pd.read_excel(INPUT_FULL)
    df_urls = pd.read_excel(INPUT_URLS)

    # Normalize column names
    df_full.columns = [c.strip() for c in df_full.columns]
    df_urls.columns = [c.strip() for c in df_urls.columns]

    # Build lookup: Cultivar → URL
    url_map = dict(zip(df_urls["Cultivar"], df_urls["AIS URL"]))

    # Prepare output column
    if "Hybridizer & year of Introduction" not in df_full.columns:
        print("ERROR: Column C not found in full inventory.")
        return

    results = {}
    tasks = []

    cultivars = df_full["Cultivar"].tolist()
    total = len(cultivars)
    done = 0

    print("Starting parallel extraction...\n")

    with ThreadPoolExecutor(max_workers=30) as ex:
        future_map = {}
        for cv in cultivars:
            url = url_map.get(cv, "")
            future = ex.submit(extract_hybridizer_year, url)
            future_map[future] = cv

        for future in as_completed(future_map):
            cv = future_map[future]
            results[cv] = future.result()
            done += 1
            print_progress(done, total)

    print("\nMerging results into full inventory...")

    # Update Column C
    df_full["Hybridizer & year of Introduction"] = df_full["Cultivar"].map(results)

    print(f"Saving updated file → {OUTPUT_FILE}")
    df_full.to_excel(OUTPUT_FILE, index=False)

    print("\nDone.")

if __name__ == "__main__":
    main()

