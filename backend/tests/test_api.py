from app.schemas import KPIResponse
from app.utils.json_utils import extract_json_block, try_parse_json
from app.utils.patent_utils import extract_patent_number, generate_citation_trajectory


def test_health_endpoint(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_research_evaluation_without_openai(client):
    response = client.post(
        "/api/research/evaluate",
        json={
            "title": "Adaptive energy materials",
            "abstract_summary": "A new adaptive material platform for efficient energy transfer.",
            "publication_status": "unpublished",
        },
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["workflow_type"] == "research"
    assert payload["ai_status"] == "OpenAI unavailable: deterministic fallback used"
    assert payload["analysis"]["human_review_required"] is True


def test_patent_evaluation_with_google_patents_url(client):
    response = client.post(
        "/api/patents/evaluate",
        json={
            "patent_url": "https://patents.google.com/patent/US1234567B2/en",
            "patent_text": "A patent concerning modular process automation.",
        },
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["source_input"]["patent_number"] == "US1234567B2"
    assert payload["analysis"]["citation_trajectory_timeline"]


def test_patent_number_extraction():
    assert extract_patent_number("https://patents.google.com/patent/EP9876543A1/de") == "EP9876543A1"
    assert extract_patent_number("", "WO2024000123A1") == "WO2024000123A1"


def test_citation_trajectory_generation():
    trajectory = generate_citation_trajectory([
        {"year": 2022},
        {"year": 2022},
        {"year": 2023},
    ])
    assert trajectory == [{"year": 2022, "count": 2}, {"year": 2023, "count": 1}]


def test_kpi_schema():
    kpi = KPIResponse(score=4, label="Novelty strength", explanation="Strong differentiation.", evidence_basis="Abstract and local notes.")
    assert kpi.score == 4


def test_case_persistence(client):
    create = client.post(
        "/api/research/evaluate",
        json={
            "title": "Robotic coating optimization",
            "abstract_summary": "Optimization system for industrial coatings.",
            "publication_status": "preprint",
        },
    )
    case_id = create.json()["id"]
    detail = client.get(f"/api/cases/{case_id}")
    assert detail.status_code == 200
    assert detail.json()["title"] == "Robotic coating optimization"


def test_ai_json_repair_fallback_helpers():
    text = 'Analysis follows. {"decision_recommendation": "Review", "confidence": 0.4}'
    assert try_parse_json(text) is None
    extracted = extract_json_block(text)
    assert extracted is not None
    assert extracted["decision_recommendation"] == "Review"
