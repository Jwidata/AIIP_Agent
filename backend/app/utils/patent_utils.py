import re
from collections import Counter


def extract_patent_number(patent_url: str, fallback_number: str = "") -> str:
    if fallback_number:
        return fallback_number.strip()
    if not patent_url:
        return ""

    patterns = [
        r"/patent/([A-Z]{2}[A-Z0-9]+)",
        r"publication/([A-Z]{2}[A-Z0-9]+)",
        r"[?&]patent=([A-Z]{2}[A-Z0-9]+)",
    ]
    for pattern in patterns:
        match = re.search(pattern, patent_url, flags=re.IGNORECASE)
        if match:
            return match.group(1).upper()
    return ""


def generate_citation_trajectory(citations: list[dict]) -> list[dict]:
    counts = Counter(item.get("year", 0) for item in citations if item.get("year"))
    return [
        {"year": year, "count": counts[year]}
        for year in sorted(counts)
    ]
