import json
import re
import shutil
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCE_ROOT = (
    ROOT
    / "data"
    / "extracted(各代理生成區)"
    / "詳解.圖解(gemini notebook)桌面版"
)
QUESTION_BANK_PATH = ROOT / "data" / "extracted(各代理生成區)" / "questions.js"
PUBLISHED_ROOT = ROOT / "docs" / "data" / "extracted" / "gemini-desktop"
LOCAL_INDEX_PATH = (
    ROOT
    / "data"
    / "extracted(各代理生成區)"
    / "gemini_desktop_explanation_index.js"
)
PUBLISHED_INDEX_PATH = (
    ROOT / "docs" / "data" / "extracted" / "gemini_desktop_explanation_index.js"
)
GROUP_PATTERN = re.compile(
    r"^(?:\((?P<parenthesized_year>\d{3})\)|(?P<year>\d{3}))"
    r"\.4-(?P<session>[1-4])\.(?P<subject>第一科|第二科)$"
)
QUESTION_PATTERN = re.compile(r"^\((\d+)")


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


def question_group_key(question):
    session_match = re.search(r"4-(\d)", question.get("session", ""))
    if not session_match:
        raise ValueError(f"Unrecognized session for question {question.get('id')}")
    if question.get("subject") == "first":
        subject = "第一科"
    elif question.get("subject") == "second":
        subject = "第二科"
    else:
        raise ValueError(f"Unrecognized subject for question {question.get('id')}")
    return question.get("year"), session_match.group(1), subject


def build_index(question_bank, source_root=SOURCE_ROOT):
    questions_by_group = {}
    for question in question_bank["questions"]:
        group_key = question_group_key(question)
        questions_by_group.setdefault(group_key, {})[question["number"]] = question

    explanations = {}
    source_root = Path(source_root)
    for group_dir in sorted(source_root.iterdir()):
        if not group_dir.is_dir():
            continue
        group_match = GROUP_PATTERN.fullmatch(group_dir.name)
        if not group_match:
            raise ValueError(f"Unrecognized Gemini explanation folder: {group_dir.name}")

        year = group_match.group("parenthesized_year") or group_match.group("year")
        session = group_match.group("session")
        subject_label = group_match.group("subject")
        group_key = (year, session, subject_label)
        questions = questions_by_group.get(group_key)
        if not questions:
            raise ValueError(f"No matching questions for Gemini folder: {group_dir.name}")

        for image_path in sorted(group_dir.glob("*.png")):
            number_match = QUESTION_PATTERN.match(image_path.name)
            if not number_match:
                raise ValueError(f"PNG filename has no question number: {image_path}")
            number = int(number_match.group(1))
            question = questions.get(number)
            if question is None:
                raise ValueError(f"No matching question for Gemini image: {image_path}")

            relative_path = (
                Path("data")
                / "extracted"
                / "gemini-desktop"
                / group_dir.name
                / image_path.name
            ).as_posix()
            explanations.setdefault(question["id"], []).append(
                {"path": relative_path, "label": image_path.name}
            )

    if not explanations:
        raise ValueError(f"No Gemini PNG files found in {source_root}")
    return explanations


def render_index_script(explanations, published=True):
    root = "data/extracted/gemini-desktop"
    if not published:
        root = (
            "data/extracted(各代理生成區)/"
            "詳解.圖解(gemini notebook)桌面版"
        )

    index = {}
    for question_id, images in sorted(explanations.items()):
        index[question_id] = [
            {
                "path": (
                    image["path"]
                    if published
                    else image["path"].replace(
                        "data/extracted/gemini-desktop",
                        root,
                        1,
                    )
                ),
                "label": image["label"],
            }
            for image in images
        ]
    return (
        "window.GEMINI_DESKTOP_EXPLANATIONS = "
        + json.dumps(index, ensure_ascii=False, separators=(",", ":"))
        + ";\n"
    )


def publish_images(source_root=SOURCE_ROOT, published_root=PUBLISHED_ROOT):
    source_root = Path(source_root)
    published_root = Path(published_root)
    copied = 0
    for group_dir in sorted(source_root.iterdir()):
        if not group_dir.is_dir():
            continue
        destination_dir = published_root / group_dir.name
        destination_dir.mkdir(parents=True, exist_ok=True)
        for image_path in group_dir.glob("*.png"):
            shutil.copy2(image_path, destination_dir / image_path.name)
            copied += 1
    return copied


def main():
    explanations = build_index(load_question_bank())
    image_count = publish_images()
    LOCAL_INDEX_PATH.write_text(
        render_index_script(explanations, published=False),
        encoding="utf-8",
    )
    PUBLISHED_INDEX_PATH.write_text(
        render_index_script(explanations),
        encoding="utf-8",
    )
    print(
        f"Published {image_count} Gemini PNG files for "
        f"{len(explanations)} questions."
    )


if __name__ == "__main__":
    main()
