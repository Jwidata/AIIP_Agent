from __future__ import annotations

from typing import Any

from app.schemas import AnalysisPayload
from app.utils.patent_utils import generate_citation_trajectory


def _is_empty(value: Any) -> bool:
    return value in (None, "", [], {})


def _merge_prefer_non_empty(fallback: Any, candidate: Any) -> Any:
    if _is_empty(candidate):
        return fallback
    if isinstance(fallback, dict) and isinstance(candidate, dict):
        merged: dict[str, Any] = {}
        for key in set(fallback) | set(candidate):
            merged[key] = _merge_prefer_non_empty(fallback.get(key), candidate.get(key))
        return merged
    if isinstance(fallback, list) and isinstance(candidate, list):
        return candidate if candidate else fallback
    return candidate


def normalize_analysis(workflow_type: str, raw: dict[str, Any], fallback: dict[str, Any]) -> AnalysisPayload:
    merged = _merge_prefer_non_empty(fallback, raw or {})
    if merged.get("backward_citations") or merged.get("forward_citations"):
        merged["citation_trajectory_timeline"] = generate_citation_trajectory(
            merged.get("backward_citations", []) + merged.get("forward_citations", [])
        )
    return AnalysisPayload.model_validate(merged)
