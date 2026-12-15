# HAS API: giriş ve yetki (backend notu)

Bu not frontend ekibi içindir: Aralık 2026 güncellemesiyle API'de kimlik doğrulama değişti.
Hasta tarafındaki mevcut ekranlar (`frontend/app.js`) bu değişikliğe uyarlandı ve çalışıyor.

## 1. Ne değişti?
| Önce | Şimdi |
| --- | --- |
| Şifre SHA-256 | Şifre **bcrypt** |
| `/login` → `{id, full_name}` | `/login` → **JWT token** + rol (aşağıda) |
| Randevu alırken gövdede `patient_id` | **`patient_id` gönderilmez**, hasta token'dan bulunur |
| `GET /patients/{id}/appointments` (herkes herkesinkini görebiliyordu) | **`GET /me/appointments`** (sadece kendi randevuların) |
| İptal: herkes her randevuyu | İptal: hasta kendi, doktor kendi hastasının, admin hepsini |
| Sadece hasta hesabı | **3 rol:** `patient`, `doctor`, `admin` |

## 2. Giriş
`POST /login` ve `POST /register` aynı cevabı döner:
```json
{
  "access_token": "eyJhbGciOi...",
  "token_type": "bearer",
  "role": "patient",
  "full_name": "Test Hasta",
  "patient_id": 1,
  "doctor_id": null
}
```
- `role` değerine göre ekran seçilir: `patient` → hasta paneli, `doctor` → doktor paneli, `admin` → yönetim paneli.
- `/register` yalnızca **hasta** hesabı açar.
- Token **8 saat** geçerlidir.

## 3. Token nasıl gönderilir?
Giriş gerektiren her istekte başlık:
```
Authorization: Bearer <access_token>
```
- **401** → giriş yok, token bozuk ya da süresi dolmuş: kullanıcıyı giriş ekranına gönderin.
- **403** → giriş var ama rol yetkisiz (ör. doktor hesabıyla randevu almak).
- `GET /me` → token geçerli mi, kim giriş yapmış.

## 4. Endpoint'ler
| Endpoint | Giriş | Rol |
| --- | --- | --- |
| `POST /register`, `POST /login` | Hayır | – |
| `GET /me` | Evet | Hepsi |
| `GET /cities`, `/cities/{id}/districts`, `/branches`, `/hospitals`, `/doctors`, `/doctors/{id}/days`, `/doctors/{id}/slots` | Hayır | – |
| `POST /triage` | Hayır | – |
| `POST /appointments` gövde: `{doctor_id, date, time}` | Evet | `patient` |
| `GET /me/appointments` | Evet | `patient` |
| `PATCH /appointments/{id}/cancel` | Evet | sahibi olan hasta, ilgili doktor, admin |

Doktor paneli endpoint'leri (`/doctor/...`) bir sonraki backend adımında bu dosyaya eklenecek.

## 5. Demo hesaplar
| Rol | E-posta | Şifre |
| --- | --- | --- |
| Hasta | hasta@test.com, hasta2@test.com | 123456 |
| Doktor | doktor@test.com | 123456 |
| Admin | admin@test.com | admin123 |

Şu an frontend doktor ve admin girişinde "yakında" mesajı gösteriyor; o ekranlar frontend tarafında yapılacak.
