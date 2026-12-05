import json
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCE_ROOT = (
    ROOT
    / "data"
    / "extracted(各代理生成區)"
    / "詳解.文字.推論.來源出處確認與補充並列(opencode)"
)
QUESTION_BANK_PATH = ROOT / "data" / "extracted(各代理生成區)" / "questions.js"
GROUP_PATTERN = re.compile(
    r"^(?:(114)\.4-(4)|(115)\.4-([1-4]))\.(第一科|第二科)$"
)
FILE_PATTERN = re.compile(
    r"^\((\d{2})\)(114|115)\.4-([1-4])\.(第一科|第二科)\.文字確認\.md$"
)


def load_question_bank(path=QUESTION_BANK_PATH):
    source = Path(path).read_text(encoding="utf-8")
    match = re.fullmatch(
        r"\s*window\.QUESTION_BANK\s*=\s*(\{.*\})\s*;\s*",
        source,
        flags=re.DOTALL,
    )
    if not match:
        raise ValueError(f"Unrecognized question bank format: {path}")
    return json.loads(match.group(1))


def get_publishable_markdown(source):
    start = source.find("## 題目")
    end = source.find("## 限制聲明", start + 1)
    if start < 0 or end < 0:
        raise ValueError("Missing question or limitations section")
    markdown = source[start:end].strip()
    if "### 查證來源" not in markdown and "查證來源（查核日期" not in markdown:
        raise ValueError("Missing source verification section")
    return markdown


def build_records(question_bank, source_root=SOURCE_ROOT):
    questions = question_bank["questions"]
    question_by_set = {}
    for question in questions:
        key = (
            question["year"],
            question["session"].replace("第 ", "").replace(" 次", ""),
            question["subject"],
            question["number"],
        )
        question_by_set[key] = question

    records = []
    seen_ids = set()
    source_root = Path(source_root)
    for folder in sorted(source_root.iterdir()):
        if not folder.is_dir():
            continue
        group_match = GROUP_PATTERN.fullmatch(folder.name)
        if not group_match:
            continue
        year = group_match.group(1) or group_match.group(3)
        session_number = group_match.group(2) or group_match.group(4)
        subject_label = group_match.group(5)
        subject = "first" if subject_label == "第一科" else "second"
        files = sorted(folder.glob("*.md"))
        matched_files = []
        for path in files:
            file_match = FILE_PATTERN.fullmatch(path.name)
            if file_match:
                matched_files.append(
                    (
                        int(file_match.group(1)),
                        file_match.group(2),
                        file_match.group(3),
                        file_match.group(4),
                        path,
                    )
                )
        if len(matched_files) != 50:
            raise ValueError(f"{folder.name}: expected 50 question files, found {len(matched_files)}")

        for number, file_year, file_session, file_subject, path in matched_files:
            if not 1 <= number <= 50:
                raise ValueError(f"Question number out of range: {path}")
            if (
                file_year != year
                or file_session != session_number
                or file_subject != subject_label
            ):
                raise ValueError(f"Question file does not match its folder: {path}")
            key = (year, f"4-{session_number}", subject, number)
            question = question_by_set.get(key)
            if question is None:
                raise ValueError(f"No matching question-bank entry for {path}")

            source = path.read_text(encoding="utf-8")
            answer_match = re.search(r"^\- 官方答案：\s*([A-D])(?:\s|（|\()", source, re.MULTILINE)
            if not answer_match or answer_match.group(1) != question["answer"]:
                raise ValueError(f"Official answer mismatch: {path}")

            markdown = get_publishable_markdown(source)
            page_match = re.search(
                r"題目來源：.*?第\s*(\d+)(?:\s*[–-]\s*(\d+))?\s*頁",
                source,
            )
            record_id = question["id"]
            if record_id in seen_ids:
                raise ValueError(f"Duplicate question id: {record_id}")
            seen_ids.add(record_id)
            records.append(
                {
                    "id": record_id,
                    "label": f"{year}.4-{session_number}｜{subject_label}｜第 {number:02d} 題",
                    "year": year,
                    "session": f"第 4-{session_number} 次",
                    "subject": subject_label,
                    "number": number,
                    "source_page": (
                        f"{page_match.group(1)}–{page_match.group(2)}"
                        if page_match and page_match.group(2)
                        else page_match.group(1) if page_match else None
                    ),
                    "markdown": markdown,
                }
            )

    if len(records) != 500:
        raise ValueError(f"Expected 500 OpenCode confirmations, found {len(records)}")
    if len(seen_ids) != len(records):
        raise ValueError("Question ids are not unique")
    return records


def render_data_script(records):
    data = {
        record["id"]: {
            "label": record["label"],
            "source_page": record["source_page"],
            "markdown": record["markdown"],
        }
        for record in records
    }
    return (
        "window.OPENCODE_TEXT_CONFIRMATIONS = "
        + json.dumps(data, ensure_ascii=False, separators=(",", ":"))
        + ";\n"
    )


def render_index_script(records):
    index = [
        {key: record[key] for key in ("id", "label", "year", "session", "subject", "number", "source_page")}
        for record in records
    ]
    return (
        "window.OPENCODE_TEXT_CONFIRMATIONS_INDEX = "
        + json.dumps(index, ensure_ascii=False, separators=(",", ":"))
        + ";\n"
    )


def main():
    records = build_records(load_question_bank())
    output_roots = (
        ROOT / "data" / "extracted(各代理生成區)",
        ROOT / "docs" / "data" / "extracted",
    )
    for output_root in output_roots:
        output_root.mkdir(parents=True, exist_ok=True)
        (output_root / "opencode_text_confirmation_data.js").write_text(
            render_data_script(records), encoding="utf-8"
        )
        (output_root / "opencode_text_confirmation_index.js").write_text(
            render_index_script(records), encoding="utf-8"
        )
    print(f"Generated {len(records)} OpenCode text confirmations.")


if __name__ == "__main__":
    main()
