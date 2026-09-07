from __future__ import annotations

import json
from pathlib import Path

import pdfplumber
from pypdf import PdfReader


SOURCE_DIR = Path(r"C:\Users\Sasan - CS\Downloads")
OUTPUT_DIR = Path(r"D:\Portfolio\tmp\pdfs\text")
FILES = [
    "Octave_AI.pdf",
    "Octave_ML.pdf",
    "Snapdrum_AI___Data.pdf",
    "Sysco_Infrastructure_Engineer.pdf",
    "AlgoMind_AI_ML.pdf",
    "Cambio_SSE.pdf",
    "GT_GenAI_Engineer.pdf",
    "InTalent_AI_Engineer.pdf",
    "Sysco_DATA.pdf",
    "Accur_tech_ai.pdf",
    "AirArabia_ML.pdf",
    "Crisco__IOT.pdf",
    "Digital_Team_automation.pdf",
    "EY_GDS.pdf",
    "GSS_DATA.pdf",
    "Circles_DATA.pdf",
    "Frontwalker_SE___Application.pdf",
]


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    manifest: list[dict[str, object]] = []
    for filename in FILES:
        source = SOURCE_DIR / filename
        if not source.exists():
            manifest.append({"file": filename, "exists": False})
            continue
        with pdfplumber.open(source) as pdf:
            pages = [(page.extract_text(x_tolerance=2, y_tolerance=3) or "").strip() for page in pdf.pages]
        reader = PdfReader(source)
        urls: list[str] = []
        for page in reader.pages:
            for annotation_ref in page.get("/Annots", []):
                annotation = annotation_ref.get_object()
                action = annotation.get("/A")
                if action and action.get("/URI"):
                    url = str(action.get("/URI"))
                    if url not in urls:
                        urls.append(url)
        output = OUTPUT_DIR / f"{source.stem}.txt"
        output.write_text("\n\n".join(f"--- PAGE {i + 1} ---\n{text}" for i, text in enumerate(pages)), encoding="utf-8")
        manifest.append(
            {
                "file": filename,
                "exists": True,
                "pages": len(pages),
                "characters": sum(len(page) for page in pages),
                "urls": urls,
                "output": str(output),
            }
        )
    (OUTPUT_DIR.parent / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(json.dumps(manifest, indent=2))


if __name__ == "__main__":
    main()
