"""Tests for the full-pass measurements. Run: python -m unittest discover -s validation -p "test_*.py" """
from __future__ import annotations

import json
import unittest
from datetime import date

import pilot_metrics as pm
import rewrite_metrics as rm


class RewriteMetricsTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.bank = pm.load()
        cls.ids = rm.untouched(cls.bank)

    def test_untouched_questions_leave_out_the_pilot(self):
        self.assertEqual(len(self.ids), len(self.bank) - 40)
        self.assertFalse(set(self.ids) & rm.pilot_ids())

    def test_pilot_payload_is_unchanged_by_the_pool_option(self):
        pilot = [x["id"] for x in pm.pilot()["items"]]
        self.assertEqual(pm.payload("a", "after"), pm.payload("a", "after", pool=pilot))

    def test_options_only_payload_hides_ids_and_questions(self):
        ids = self.ids[:5]
        text = pm.payload("a", "t", pool=ids)
        self.assertEqual({k for r in text.splitlines() for k in json.loads(r)}, {"n", "A", "B", "C", "D"})
        self.assertFalse(any(i in text for i in ids))

    def test_scoring_maps_shown_letters_back_to_the_key(self):
        ids = self.ids[:20]
        perfect = {str(n): pm.LETTERS[order.index(self.bank[i]["answer"])] for n, (i, order) in enumerate(pm.shuffled("t", pool=ids), 1)}
        self.assertEqual(pm.score("a", "t", perfect, pool=ids)["right"], 20)
        self.assertEqual(pm.score("a", "t", {}, pool=ids)["right"], 0)

    def test_human_draw_is_repeatable_and_skips_knowledge_questions(self):
        ids = rm.human_draw(self.bank, "t")
        self.assertEqual(ids, rm.human_draw(self.bank, "t"))
        self.assertEqual(len(ids), 10)
        self.assertTrue(all(self.bank[i]["type"] in rm.HUMAN_TYPES for i in ids))

    def test_only_a_promotion_from_knowledge_may_change_the_type(self):
        old = next(q for q in self.bank.values() if q["type"] == "knowledge")
        up = {**old, "type": "application"}
        self.assertFalse(rm.kept(old, up))
        self.assertTrue(rm.kept(old, up, allow_type=True))
        self.assertFalse(rm.kept(up, old, allow_type=True))
        self.assertFalse(rm.kept(old, {**up, "difficulty": "other"}, allow_type=True))

    def test_price_doubles_in_january_2027(self):
        self.assertEqual(rm.price(date(2026, 12, 31)), (0.75, 3.75))
        self.assertEqual(rm.price(date(2027, 1, 1)), (1.50, 7.50))


if __name__ == "__main__":
    unittest.main()
