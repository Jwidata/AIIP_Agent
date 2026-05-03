from __future__ import annotations

import json
from typing import Any

from openai import OpenAI

from app.config import get_settings
from app.utils.json_utils import extract_json_block, try_parse_json


class OpenAIReasoningService:
    def __init__(self) -> None:
        self.settings = get_settings()

    def is_available(self) -> bool:
        return bool(self.settings.openai_api_key)

    def analyze(self, workflow_type: str, payload: dict[str, Any]) -> tuple[dict[str, Any] | None, str, str]:
        if not self.is_available():
            return None, "", "OpenAI unavailable: deterministic fallback used"

        client = OpenAI(api_key=self.settings.openai_api_key)
        prompt = self._build_prompt(workflow_type, payload)

        try:
            response = client.responses.create(
                model=self.settings.openai_model,
                input=prompt,
                temperature=0.2,
            )
            text = getattr(response, "output_text", "") or ""
        except Exception as exc:  # pragma: no cover - network/service behavior
            return None, str(exc), "OpenAI unavailable: deterministic fallback used"

        parsed = try_parse_json(text)
        if parsed:
            return parsed, text, "AI analysis complete"

        parsed = extract_json_block(text)
        if parsed:
            return parsed, text, "AI analysis partially available"

        repaired = self._repair_json(text)
        if repaired:
            return repaired, text, "AI response could not be fully structured"

        return {"unstructured_reasoning": text}, text, "AI response could not be fully structured"

    def _repair_json(self, text: str) -> dict[str, Any] | None:
        if not text or not self.is_available():
            return None
        client = OpenAI(api_key=self.settings.openai_api_key)
        repair_prompt = (
            "Convert the following analysis into a single valid JSON object. "
            "Return JSON only and preserve uncertainty. Text:\n" + text
        )
        try:
            response = client.responses.create(
                model=self.settings.openai_model,
                input=repair_prompt,
                temperature=0,
            )
            repaired_text = getattr(response, "output_text", "") or ""
        except Exception:  # pragma: no cover - network/service behavior
            return None
        return try_parse_json(repaired_text) or extract_json_block(repaired_text)

    def _build_prompt(self, workflow_type: str, payload: dict[str, Any]) -> str:
        schema_hint = {
            "decision_recommendation": "string",
            "confidence": 0.0,
            "executive_summary": "string",
            "novelty_and_impact_analysis": "string",
            "closest_similar_papers": ["string"],
            "possible_patentability_signals": ["string"],
            "commercialization_paths": ["string"],
            "business_model_recommendation": "string",
            "usp_value_proposition": "string",
            "potential_industry_targets": ["string"],
            "possible_company_targets": ["string"],
            "risks": ["string"],
            "next_actions": [{"action": "string", "owner": "TTO analyst", "priority": "medium"}],
            "kpis": [{"score": 3, "label": "Novelty strength", "explanation": "string", "evidence_basis": "string", "confidence_limitation": "string"}],
            "source_provenance": ["string"],
            "missing_evidence": ["string"],
            "human_review_required": True,
        }
        workflow_instructions = {
            "research": "Focus on pre-publication patent timing, novelty cues, technology transfer relevance, likely industry targets, and concrete TTO next actions.",
            "patent": "Focus on commercialization readiness, citation interpretation, assignee relevance, outreach rationale, and target partner profiles.",
        }
        return (
            f"You are assisting a university technology transfer office with a {workflow_type} assessment. "
            "Return one JSON object only. Fill every schema field with substantive content when possible. "
            "If evidence is weak, say so explicitly in text fields instead of leaving them empty. "
            "Do not invent verified evidence, legal conclusions, clinical conclusions, or live database matches. "
            "Separate extracted facts, reasoning, inferred opportunity, and missing evidence. "
            f"Workflow guidance: {workflow_instructions.get(workflow_type, '')} "
            f"Input: {json.dumps(payload)} Schema: {json.dumps(schema_hint)}"
        )
