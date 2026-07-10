# Rename drawings in the public/drawings directory to include a date based on the drawing number.
# newly added images must be the number of that drawing, bulk addition is possible, but the number must be unique and not already used by an existing drawing.
#RUN FROM THE ROOT OF THE PROJECT DIRECTORY WITH: `python3 rename.py`
from pathlib import Path
from datetime import datetime, timedelta
import re

DRAWINGS_DIR = Path("public/drawings")

VALID_EXTENSIONS = {
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
}

existing = {}
pending = []

for file in DRAWINGS_DIR.iterdir():
    if not file.is_file():
        continue

    if file.suffix.lower() not in VALID_EXTENSIONS:
        continue

    match = re.match(
        r"^(\d+)-(\d{4}-\d{2}-\d{2})$",
        file.stem
    )

    if match:
        drawing_number = int(match.group(1))
        drawing_date = datetime.strptime(
            match.group(2),
            "%Y-%m-%d"
        )

        existing[drawing_number] = drawing_date
        continue

    if file.stem.isdigit():
        pending.append(file)

if not existing:
    raise RuntimeError(
        "No existing numbered drawings found."
    )

base_number = min(existing.keys())
base_date = existing[base_number]

pending.sort(
    key=lambda f: int(f.stem)
)

for file in pending:
    drawing_number = int(file.stem)

    drawing_date = (
        base_date +
        timedelta(days=drawing_number - base_number)
    )

    new_name = (
        f"{drawing_number:03d}-"
        f"{drawing_date:%Y-%m-%d}"
        f"{file.suffix.lower()}"
    )

    print(f"{file.name} -> {new_name}")

    file.rename(
        file.with_name(new_name)
    )

print(f"Processed {len(pending)} file(s)")