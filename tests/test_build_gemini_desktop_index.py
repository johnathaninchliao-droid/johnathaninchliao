import tempfile
import unittest
from pathlib import Path

from src.build_gemini_desktop_index import (
    build_index,
    load_question_bank,
    render_index_script,
)


class GeminiDesktopIndexTests(unittest.TestCase):
    def test_published_index_covers_available_pngs_and_targets_existing_assets(self):
        root = Path(__file__).resolve().parents[1]
        question_bank = load_question_bank()
        index = build_index(question_bank)
        question_ids = {question["id"] for question in question_bank["questions"]}

        self.assertEqual(len(index), 400)
        self.assertEqual(sum(len(images) for images in index.values()), 413)
        for question_id, images in index.items():
            self.assertIn(question_id, question_ids)
            for image in images:
                self.assertTrue((root / "docs" / image["path"]).is_file())

        local_index_path = (
            root
            / "data"
            / "extracted(各代理生成區)"
            / "gemini_desktop_explanation_index.js"
        )
        published_index_path = (
            root / "docs" / "data" / "extracted" / "gemini_desktop_explanation_index.js"
        )
        self.assertTrue(
            local_index_path.read_text(encoding="utf-8").startswith(
                "window.GEMINI_DESKTOP_EXPLANATIONS = "
            )
        )
        self.assertTrue(
            published_index_path.read_text(encoding="utf-8").startswith(
                "window.GEMINI_DESKTOP_EXPLANATIONS = "
            )
        )

    def test_indexes_primary_and_supplementary_pngs_by_question_key(self):
        question_bank = {
            "questions": [
                {
                    "id": "paper-114#q1",
                    "year": "114",
                    "session": "第 4-4 次",
                    "subject": "first",
                    "number": 1,
                },
                {
                    "id": "paper-115#q35",
                    "year": "115",
                    "session": "第 4-3 次",
                    "subject": "second",
                    "number": 35,
                },
            ]
        }

        with tempfile.TemporaryDirectory() as temporary_directory:
            source_root = Path(temporary_directory)
            first_group = source_root / "(114).4-4.第一科"
            second_group = source_root / "115.4-3.第二科"
            first_group.mkdir()
            second_group.mkdir()
            (first_group / "(01)114.4-4.第一科.png").write_bytes(b"png")
            (second_group / "(35-1)115.4-3.第二科.png").write_bytes(b"png")
            (second_group / "(35)115.4-3.第二科.png").write_bytes(b"png")

            index = build_index(question_bank, source_root)

        self.assertEqual(len(index["paper-114#q1"]), 1)
        self.assertEqual(len(index["paper-115#q35"]), 2)
        self.assertTrue(
            all(
                image["path"].startswith("data/extracted/gemini-desktop/")
                for images in index.values()
                for image in images
            )
        )
        local_script = render_index_script(index, published=False)
        self.assertIn("data/extracted(各代理生成區)/", local_script)
        self.assertIn("GEMINI_DESKTOP_EXPLANATIONS", local_script)


if __name__ == "__main__":
    unittest.main()
