"""
Testler için ortak hazırlık.
Testler gerçek hospital.db dosyasına dokunmaz: geçici bir veritabanı oluşturulur,
seed.py ile doldurulur ve API, FastAPI'nin TestClient'ı ile çağrılır.

Çalıştırmak için (backend klasöründe):  python -m pytest -v
"""
import os
import sys
import tempfile
from datetime import date, timedelta

import pytest

BACKEND_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, BACKEND_DIR)

_tmp_dir = tempfile.mkdtemp()
os.environ["DATABASE_URL"] = "sqlite:///" + os.path.join(_tmp_dir, "test.db")
os.environ.pop("GEMINI_API_KEY", None)        # testlerde LLM'e gerçek istek gitmesin
os.environ.pop("ANTHROPIC_API_KEY", None)
os.environ["JWT_SECRET"] = "test-secret-key-for-automated-tests-only-0123456789"

import seed                                   # noqa: E402
from fastapi.testclient import TestClient     # noqa: E402
from main import app                          # noqa: E402

@pytest.fixture(scope="session")
def doctor2(client):
    return login(client, "doktor2@test.com")

@pytest.fixture(scope="session", autouse=True)
def seeded_database():
    seed.main()


@pytest.fixture(scope="session")
def client():
    return TestClient(app)


def login(client, email, password="123456"):
    r = client.post("/login", json={"email": email, "password": password})
    assert r.status_code == 200, r.text
    return {"Authorization": f"Bearer {r.json()['access_token']}"}


@pytest.fixture(scope="session")
def patient(client):
    return login(client, "hasta@test.com")


@pytest.fixture(scope="session")
def patient2(client):
    return login(client, "hasta2@test.com")


@pytest.fixture(scope="session")
def doctor(client):
    return login(client, "doktor@test.com")


@pytest.fixture(scope="session")
def admin(client):
    return login(client, "admin@test.com", "admin123")


def next_weekday(min_days_ahead=2):
    """En az birkaç gün sonraki ilk hafta içi günü (doktorlar Pzt-Cuma çalışıyor)."""
    d = date.today() + timedelta(days=min_days_ahead)
    while d.weekday() >= 5:
        d += timedelta(days=1)
    return d


@pytest.fixture
def day():
    return next_weekday().isoformat()


@pytest.fixture(scope="session")
def demo_doctor_id(client, doctor):
    return client.get("/me", headers=doctor).json()["doctor_id"]
