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


def full_question(answer="B"):
    q = question(answer)
    q.update({"domain_name": "Security and Risk Management", "stem": "Which control is BEST?",
              "options": {"A": "alpha", "B": "bravo", "C": "charlie", "D": "delta"}})
    return q


class ShuffleTests(unittest.TestCase):
    def test_order_is_a_fixed_permutation_per_id(self):
        order = audit.option_order("D1-0001")
        self.assertEqual(sorted(order), list("ABCD"))
        self.assertEqual(order, audit.option_order("D1-0001"))
        self.assertEqual(audit.option_order("D1-0001", shuffle=False), "ABCD")
        orders = {audit.option_order(f"D1-{i:04d}") for i in range(1, 60)}
        self.assertGreater(len(orders), 1)

    def test_prompt_shows_options_in_shuffled_order(self):
        prompt = audit.question_prompt(full_question(), order="CADB")
        self.assertIn("A. charlie\nB. alpha\nC. delta\nD. bravo", prompt)

    def test_prompt_hides_domain_unless_asked(self):
        self.assertNotIn("Security and Risk Management", audit.question_prompt(full_question()))
        self.assertIn("Domain: Security and Risk Management", audit.question_prompt(full_question(), show_unit=True))

    def test_answers_map_back_to_bank_letters(self):
        # Shown A=C, B=A, C=D, D=B. The model picks shown D (bank B) and defends shown A (bank C).
        r = audit.canonicalize(result(answer="D", other=["A"]), "CADB")
        self.assertEqual(r["answer"], "B")
        self.assertEqual(r["other_defensible"], ["C"])
        self.assertEqual(r["shown_order"], "CADB")

    def test_shuffled_agreement_is_not_flagged_and_disagreement_is(self):
        agree = audit.canonicalize(result(answer="D"), "CADB")  # shown D = bank B = key
        self.assertEqual(audit.make_flags([question("B")], {"D1-9999": agree}, model="m"), [])
        wrong = audit.canonicalize(result(answer="B", other=["D"]), "CADB")  # shown B = bank A
        [row] = audit.make_flags([question("B")], {"D1-9999": wrong}, model="m")
        self.assertEqual((row["key"], row["model_answer"], row["other_defensible"]), ("B", "A", "B"))
        self.assertEqual(row["shown_order"], "CADB")
        self.assertTrue(row["reasons"].startswith("disagrees with key"))

    def test_errors_pass_through(self):
        self.assertEqual(audit.canonicalize({"error": "x"}, "CADB"), {"error": "x"})

    def test_old_cache_entries_are_asked_again(self):
        cached = {"D1-0001": result(), "D1-0002": dict(result(), shown_order="ABCD")}
        self.assertTrue(audit.needs_audit(cached, "D1-0001"))
        self.assertFalse(audit.needs_audit(cached, "D1-0002"))


class GeminiTests(unittest.TestCase):
    def test_config_has_schema_and_thinking_but_no_sampling_or_cap(self):
        cfg = audit.gemini_config("sys", "medium")
        self.assertEqual(cfg["response_json_schema"], audit.RESPONSE_SCHEMA)
        self.assertEqual(cfg["thinking_config"], {"thinking_level": "medium"})
        for banned in ("temperature", "top_p", "top_k", "max_output_tokens", "service_tier"):
            self.assertNotIn(banned, cfg)
        self.assertEqual(audit.gemini_config("sys", tier="flex")["service_tier"], "flex")

    def test_batch_config_uses_response_schema_in_order(self):
        cfg = audit.gemini_config("sys", "high", for_batch=True)
        self.assertNotIn("response_json_schema", cfg)
        schema = cfg["response_schema"]
        self.assertEqual(schema["property_ordering"], list(audit.RESPONSE_SCHEMA["properties"]))
        self.assertNotIn("additionalProperties", schema)
        self.assertEqual(schema["properties"]["answer"]["enum"], list("ABCD"))

    def test_off_schema_answers_are_errors_not_crashes(self):
        for bad in ({"best_answer": "A. Nonrepudiation"}, {"answer": None}, {"answer": ""}, {"answer": "AB"},
                    {"answer": "A", "confidence": "high"}, ["A"]):
            with self.subTest(bad=bad):
                self.assertIn("error", audit.clean_result(bad))

    def test_parse_and_missing_text(self):
        from types import SimpleNamespace as NS
        ok = audit.parse_gemini(NS(text='{"rationale":"r","answer":"C","confidence":140,"other_defensible":[],"item_issue":""}'))
        self.assertEqual((ok["answer"], ok["confidence"]), ("C", 100))
        blocked = audit.parse_gemini(NS(text=None, candidates=[NS(finish_reason=NS(name="SAFETY"))]))
        self.assertIn("SAFETY", blocked["error"])

    def test_separate_flag_files_per_provider(self):
        self.assertEqual(audit.track_settings(audit.ROOT, "data")["flags"].name, "flags.csv")
        self.assertEqual(audit.track_settings(audit.ROOT, "data", "gemini")["flags"].name, "flags-gemini.csv")
        self.assertEqual(audit.track_settings(audit.ROOT, "data-python", "gemini")["flags"].name, "flags-python-gemini.csv")

    def test_cost_estimate(self):
        from collections import Counter
        usage = Counter(requests=10, input=10_000, output=2_000, thinking=8_000)
        lines = audit.estimate_cost(usage, "gemini-4-neon", 1000)
        # standard: (10k * $3 + 10k * $15) / 1M = $0.18 for 10, so $18.00 for 1,000
        self.assertIn("standard", lines[1])
        self.assertIn("$18.00", lines[1])
        self.assertIn("$9.00", lines[2])


def flag_row(key, answer, reasons, other="", confidence="95"):
    return {"key": key, "model_answer": answer, "reasons": reasons, "other_defensible": other, "confidence": confidence}


class CompareTests(unittest.TestCase):
    def test_priorities(self):
        a = {"Q1": flag_row("A", "B", "disagrees with key"),
             "Q2": flag_row("C", "C", "another option also defensible", "D"),
             "Q3": flag_row("B", "B", "another option also defensible", "A"),
             "Q4": flag_row("", "", "API error 500: boom; rerun to retry", confidence="")}
        b = {"Q2": flag_row("C", "C", "another option also defensible", "D"),
             "Q5": flag_row("D", "D", "another option also defensible", "A"),
             "Q6": flag_row("A", "A", "confidence below 70", confidence="60"),
             "Q7": flag_row("B", "B", "item issue noted")}
        rows = {r["id"]: r for r in audit.compare_flags(a, b)}
        self.assertEqual(sorted(rows), ["Q1", "Q2", "Q4", "Q5", "Q6"])  # Q3 is Claude-only, Q7 an item issue only
        self.assertEqual((rows["Q1"]["answer_a"], rows["Q1"]["answer_b"]), ("B", "key"))
        self.assertEqual(rows["Q4"]["why"], "audit error: rerun")
        self.assertEqual({rows[q]["priority"] for q in ("Q1", "Q2", "Q4")}, {"review first"})
        self.assertEqual({rows[q]["priority"] for q in ("Q5", "Q6")}, {"review later"})
        ordered = [r["priority"] for r in audit.compare_flags(a, b)]
        self.assertEqual(ordered, sorted(ordered, key=lambda p: p != "review first"))

    def test_error_rows(self):
        self.assertTrue(audit.is_error_row({"reasons": "batch request failed: quota"}))
        self.assertFalse(audit.is_error_row({"reasons": "confidence below 70; item issue noted"}))
        self.assertFalse(audit.is_error_row({}))


class WriteFlagsTests(unittest.TestCase):
    def test_resolution_survives_reaudit(self):
        import tempfile
        from pathlib import Path
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "flags.csv"
            q1, q2 = question("B"), dict(question("B"), id="D1-9998")
            first = audit.make_flags([q1, q2], {"D1-9999": result(other=["C"]), "D1-9998": result(other=["A"])}, "m")
            audit.write_flags(first, path, {"D1-9999", "D1-9998"})
            rows = audit.read_flags(path)
            rows["D1-9999"]["resolution"] = "sharpened stem 2026-12-22"
            rows["D1-9998"]["resolution"] = "kept as is"
            with path.open("w", encoding="utf-8", newline="") as fh:
                import csv
                w = csv.DictWriter(fh, fieldnames=audit.FLAG_FIELDS)
                w.writeheader()
                w.writerows(rows.values())
            # Re-audit: D1-9999 is flagged again, D1-9998 is clean now.
            again = audit.make_flags([q1, q2], {"D1-9999": result(answer="A"), "D1-9998": result()}, "m")
            audit.write_flags(again, path, {"D1-9999", "D1-9998"})
            rows = audit.read_flags(path)
            self.assertEqual(rows["D1-9999"]["reasons"], "disagrees with key")
            self.assertEqual(rows["D1-9999"]["resolution"], "sharpened stem 2026-12-22")
            self.assertEqual(rows["D1-9998"]["resolution"], "kept as is")


class BatchTests(unittest.TestCase):
    def test_poll_retries_then_returns(self):
        from types import SimpleNamespace as NS
        calls = iter([OSError("blip"), NS(state=NS(name="JOB_STATE_RUNNING")), OSError("blip"),
                      NS(state=NS(name="JOB_STATE_SUCCEEDED"))])

        def get(name):
            item = next(calls)
            if isinstance(item, Exception):
                raise item
            return item
        client = NS(batches=NS(get=get))
        job = audit.wait_gemini_batch(client, "batches/x", poll_seconds=1, progress=lambda m: None, sleep=lambda s: None)
        self.assertEqual(job.state.name, "JOB_STATE_SUCCEEDED")

    def test_poll_gives_up_with_resume_hint(self):
        from types import SimpleNamespace as NS

        def get(name):
            raise OSError("down")
        client = NS(batches=NS(get=get))
        with self.assertRaisesRegex(RuntimeError, "--resume-batch batches/x"):
            audit.wait_gemini_batch(client, "batches/x", poll_seconds=1, progress=lambda m: None,
                                    max_poll_failures=2, sleep=lambda s: None)

    def test_batch_results_unshuffle_and_count_echoed_ids(self):
        from types import SimpleNamespace as NS
        qs = [dict(question("B"), id="D1-0001"), dict(question("C"), id="D1-0002")]
        order = audit.option_order("D1-0002")
        shown_c = "ABCD"[order.index("C")]  # the shown letter that is the bank's C
        text = '{"rationale":"r","answer":"%s","confidence":90,"other_defensible":[],"item_issue":""}'
        meta = NS(prompt_token_count=1, candidates_token_count=1, thoughts_token_count=1)
        job = NS(state=NS(name="JOB_STATE_SUCCEEDED"), dest=NS(inlined_responses=[
            NS(metadata=None, error=None, response=NS(text=text % "A", usage_metadata=meta)),
            NS(metadata={"id": "D1-0002"}, error=None, response=NS(text=text % shown_c, usage_metadata=meta)),
        ]))
        results, usage = audit.gemini_batch_results(job, qs)
        self.assertEqual(results["D1-0002"]["answer"], "C")
        self.assertIn("D1-0001", results)  # fell back to request order
        self.assertEqual(usage["id_echoed"], 1)


class SchemaTests(unittest.TestCase):
    def test_rationale_comes_before_answer(self):
        keys = list(audit.RESPONSE_SCHEMA["properties"])
        self.assertLess(keys.index("rationale"), keys.index("answer"))
        self.assertEqual(audit.RESPONSE_SCHEMA["required"], keys)


if __name__ == "__main__":
    unittest.main()
