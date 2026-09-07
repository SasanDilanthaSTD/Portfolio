from __future__ import annotations

import json
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


SOURCE_DIR = Path(r"C:\Users\Sasan - CS\Downloads")
WORK_DIR = Path(r"D:\Portfolio\tmp\pdfs\renders")
POPPLER = Path(r"C:\Users\Sasan - CS\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\poppler\Library\bin\pdftoppm.exe")


def main() -> None:
    manifest = json.loads(Path(r"D:\Portfolio\tmp\pdfs\manifest.json").read_text(encoding="utf-8"))
    WORK_DIR.mkdir(parents=True, exist_ok=True)
    thumbs: list[tuple[str, Image.Image]] = []
    for item in manifest:
        filename = item["file"]
        source = SOURCE_DIR / filename
        prefix = WORK_DIR / Path(filename).stem
        subprocess.run(
            [str(POPPLER), "-f", "1", "-singlefile", "-png", "-r", "72", str(source), str(prefix)],
            check=True,
            capture_output=True,
        )
        image = Image.open(prefix.with_suffix(".png")).convert("RGB")
        image.thumbnail((360, 510))
        thumbs.append((filename, image.copy()))

    cell_w, cell_h = 400, 570
    columns = 4
    rows = (len(thumbs) + columns - 1) // columns
    sheet = Image.new("RGB", (cell_w * columns, cell_h * rows), "#111111")
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.load_default(size=18)
    for index, (filename, image) in enumerate(thumbs):
        x = (index % columns) * cell_w
        y = (index // columns) * cell_h
        sheet.paste(image, (x + (cell_w - image.width) // 2, y + 38))
        draw.text((x + 14, y + 10), filename, fill="#f2f2f2", font=font)
    target = WORK_DIR / "cv-first-pages-contact-sheet.jpg"
    sheet.save(target, quality=88)
    print(target)


if __name__ == "__main__":
    main()
