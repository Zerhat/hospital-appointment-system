"""
Kimlik doğrulama ve yetkilendirme.

- Şifreler bcrypt ile saklanır (her şifreye rastgele "salt" eklenir, kaba kuvvete karşı yavaştır).
- Girişte JWT (JSON Web Token) verilir. Frontend her istekte bu tokenı
  "Authorization: Bearer <token>" başlığında gönderir.
- Token içinde kullanıcının id'si ve rolü vardır; sunucu imzayı kontrol ettiği için
  token değiştirilemez. Böylece istek gövdesinde "patient_id" göndermeye gerek kalmaz
  ve kimse başkasının adına işlem yapamaz.
- require_role(...) ile bir endpoint'i belirli rollere (patient / doctor / admin) kapatırız.
"""
import os
import secrets
from datetime import datetime, timedelta, timezone

import bcrypt
import jwt
from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

import models
from database import get_db

BASE_DIR = os.path.dirname(os.path.abspath(__file__))


def _load_env(path=os.path.join(BASE_DIR, ".env")):
    """.env dosyasındaki ayarları okur (JWT_SECRET burada tutulur, GitHub'a yüklenmez)."""
    if not os.path.exists(path):
        return
    with open(path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                key, value = line.split("=", 1)
                os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


_load_env()

JWT_SECRET = os.environ.get("JWT_SECRET")
if not JWT_SECRET:
    # .env'de yoksa her açılışta rastgele bir anahtar üretilir:
    # çalışır ama sunucu yeniden başlayınca herkesin tekrar giriş yapması gerekir.
    JWT_SECRET = secrets.token_urlsafe(32)
    print("[auth] JWT_SECRET .env içinde tanımlı değil, geçici anahtar kullanılıyor.")
JWT_ALGORITHM = "HS256"
TOKEN_HOURS = 8
ROLES = ("patient", "doctor", "admin")


# ---------- Şifre ----------
def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(password: str, password_hash: str) -> bool:
    try:
        return bcrypt.checkpw(password.encode("utf-8"), password_hash.encode("utf-8"))
    except ValueError:  # bozuk hash ya da 72 bayttan uzun şifre
        return False


def validate_password(password: str):
    if len(password) < 6:
        raise HTTPException(400, "Şifre en az 6 karakter olmalıdır")
    if len(password.encode("utf-8")) > 72:  # bcrypt sınırı
        raise HTTPException(400, "Şifre en fazla 72 bayt olabilir")


# ---------- Token ----------
def create_token(user: models.User) -> str:
    payload = {
        "sub": str(user.id),
        "role": user.role,
        "exp": datetime.now(timezone.utc) + timedelta(hours=TOKEN_HOURS),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def token_response(user: models.User) -> dict:
    """Giriş ve kayıttan sonra frontend'e dönen bilgi."""
    return {
        "access_token": create_token(user),
        "token_type": "bearer",
        "role": user.role,
        "full_name": user.full_name,
        "patient_id": user.patient_id,
        "doctor_id": user.doctor_id,
    }


_bearer = HTTPBearer(auto_error=False)


def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(_bearer),
                     db: Session = Depends(get_db)) -> models.User:
    """Token'ı çözer ve isteği yapan kullanıcıyı döndürür. Geçersizse 401."""
    if credentials is None:
        raise HTTPException(401, "Bu işlem için giriş yapmalısınız",
                            headers={"WWW-Authenticate": "Bearer"})
    try:
        payload = jwt.decode(credentials.credentials, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        user = db.get(models.User, int(payload["sub"]))
    except jwt.ExpiredSignatureError:
        raise HTTPException(401, "Oturumunuzun süresi doldu, lütfen tekrar giriş yapın",
                            headers={"WWW-Authenticate": "Bearer"})
    except (jwt.InvalidTokenError, KeyError, ValueError):
        user = None
    if user is None:
        raise HTTPException(401, "Geçersiz oturum, lütfen tekrar giriş yapın",
                            headers={"WWW-Authenticate": "Bearer"})
    return user


def require_role(*roles):
    """Endpoint'i yalnızca verilen rollere açar. Örn: Depends(require_role("doctor"))"""
    def checker(user: models.User = Depends(get_current_user)) -> models.User:
        if user.role not in roles:
            raise HTTPException(403, "Bu işlem için yetkiniz yok")
        return user
    return checker
