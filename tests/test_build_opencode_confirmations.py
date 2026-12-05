import unittest

from src.build_opencode_confirmations import (
    build_records,
    load_question_bank,
)


class OpenCodeConfirmationBuildTests(unittest.TestCase):
    def test_builds_complete_records_linked_to_question_bank(self):
        question_bank = load_question_bank()
        records = build_records(question_bank)

        self.assertEqual(len(records), 500)
        self.assertEqual(len({record["id"] for record in records}), 500)

        question_answers = {
            question["id"]: question["answer"]
            for question in question_bank["questions"]
        }
        for record in records:
            self.assertIn(record["id"], question_answers)
            self.assertIn("## 題目", record["markdown"])
            self.assertIn("查證來源", record["markdown"])
            self.assertIsNotNone(record["source_page"])

    def test_includes_exactly_fifty_questions_for_each_exam_set(self):
        records = build_records(load_question_bank())
        counts = {}
        for record in records:
            key = (record["year"], record["session"], record["subject"])
            counts[key] = counts.get(key, 0) + 1

        self.assertEqual(len(counts), 10)
        self.assertTrue(all(count == 50 for count in counts.values()))


if __name__ == "__main__":
    unittest.main()
