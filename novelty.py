import requests
from bs4 import BeautifulSoup
import pandas as pd
from urllib.parse import urljoin, urlparse
import time
import re
from bs4 import XMLParsedAsHTMLWarning
import warnings

warnings.filterwarnings("ignore", category=XMLParsedAsHTMLWarning)

BASE = "https://wiki.irises.org"

# Adjust if actual paths differ
NOVELTY_YEAR_PAGES = {
    2023: "/Main/InfoNoveltyIris2023",
    2024: "/Main/InfoNoveltyIris2024",
    2025: "/Main/InfoNoveltyIris2025",
    2026: "/Main/InfoNoveltyIris2026",
    2027: "/Main/InfoNoveltyIris2027",
    2028: "/Main/InfoNoveltyIris2028",
    2029: "/Main/InfoNoveltyIris2029",
    2030: "/Main/InfoNoveltyIris2030",
}

def safe_get(session, url):
    try:
        r = session.get(url, timeout=15)
        if r.status_code == 200:
            return r.text
    except Exception as e:
        print(f"Error fetching {url}: {e}")
    return None

def extract_cultivar_links(html, page_url):
    soup = BeautifulSoup(html, "lxml")
    links = set()

    # Only allow known iris class prefixes (e.g., TbAthruE, Ib, Sdb, Mtb)
    allowed_prefixes = {
        "Tb",
        "Ib",
        "Sdb",
        "Mtb",
        "Ab",
        "Bb",
        "La",
        "Ji",
        "Ar",
        "Sb",
        "Sp",
        "Po",
        "Mf",
        "Sb",
    }

    for a in soup.find_all("a", href=True):
        href = a["href"]
        # Heuristic: cultivar pages usually under /TB/, /IB/, /SDB/, etc.
        if href.startswith("/"):
            full = urljoin(BASE, href)
        else:
            full = urljoin(page_url, href)

        # Filter out non-cultivar sections
        if "wiki.irises.org" in full:
            # Normalize to URL path (handles absolute and relative hrefs)
            parsed = urlparse(full)
            path = parsed.path
            if any(x in path for x in ["/Main/", "/bin/", "/pub/", "/System/", "/Sandbox/"]):
                continue

            parts = path.strip("/").split("/")
            if len(parts) >= 2 and parts[1] != "WebHome":
                prefix = parts[0]
                if any(prefix.startswith(p) for p in allowed_prefixes):
                    links.add(full)
    return links

def parse_cultivar_page(html, url):
    soup = BeautifulSoup(html, "lxml")

    # Get page text (prefer description section when available)
    desc = soup.find("div", {"id": "Description"})
    if desc:
        text = desc.get_text(" ", strip=True)
    else:
        text = soup.get_text(" ", strip=True)

    # Remove footer like "-- BobPries - 2011"
    text = text.split(" -- ")[0]

    # Extract the primary cultivar name from a header like ■(TB) 'Name'
    name = ""
    header_text = None
    header = soup.find(string=re.compile(r"■\("))
    if header:
        header_text = header.strip()
        name_match = re.search(r"■\([^)]*\)\s*'([^']+)'", header_text)
        if name_match:
            name = name_match.group(1)

    if not name:
        # Fallback to the first quoted name in text
        name_match = re.search(r"'([^']+)'", text)
        if name_match:
            name = name_match.group(1)

    if not name:
        # Fallback to title
        title = soup.title.string if soup.title else ""
        if title:
            name = title.split("<")[0].strip()

    # Initialize fields
    iris_type = ""
    hybridizer = ""
    year_intro = ""

    # Determine type from the header if available
    if header_text:
        type_match = re.search(r"■\(([^)]+)\)", header_text)
        if type_match:
            iris_type = type_match.group(1)

    # Extract hybridizer/year from the most common formats in the text
    patterns = [
        r"(?P<hyb>[A-Za-z .'-]+),\s*R\.\s*(?P<year>\d{4})",  # Brad Tasco, R. 2023
        r"(?P<year>\d{4}),\s*(?P<hyb>[A-Za-z .'-]+)",        # 2023, Tasco
        r"(?P<hyb>[A-Za-z .'-]+)\s*\((?P<year>\d{4})\)",     # Smith (1998)
        r"(?P<hyb>[A-Za-z .'-]+)\s*-\s*(?P<year>\d{4})",     # Smith - 1998
        r"Introduced\s+by\s+(?P<hyb>[A-Za-z .'-]+)\s+in\s+(?P<year>\d{4})",
    ]

    for pat in patterns:
        m = re.search(pat, text)
        if m:
            hybridizer = m.group("hyb").strip()
            year_intro = m.group("year")
            break

    # Regex patterns for hybridizer and year
    patterns = [
        r"([A-Za-z .'-]+)\s*\((\d{4})\)",     # Smith (1998)
        r"([A-Za-z .'-]+)\s*-\s*(\d{4})",     # Smith - 1998
        r"Introduced\s+by\s+([A-Za-z .'-]+)\s+in\s+(\d{4})",
    ]

    for pat in patterns:
        m = re.search(pat, text)
        if m:
            hybridizer = m.group(1).strip()
            year_intro = m.group(2)
            break

    # Extract type: look for pattern like TB, 36"
    type_match = re.search(r'(\w+),\s*(\d+)"', text)
    if type_match:
        iris_type = f"{type_match.group(1)}, {type_match.group(2)}\""

    # Detect color patterns
    color_patterns = []

    # Check for broken-color (spots, stripes, stitching)
    if any(term in text.lower() for term in ['broken color', 'broken-color', 'spot', 'stripe', 'stitching', 'stippled', 'splashed']):
        color_patterns.append('Broken-Color')

    # Check for Space Age (specific AIS classification)
    if any(term in text.lower() for term in ['space age', 'spaceage', 'space-age']):
        color_patterns.append('Space Age')

    return {
        "Name": name,
        "Type": iris_type,
        "Hybridizer": hybridizer,
        "Year of Introduction": year_intro,
        "AIS URL": url,
        "Color Patterns": color_patterns,
    }

# Use a session for connection reuse
session = requests.Session()
session.headers.update({
    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.9',
})

rows = []
seen = {}  # key: (Name, AIS URL) -> {"data": dict, "novelty_year": int}

for year, path in NOVELTY_YEAR_PAGES.items():
    page_url = urljoin(BASE, path)
    html = safe_get(session, page_url)
    if not html:
        print(f"Skipping {year}: page not reachable")
        continue

    cultivar_links = extract_cultivar_links(html, page_url)
    print(f"{year}: found {len(cultivar_links)} candidate links")

    for url in cultivar_links:
        if url in [entry["data"]["AIS URL"] for entry in seen.values()]:
            # Already seen, update novelty year if earlier
            key = next(k for k, v in seen.items() if v["data"]["AIS URL"] == url)
            if year < seen[key]["novelty_year"]:
                seen[key]["novelty_year"] = year
            continue

        c_html = safe_get(session, url)
        if not c_html:
            continue

        data = parse_cultivar_page(c_html, url)
        key = (data["Name"], data["AIS URL"])
        if key not in seen:
            seen[key] = {"data": data, "novelty_year": year}
        elif year < seen[key]["novelty_year"]:
            seen[key]["novelty_year"] = year

        # Polite delay
        time.sleep(0.5)

# Build final rows
for entry in seen.values():
    data = entry["data"].copy()
    data["Novelty Year"] = entry["novelty_year"]
    rows.append(data)

df = pd.DataFrame(rows, columns=[
    "Name",
    "Type",
    "Hybridizer",
    "Year of Introduction",
    "AIS URL",
    "Novelty Year",
    "Color Patterns",
])

df = df.sort_values(by="Name", ascending=True).reset_index(drop=True)

print(df.head(10))

output_file = "novelty_irises_by_year.xlsx"
df.to_excel(output_file, sheet_name="NoveltyByYear", index=False)
print(f"Written: {output_file}")

