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
| `GET /me/records` | Evet | `patient` (kendi muayene geçmişi) |
| `GET /me/profile` | Evet | `patient` (ad, e-posta, doğum tarihi, yaş, randevu özeti) |
| `PATCH /me/profile` gövde: `{full_name?, birth_date?}` | Evet | `patient` |

Doktor paneli endpoint'leri (`/doctor/...`) bir sonraki backend adımında bu dosyaya eklenecek.

## 5. Doktor paneli (Aralık 2026, 2. güncelleme)
Hepsi giriş ve **`doctor`** rolü ister (`doktor@test.com`, `doktor2@test.com`). Doktor kimliği token'dan alınır.

| Endpoint | Ne yapar |
| --- | --- |
| `GET /doctor/appointments?day=2026-12-17` | O günün randevuları (gün verilmezse bugün). Cevap: `{date, on_leave, appointments:[{id, time, status, patient_id, patient_name, has_record}]}`. İptal edilenler de listede (`status: "cancelled"`). |
| `GET /doctor/working-hours` | Haftalık saatler: `[{weekday, start, end}]` (`weekday` 0 = Pazartesi … 6 = Pazar) |
| `PUT /doctor/working-hours` | Gövde: `{"hours":[{"weekday":0,"start":"09:00","end":"12:00"}, …]}`. Haftanın **tamamı** gönderilir; gönderilmeyen gün = çalışılmıyor. Bir güne birden fazla aralık verilebilir (öğle arası). |
| `GET /doctor/leaves` | Bugünden sonraki izin günleri: `[{id, date, reason}]` |
| `POST /doctor/leaves` | Gövde: `{"date":"2026-12-24","reason":"Kongre"}` |
| `DELETE /doctor/leaves/{id}` | İzni siler |
| `POST /doctor/appointments/{id}/record` | Muayene kaydı: `{"diagnosis":"…","notes":"…"}`. Randevu `completed` olur. |
| `GET /doctor/patients/{patient_id}/history` | Hastanın tüm muayene geçmişi + bu doktorla randevuları |

**Kurallar ve hata kodları (ekranda `detail` mesajını göstermeniz yeterli):**
- Çalışma saatini değiştirmek ya da izin eklemek, o saatlerde **aktif randevu varsa 409** ile reddedilir; mesajda tarihler yazar. Doktor önce bu randevuları iptal etmeli (`PATCH /appointments/{id}/cancel` doktor için de çalışır).
- Saatler 30 dakikalık dilimlere uymalı, başlangıç bitişten önce olmalı, aynı gündeki aralıklar çakışmamalı → aksi hâlde **400**.
- İzinli günde hasta tarafında boş saat görünmez; randevu denemesi **400 "Doktor bu tarihte izinli"**.
- Muayene kaydı: randevu saati gelmeden **400**, iptal edilmiş randevuya **400**, ikinci kayıt **409**.
- Hasta geçmişi: doktor yalnızca kendisinden randevu almış hastayı görebilir, diğerleri **404**.
- Randevu durumları: `active`, `cancelled`, `completed` (muayenesi yapıldı; iptal edilemez).
- **Triyaj bilgisi:** `POST /appointments` gövdesine isteğe bağlı `complaint` (en fazla 1000 karakter) ve `suggested_branch` eklenebilir. Doktorun günlük listesinde ve randevu cevaplarında `complaint` ve `suggested_branch` alanları döner (triyajsız randevularda `null`). Doktor panelinde hasta adının altında gösterilebilir.

**Frontend'de yapılacaklar (Rümeysa):** doktor girişinde (`role === "doctor"`) şu an "yakında" mesajı çıkıyor (`app.js` → `handleAuth`). Doktor paneli ekranları bu endpoint'lerle yapılabilir; hasta tarafına da "Muayene geçmişim" (`GET /me/records`) eklenebilir.

## 6. Hasta profili
- `GET /me/profile` cevabı: `{full_name, email, birth_date, age, member_since, stats:{upcoming, completed, cancelled, records}}`. Doğum tarihi girilmemişse `birth_date` ve `age` = `null`.
- `PATCH /me/profile`: yalnızca gönderilen alan değişir. Örn. `{"birth_date":"2004-05-17"}`. Gelecek tarih veya 120 yaştan büyük → **400**; boş ad → **400**.
- Yaş backend'de doğum tarihinden hesaplanır (frontend hesaplamaz).
- **Frontend (Rümeysa):** üst menüdeki isme/avatara tıklayınca profil penceresi açılabilir: ad, e-posta, yaş, üyelik tarihi, randevu sayıları; doğum tarihi ve ad düzenlenebilir. Geçmiş randevular `GET /me/appointments`, muayene geçmişi `GET /me/records` ile alınır. Ad değişince üst menüdeki isim de güncellenmeli.

## 7. Demo hesaplar
| Rol | E-posta | Şifre |
| --- | --- | --- |
| Hasta | hasta@test.com, hasta2@test.com | 123456 |
| Doktor | doktor@test.com (Kardiyoloji), doktor2@test.com (Dahiliye) | 123456 |
| Doktor (diğer klinikler) | `dr.<klinik>@test.com`: dr.cocuk, dr.kadindogum, dr.genelcerrahi, dr.ortopedi, dr.kbb, dr.goz, dr.noroloji, dr.dermatoloji, dr.uroloji, dr.gogus, dr.fiziktedavi, dr.psikiyatri, dr.endokrin, dr.gastro, dr.beyincerrahi, dr.enfeksiyon, dr.romatoloji, dr.nefroloji, dr.kalpdamar (hepsi Adana Şehir Hastanesi) | 123456 |
| Admin | admin@test.com | admin123 |

Şu an frontend doktor ve admin girişinde "yakında" mesajı gösteriyor; o ekranlar frontend tarafında yapılacak.
