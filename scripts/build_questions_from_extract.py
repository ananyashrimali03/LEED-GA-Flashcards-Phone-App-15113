"""
Parse data/_pdf_extract.txt (from LEED GA Question Bank 2025 PDF) and emit data/questions.ts
"""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EXTRACT = ROOT / "data" / "_pdf_extract.txt"
OUT = ROOT / "data" / "questions.ts"

SKIP_LINE = (
    re.compile(r"^--- PAGE \d+ of \d+ ---\s*$"),
    re.compile(r"^--- PAGE \d+ ---\s*$"),
    re.compile(r"^LEED Green Associate Exam Preparation\s*$"),
    re.compile(r"^LEED v4.*Question Bank\s*$"),
    re.compile(r"^\d{1,2}\s*$"),  # page footer number
)


def scrub_keep_newlines(s: str) -> str:
    """Remove page breaks / headers; keep newlines for options and paragraph breaks."""
    # Tolerate odd spacing around page markers (PDF line-wrap artifacts)
    s = re.sub(
        r"\s*---\s*PAGE\s*\d+\s*(?:of\s*\d+)?\s*---\s*",
        "\n",
        s,
        flags=re.IGNORECASE,
    )
    s = re.sub(r"\s*LEED Green Associate Exam Preparation\s*", "\n", s)
    lines: list[str] = []
    for line in s.split("\n"):
        t = line.strip()
        if re.fullmatch(r"\d{1,2}", t):
            continue
        lines.append(line.rstrip())
    out = "\n".join(lines)
    out = re.sub(r"\n{3,}", "\n\n", out)
    return out.strip()


def should_skip_between_options_and_feedback(line: str) -> bool:
    s = line.strip()
    if not s:
        return True
    for pat in SKIP_LINE:
        if pat.match(line):
            return True
    # Category headers (all caps line, no lowercase letters except maybe LEED)
    if len(s) > 10 and s.isupper() and "?" not in s:
        return True
    return False


def is_question_start(line: str) -> bool:
    return bool(re.match(r"^\d+\.\s+\S", line))


def is_option_start(line: str) -> bool:
    return bool(re.match(r"^[a-z]\)\s*", line))


def parse_questions(lines: list[str]) -> list[dict]:
    items: list[dict] = []
    i = 0
    n = len(lines)

    while i < n:
        line = lines[i]
        if not is_question_start(line):
            i += 1
            continue

        m = re.match(r"^(\d+)\.\s+(.*)$", line)
        stem_parts = [m.group(2).rstrip()]
        i += 1
        while i < n:
            L = lines[i]
            if is_option_start(L):
                break
            if is_question_start(L):
                break
            if should_skip_between_options_and_feedback(L):
                i += 1
                continue
            stem_parts.append(L.rstrip())
            i += 1
        while stem_parts and stem_parts[-1] == "":
            stem_parts.pop()

        options: list[str] = []
        if i >= n or not is_option_start(lines[i]):
            # malformed; skip
            continue
        while i < n:
            L = lines[i]
            if L.strip().startswith("Feedback:"):
                break
            if is_question_start(L):
                break
            if should_skip_between_options_and_feedback(L):
                i += 1
                continue
            if is_option_start(L):
                options.append(L.rstrip())
            elif options and L.strip():
                options[-1] = options[-1] + " " + L.strip()
            i += 1

        # Skip junk until Feedback
        while i < n and not lines[i].strip().startswith("Feedback:"):
            if is_question_start(lines[i]):
                break
            i += 1

        if i >= n:
            break
        fb_line = lines[i].strip()
        i += 1
        if fb_line.startswith("Feedback:"):
            ans_parts = [fb_line[len("Feedback:") :].strip()]
        else:
            ans_parts = [fb_line]
        while i < n:
            L = lines[i]
            if is_question_start(L):
                break
            if should_skip_between_options_and_feedback(L):
                i += 1
                continue
            if L.strip().startswith("Feedback:") and ans_parts:
                # duplicate feedback block (PDF glitch) — stop before second Feedback
                break
            ans_parts.append(L.rstrip())
            i += 1
        while ans_parts and ans_parts[-1] == "":
            ans_parts.pop()
        # Trim explanation after common delimiters (keep main feedback)
        cut = len(ans_parts)
        for j, ap in enumerate(ans_parts):
            s = ap.strip()
            if s.startswith("The incorrect choices"):
                cut = j
                break
            if s.startswith("Incorrect choices are:"):
                cut = j
                break
            if s.startswith("Incorrect choices are"):
                cut = j
                break
            if s.startswith("Other answer choices:"):
                cut = j
                break
            if s.startswith("All other answer options"):
                cut = j
                break
            if s.startswith("The other choices are:"):
                cut = j
                break
        ans_parts = ans_parts[:cut]
        while ans_parts and ans_parts[-1] == "":
            ans_parts.pop()

        # Normalize options to A) B) style
        norm_opts = []
        for op in options:
            op = op.strip()
            if not op:
                continue
            if op[1:].startswith(")"):
                letter = op[0].upper()
                rest = op[2:].strip()
                norm_opts.append(f"{letter}) {rest}")
            else:
                norm_opts.append(op)

        stem_text = " ".join(s.strip() for s in stem_parts if s.strip())
        q_body = scrub_keep_newlines(stem_text + "\n\n" + "\n".join(norm_opts))
        answer_text = scrub_keep_newlines("\n".join(s.strip() for s in ans_parts if s.strip()))

        items.append({"question": q_body, "answer": answer_text})

    # Assign sequential ids 1..N
    for idx, it in enumerate(items, start=1):
        it["id"] = idx
    return items


def ts_escape(s: str) -> str:
    return (
        s.replace("\\", "\\\\")
        .replace('"', '\\"')
        .replace("\r", "")
        .replace("\n", "\\n")
    )


def main():
    text = EXTRACT.read_text(encoding="utf-8")
    lines = text.splitlines()
    items = parse_questions(lines)
    if not items:
        raise SystemExit("No questions parsed")

    parts = [
        "export type Flashcard = {",
        "  id: number;",
        "  question: string;",
        "  answer: string;",
        "};",
        "",
        "// Source: LEED GA Question Bank 2025 (LEED v4 BD+C) — parsed from course PDF",
        f"export const questions: Flashcard[] = [",
    ]
    for it in items:
        parts.append("  {")
        parts.append(f'    id: {it["id"]},')
        parts.append(f'    question: "{ts_escape(it["question"])}",')
        parts.append(f'    answer: "{ts_escape(it["answer"])}",')
        parts.append("  },")
    parts.append("];")
    parts.append("")
    OUT.write_text("\n".join(parts), encoding="utf-8")
    print("Wrote", OUT, "count:", len(items))


if __name__ == "__main__":
    main()
