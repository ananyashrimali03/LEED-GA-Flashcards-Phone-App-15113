"""One-off: extract text from LEED GA Question Bank PDF for inspection."""
from pathlib import Path

from pypdf import PdfReader

PDF = Path(
    r"c:\Users\anany\AppData\Roaming\Cursor\User\workspaceStorage\9375a74b1c2db253beca34533b3950b4\pdfs\b107b7e5-794f-43e4-afb9-fdef942f9e1b\LEED GA Question Bank 2025 (1).pdf"
)
OUT = Path(__file__).resolve().parent.parent / "data" / "_pdf_extract.txt"

r = PdfReader(str(PDF))
parts = []
for i, p in enumerate(r.pages):
    t = p.extract_text() or ""
    parts.append(f"\n--- PAGE {i+1} ---\n{t}")
OUT.write_text("\n".join(parts), encoding="utf-8")
print("Pages:", len(r.pages), "chars:", OUT.stat().st_size)
