"""Tests for the audit's flagging rules. Run: python -m unittest discover -s validation -p "test_*.py" """
from __future__ import annotations

import unittest

import audit


def question(answer="B"):
    return {"id": "D1-9999", "_file": "D1_9.json", "domain": 1, "subtopic": "Risk", "difficulty": "easy",
            "type": "knowledge", "answer": answer}


def result(answer="B", confidence=95, other=(), issue=""):
    return {"rationale": "Because.", "answer": answer, "confidence": confidence,
            "other_defensible": list(other), "item_issue": issue}


class HasItemIssueTests(unittest.TestCase):
    def test_empty_is_no_issue(self):
        self.assertFalse(audit.has_item_issue(""))
        self.assertFalse(audit.has_item_issue("   "))
        self.assertFalse(audit.has_item_issue(None))

    def test_none_phrases_are_no_issue(self):
        for text in ("None significant. The stem is clear and the distractors are plausible.",
                     "No significant flaw. The stem is clear.", "none", "N/A", "No issues."):
            with self.subTest(text=text):
                self.assertFalse(audit.has_item_issue(text))

    def test_real_issues_are_flagged(self):
        for text in ("Minor: option D is noticeably longer and more detailed than the others.",
                     "The stem is ambiguous about whether the data is at rest."):
            with self.subTest(text=text):
                self.assertTrue(audit.has_item_issue(text))


class MakeFlagsTests(unittest.TestCase):
    def flags(self, r, answer="B"):
        return audit.make_flags([question(answer)], {"D1-9999": r}, model="test-model")

    def test_clean_agreement_is_not_flagged(self):
        self.assertEqual(self.flags(result(issue="None significant.")), [])

    def test_disagreement_is_flagged(self):
        [row] = self.flags(result(answer="A"))
        self.assertEqual(row["reasons"], "disagrees with key")
        self.assertEqual((row["key"], row["model_answer"]), ("B", "A"))

    def test_real_item_issue_is_flagged(self):
        [row] = self.flags(result(issue="Option C gives the answer away."))
        self.assertEqual(row["reasons"], "item issue noted")

    def test_other_defensible_and_low_confidence(self):
        [row] = self.flags(result(confidence=50, other=["C"]))
        self.assertEqual(row["reasons"], "confidence below 70; another option also defensible")


class SchemaTests(unittest.TestCase):
    def test_rationale_comes_before_answer(self):
        keys = list(audit.RESPONSE_SCHEMA["properties"])
        self.assertLess(keys.index("rationale"), keys.index("answer"))
        self.assertEqual(audit.RESPONSE_SCHEMA["required"], keys)


if __name__ == "__main__":
    unittest.main()
