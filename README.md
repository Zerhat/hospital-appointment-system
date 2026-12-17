# Hospital Appointment System (HAS)
CEN317 Engineering Design – Sevilay Çelik, Rümeysa Çiçek, Serhat Şemal Can

## Kurulum
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python seed.py
uvicorn main:app --reload
```
- Uygulama: http://127.0.0.1:8000/app
- API dokümantasyonu: http://127.0.0.1:8000/docs
- `backend/env.example` dosyasını `backend/.env` olarak kopyalayıp `JWT_SECRET` (ve isterseniz `GEMINI_API_KEY`) yazın.
- Veritabanı yapısı değiştiğinde: `python seed.py --reset`

## Demo hesaplar
| Rol | E-posta | Şifre |
| --- | --- | --- |
| Hasta | hasta@test.com, hasta2@test.com | 123456 |
| Doktor | doktor@test.com (Kardiyoloji), doktor2@test.com (Dahiliye) | 123456 |
| Doktor (diğer klinikler) | `dr.<klinik>@test.com`: dr.cocuk, dr.kadindogum, dr.genelcerrahi, dr.ortopedi, dr.kbb, dr.goz, dr.noroloji, dr.dermatoloji, dr.uroloji, dr.gogus, dr.fiziktedavi, dr.psikiyatri, dr.endokrin, dr.gastro, dr.beyincerrahi, dr.enfeksiyon, dr.romatoloji, dr.nefroloji, dr.kalpdamar (hepsi Adana Şehir Hastanesi) | 123456 |
| Admin | admin@test.com | admin123 |

## Testler
```bash
cd backend
python -m pytest -v
```
Testler geçici bir veritabanı kullanır, `hospital.db` dosyanıza dokunmaz.

## API
Giriş ve yetki kuralları: [docs/API.md](docs/API.md)
