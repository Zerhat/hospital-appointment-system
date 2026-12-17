"""Kimlik doğrulama, şifreleme ve yetki testleri."""
from datetime import datetime, timedelta, timezone

import jwt

import auth
import models
from database import SessionLocal


def test_login_wrong_password(client):
    r = client.post("/login", json={"email": "hasta@test.com", "password": "yanlis"})
    assert r.status_code == 401


def test_login_returns_token_and_role(client):
    r = client.post("/login", json={"email": "HASTA@test.com", "password": "123456"})
    body = r.json()
    assert r.status_code == 200
    assert body["token_type"] == "bearer" and body["role"] == "patient"
    assert body["full_name"] == "Test Hasta"


def test_passwords_are_stored_with_bcrypt():
    db = SessionLocal()
    user = db.query(models.User).filter_by(email="hasta@test.com").one()
    db.close()
    assert user.password_hash.startswith("$2b$")      # bcrypt biçimi
    assert "123456" not in user.password_hash


def test_register_then_duplicate_and_short_password(client):
    r = client.post("/register", json={"full_name": "Yeni Hasta", "email": "yeni@test.com",
                                       "password": "gizli123"})
    assert r.status_code == 201 and r.json()["role"] == "patient"
    r = client.post("/register", json={"full_name": "Yeni Hasta", "email": "yeni@test.com",
                                       "password": "gizli123"})
    assert r.status_code == 409
    r = client.post("/register", json={"full_name": "Kısa", "email": "kisa@test.com",
                                       "password": "123"})
    assert r.status_code == 400


def test_me_requires_valid_token(client, patient):
    assert client.get("/me").status_code == 401
    assert client.get("/me", headers={"Authorization": "Bearer bozuk.token"}).status_code == 401
    assert client.get("/me", headers=patient).json()["role"] == "patient"


def test_expired_token_is_rejected(client):
    expired = jwt.encode({"sub": "1", "role": "patient",
                          "exp": datetime.now(timezone.utc) - timedelta(minutes=1)},
                         auth.JWT_SECRET, algorithm=auth.JWT_ALGORITHM)
    r = client.get("/me", headers={"Authorization": f"Bearer {expired}"})
    assert r.status_code == 401 and "süresi" in r.json()["detail"]


def test_forged_token_is_rejected(client):
    forged = jwt.encode({"sub": "1", "role": "admin",
                         "exp": datetime.now(timezone.utc) + timedelta(hours=1)},
                        "baska-bir-anahtar-ile-imzalanmis-sahte-token-0123456789", algorithm="HS256")
    assert client.get("/me", headers={"Authorization": f"Bearer {forged}"}).status_code == 401


def test_doctor_and_admin_roles(client, doctor, admin):
    assert client.get("/me", headers=doctor).json()["role"] == "doctor"
    assert client.get("/me", headers=admin).json()["role"] == "admin"



def test_every_clinic_has_a_demo_doctor_account(client):
    """Her klinikte giriş yapabilen bir demo doktor hesabı olmalı (toplam 21)."""
    import models
    from database import SessionLocal
    db = SessionLocal()
    branches = {u.doctor.branch.name for u in db.query(models.User).filter_by(role="doctor").all()}
    total = db.query(models.Branch).count()
    db.close()
    assert len(branches) == total == 21
    r = client.post("/login", json={"email": "dr.kbb@test.com", "password": "123456"})
    assert r.status_code == 200 and r.json()["role"] == "doctor"