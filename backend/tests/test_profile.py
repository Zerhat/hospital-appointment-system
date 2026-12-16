"""Hasta profili testleri: görüntüleme, güncelleme, yaş hesabı ve yetki."""
from datetime import date


def test_profile_requires_patient(client, doctor):
    assert client.get("/me/profile").status_code == 401
    assert client.get("/me/profile", headers=doctor).status_code == 403


def test_profile_view_and_update(client):
    r = client.post("/register", json={"full_name": "Profil Deneme", "email": "profil@test.com",
                                       "password": "123456"})
    headers = {"Authorization": f"Bearer {r.json()['access_token']}"}

    p = client.get("/me/profile", headers=headers).json()
    assert p["full_name"] == "Profil Deneme" and p["email"] == "profil@test.com"
    assert p["age"] is None and p["stats"]["upcoming"] == 0

    today = date.today()
    birth = date(today.year - 20, today.month, 1 if today.day > 1 else today.day)
    p = client.patch("/me/profile", headers=headers,
                     json={"full_name": "  Yeni Ad  ", "birth_date": birth.isoformat()}).json()
    assert p["full_name"] == "Yeni Ad" and p["age"] == 20
    assert client.get("/me", headers=headers).json()["full_name"] == "Yeni Ad"


def test_profile_validation(client, patient2):
    future = date(date.today().year + 1, 1, 1).isoformat()
    assert client.patch("/me/profile", headers=patient2, json={"birth_date": future}).status_code == 400
    assert client.patch("/me/profile", headers=patient2, json={"birth_date": "1800-01-01"}).status_code == 400
    assert client.patch("/me/profile", headers=patient2, json={"full_name": "   "}).status_code == 400