import os
from datetime import date as date_type, time as time_type, datetime, timedelta
from typing import Optional

from fastapi import FastAPI, Depends, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from database import engine, Base, get_db
import models
from auth import (hash_password, verify_password, validate_password, token_response,
                  get_current_user, require_role)
from triage import triage as run_triage

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Hospital Appointment System")

SLOT_MINUTES = 30      # her randevu 30 dakika
BOOKING_WINDOW = 14    # MHRS gibi: en fazla 14 gün sonrasına randevu


# ---------- İstek şemaları ----------
class AppointmentCreate(BaseModel):
    # Hasta bilgisi gövdede gönderilmez; giriş yapan kullanıcının token'ından alınır
    doctor_id: int
    date: date_type   # örn. "2026-11-16"
    time: time_type   # örn. "09:30"
    complaint: Optional[str] = None          # triyaj ekranında yazılan şikâyet (isteğe bağlı)
    suggested_branch: Optional[str] = None   # triyajın önerdiği klinik adı


class LoginRequest(BaseModel):
    email: str
    password: str


class RegisterRequest(BaseModel):
    full_name: str
    email: str
    password: str

class ProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    birth_date: Optional[date_type] = None   # örn. "2004-05-17"

# Türkçe alfabetik sıralama (veritabanı Ç, Ğ, İ, Ö, Ş, Ü harflerini sona atıyor)
TR_ALPHABET = "abcçdefgğhıijklmnoöprsştuüvyz"
TR_ORDER = {ch: i for i, ch in enumerate(TR_ALPHABET)}


def tr_key(text: str):
    lowered = text.replace("I", "ı").replace("İ", "i").lower()
    return [TR_ORDER.get(ch, 100 + ord(ch)) for ch in lowered]


# ---------- Randevu algoritması: yardımcı fonksiyonlar ----------
def generate_slots(start: time_type, end: time_type):
    """Çalışma saatini 30 dakikalık dilimlere böler: 09:00, 09:30, ... 16:30"""
    slots = []
    current = datetime.combine(date_type.today(), start)
    end_dt = datetime.combine(date_type.today(), end)
    while current + timedelta(minutes=SLOT_MINUTES) <= end_dt:
        slots.append(current.time())
        current += timedelta(minutes=SLOT_MINUTES)
    return slots


def is_on_leave(db: Session, doctor_id: int, day: date_type) -> bool:
    return db.query(models.DoctorLeave).filter_by(doctor_id=doctor_id, date=day).first() is not None


def get_working_slots(db: Session, doctor_id: int, day: date_type):
    """Doktorun o gün çalıştığı tüm dilimler (dolu/boş fark etmeksizin). İzinli günde boş liste."""
    if is_on_leave(db, doctor_id, day):
        return []
    hours = db.query(models.WorkingHour).filter_by(
        doctor_id=doctor_id, weekday=day.weekday()).all()
    slots = []
    for wh in hours:
        slots += generate_slots(wh.start_time, wh.end_time)
    return slots


def get_booked_slots(db: Session, doctor_id: int, day: date_type):
    """O gün aktif randevusu olan (dolu) dilimler."""
    rows = db.query(models.Appointment).filter_by(
        doctor_id=doctor_id, date=day, status="active").all()
    return {a.time for a in rows}


def get_free_slots(db: Session, doctor_id: int, day: date_type):
    """Boş dilimler = çalışma dilimleri - dolu dilimler - geçmiş saatler"""
    working = get_working_slots(db, doctor_id, day)
    booked = get_booked_slots(db, doctor_id, day)
    now = datetime.now()
    return [s for s in working if s not in booked and datetime.combine(day, s) > now]


def doctor_query(db: Session, city_id=None, district_id=None,
                 hospital_id=None, branch_id=None):
    """İl / ilçe / hastane / klinik filtrelerine göre doktor sorgusu."""
    q = (db.query(models.Doctor)
         .join(models.Hospital, models.Doctor.hospital_id == models.Hospital.id)
         .join(models.District, models.Hospital.district_id == models.District.id))
    if city_id:
        q = q.filter(models.District.city_id == city_id)
    if district_id:
        q = q.filter(models.Hospital.district_id == district_id)
    if hospital_id:
        q = q.filter(models.Doctor.hospital_id == hospital_id)
    if branch_id:
        q = q.filter(models.Doctor.branch_id == branch_id)
    return q


def doctor_json(d: models.Doctor):
    return {"id": d.id, "title": d.title, "full_name": d.full_name,
            "display_name": d.display_name,
            "branch": d.branch.name, "hospital_id": d.hospital_id,
            "hospital": d.hospital.name, "district": d.hospital.district.name,
            "city": d.hospital.district.city.name}


# ---------- Genel ----------
@app.get("/")
def home():
    return {"message": "Hospital Appointment System çalışıyor!"}


# ---------- Kimlik doğrulama ----------
@app.post("/register", status_code=201)
def register(data: RegisterRequest, db: Session = Depends(get_db)):
    """Yeni hasta hesabı açar ve doğrudan giriş yapmış sayar (token döner).
    Doktor ve admin hesapları kayıt sayfasından açılamaz."""
    email = data.email.strip().lower()
    full_name = data.full_name.strip()
    if not full_name or "@" not in email:
        raise HTTPException(400, "Ad soyad ve geçerli bir e-posta girin")
    validate_password(data.password)
    if db.query(models.User).filter_by(email=email).first():
        raise HTTPException(409, "Bu e-posta ile kayıtlı bir hesap zaten var")
    patient = models.Patient(full_name=full_name)
    user = models.User(email=email, password_hash=hash_password(data.password),
                       role="patient", patient=patient)
    db.add(user)
    db.commit()
    db.refresh(user)
    return token_response(user)


@app.post("/login")
def login(data: LoginRequest, db: Session = Depends(get_db)):
    """Hasta, doktor ve admin aynı endpoint ile giriş yapar; dönen 'role' alanı kim olduğunu söyler."""
    user = db.query(models.User).filter_by(email=data.email.strip().lower()).first()
    if not user or not verify_password(data.password, user.password_hash):
        raise HTTPException(401, "E-posta veya şifre hatalı")
    return token_response(user)


@app.get("/me")
def me(user: models.User = Depends(get_current_user)):
    """Giriş yapan kullanıcının bilgileri (token geçerli mi kontrolü için de kullanılır)."""
    return {"id": user.id, "email": user.email, "role": user.role, "full_name": user.full_name,
            "patient_id": user.patient_id, "doctor_id": user.doctor_id}

# ---------- Hasta profili ----------
def age_of(birth: Optional[date_type]):
    if not birth:
        return None
    today = date_type.today()
    return today.year - birth.year - ((today.month, today.day) < (birth.month, birth.day))


def profile_json(user: models.User, db: Session):
    p = user.patient
    rows = db.query(models.Appointment).filter_by(patient_id=p.id).all()
    now = datetime.now()
    upcoming = [a for a in rows if a.status == "active" and datetime.combine(a.date, a.time) > now]
    return {"full_name": p.full_name, "email": user.email,
            "birth_date": p.birth_date, "age": age_of(p.birth_date),
            "member_since": user.created_at.date() if user.created_at else None,
            "stats": {"upcoming": len(upcoming),
                      "completed": sum(a.status == "completed" for a in rows),
                      "cancelled": sum(a.status == "cancelled" for a in rows),
                      "records": len(p.records)}}


@app.get("/me/profile")
def my_profile(db: Session = Depends(get_db), user: models.User = Depends(require_role("patient"))):
    """Hastanın profil bilgileri: ad, e-posta, yaş ve randevu özetleri."""
    return profile_json(user, db)


@app.patch("/me/profile")
def update_profile(data: ProfileUpdate, db: Session = Depends(get_db),
                   user: models.User = Depends(require_role("patient"))):
    """Ad soyad ve doğum tarihi güncellenir. Gönderilmeyen alan değişmez."""
    p = user.patient
    if data.full_name is not None:
        name = data.full_name.strip()
        if not name or len(name) > 100:
            raise HTTPException(400, "Ad soyad 1-100 karakter olmalıdır")
        p.full_name = name
    if data.birth_date is not None:
        if data.birth_date > date_type.today():
            raise HTTPException(400, "Doğum tarihi gelecekte olamaz")
        if age_of(data.birth_date) > 120:
            raise HTTPException(400, "Geçerli bir doğum tarihi girin")
        p.birth_date = data.birth_date
    db.commit()
    return profile_json(user, db)

# ---------- Konum: il / ilçe ----------
@app.get("/cities")
def list_cities(db: Session = Depends(get_db)):
    cities = sorted(db.query(models.City).all(), key=lambda c: tr_key(c.name))
    return [{"id": c.id, "plate_code": c.plate_code, "name": c.name} for c in cities]


@app.get("/cities/{city_id}/districts")
def list_districts(city_id: int, db: Session = Depends(get_db)):
    districts = sorted(db.query(models.District).filter_by(city_id=city_id).all(),
                       key=lambda d: tr_key(d.name))
    return [{"id": d.id, "name": d.name} for d in districts]


# ---------- Klinik / hastane / doktor ----------
@app.get("/branches")
def list_branches(city_id: Optional[int] = None, district_id: Optional[int] = None,
                  db: Session = Depends(get_db)):
    """Seçilen il/ilçede doktoru bulunan klinikler (filtre yoksa hepsi)."""
    if not city_id and not district_id:
        branches = db.query(models.Branch).all()
    else:
        ids = {d.branch_id for d in doctor_query(db, city_id, district_id).all()}
        branches = db.query(models.Branch).filter(models.Branch.id.in_(ids)).all()
    branches.sort(key=lambda b: tr_key(b.name))
    return [{"id": b.id, "name": b.name} for b in branches]


@app.get("/hospitals")
def list_hospitals(city_id: Optional[int] = None, district_id: Optional[int] = None,
                   branch_id: Optional[int] = None, db: Session = Depends(get_db)):
    """Seçilen il/ilçede, seçilen klinikte doktoru olan hastaneler."""
    hospital_ids = {d.hospital_id for d in doctor_query(db, city_id, district_id,
                                                         branch_id=branch_id).all()}
    hospitals = sorted(db.query(models.Hospital).filter(models.Hospital.id.in_(hospital_ids)).all(),
                       key=lambda h: tr_key(h.name))
    return [{"id": h.id, "name": h.name, "type": h.hospital_type,
             "district": h.district.name, "city": h.district.city.name} for h in hospitals]


@app.get("/doctors")
def list_doctors(city_id: Optional[int] = None, district_id: Optional[int] = None,
                 hospital_id: Optional[int] = None, branch_id: Optional[int] = None,
                 db: Session = Depends(get_db)):
    """Filtrelere uyan doktorlar + her birinin en yakın boş randevu günü."""
    if not (city_id or district_id or hospital_id):
        raise HTTPException(400, "En az il, ilçe veya hastane seçilmelidir")
    doctors = doctor_query(db, city_id, district_id, hospital_id, branch_id).limit(200).all()
    result = []
    for d in doctors:
        item = doctor_json(d)
        item["next_available"] = next_available_day(db, d.id)
        result.append(item)
    # En erken boş randevusu olan doktor en üstte
    result.sort(key=lambda x: (x["next_available"] is None, x["next_available"] or ""))
    return result


def next_available_day(db: Session, doctor_id: int):
    today = date_type.today()
    for i in range(BOOKING_WINDOW + 1):
        day = today + timedelta(days=i)
        if get_free_slots(db, doctor_id, day):
            return day.isoformat()
    return None


@app.get("/doctors/{doctor_id}/days")
def available_days(doctor_id: int, db: Session = Depends(get_db)):
    """Önümüzdeki 14 gün için her gündeki boş randevu sayısı (gün kartları için)."""
    if not db.get(models.Doctor, doctor_id):
        raise HTTPException(404, "Doktor bulunamadı")
    today = date_type.today()
    days = []
    for i in range(BOOKING_WINDOW + 1):
        day = today + timedelta(days=i)
        days.append({"date": day.isoformat(), "weekday": day.weekday(),
                     "free_count": len(get_free_slots(db, doctor_id, day))})
    return days


@app.get("/doctors/{doctor_id}/slots")
def available_slots(doctor_id: int, day: date_type, db: Session = Depends(get_db)):
    """Seçilen doktorun seçilen gündeki BOŞ saatleri."""
    doctor = db.get(models.Doctor, doctor_id)
    if not doctor:
        raise HTTPException(404, "Doktor bulunamadı")
    free = get_free_slots(db, doctor_id, day)
    return {"doctor": doctor_json(doctor), "date": day,
            "free_slots": [s.strftime("%H:%M") for s in free]}


# ---------- Randevu ----------
@app.post("/appointments", status_code=201)
def create_appointment(data: AppointmentCreate, db: Session = Depends(get_db),
                       user: models.User = Depends(require_role("patient"))):
    """Randevu oluşturur. ÇAKIŞMA KONTROLÜ burada yapılır.
    Randevuyu yalnızca giriş yapmış hasta, kendi adına alabilir."""
    patient_id = user.patient_id
    # 1) Doktor var mı? (Hasta, token ile doğrulandı)
    doctor = db.get(models.Doctor, data.doctor_id)
    if not doctor:
        raise HTTPException(404, "Doktor bulunamadı")
    complaint, suggested = clean_triage_info(db, data)

    # 2) Geçmiş bir zaman mı / 14 günden ileri mi?
    if datetime.combine(data.date, data.time) <= datetime.now():
        raise HTTPException(400, "Geçmiş bir tarihe randevu alınamaz")
    if data.date > date_type.today() + timedelta(days=BOOKING_WINDOW):
        raise HTTPException(400, f"En fazla {BOOKING_WINDOW} gün sonrasına randevu alınabilir")

    # 3) Doktor o gün izinli mi? Değilse, saat çalışma saatleri içinde mi?
    if is_on_leave(db, data.doctor_id, data.date):
        raise HTTPException(400, "Doktor bu tarihte izinli")
    if data.time not in get_working_slots(db, data.doctor_id, data.date):
        raise HTTPException(400, "Seçilen saat doktorun çalışma saatleri dışında")

    # 4) Hastanın aynı saatte başka bir randevusu var mı?
    patient_busy = db.query(models.Appointment).filter_by(
        patient_id=patient_id, date=data.date,
        time=data.time, status="active").first()
    if patient_busy:
        raise HTTPException(409, "Bu saatte zaten başka bir randevunuz var")

    # 5) Hastanın aynı klinikte aktif randevusu var mı? (MHRS kuralı)
    same_branch = (db.query(models.Appointment)
                   .join(models.Doctor, models.Appointment.doctor_id == models.Doctor.id)
                   .filter(models.Appointment.patient_id == patient_id,
                           models.Appointment.status == "active",
                           models.Appointment.date >= date_type.today(),
                           models.Doctor.branch_id == doctor.branch_id)
                   .first())
    if same_branch:
        raise HTTPException(409, "Bu klinikte zaten aktif bir randevunuz var")

    # 6) Doktorun bu dilimi dolu mu?
    existing = db.query(models.Appointment).filter_by(
        doctor_id=data.doctor_id, date=data.date, time=data.time).first()
    if existing and existing.status != "cancelled":
        raise HTTPException(409, "Bu saat dolu, lütfen başka bir saat seçin")

    try:
        if existing:  # daha önce iptal edilmiş dilim -> yeniden kullan
            existing.patient_id = patient_id
            existing.status = "active"
            existing.complaint = complaint            # eski hastanın şikâyeti kalmasın
            existing.suggested_branch = suggested
            existing.created_at = datetime.now()
            appointment = existing
        else:
            appointment = models.Appointment(
                patient_id=patient_id, doctor_id=data.doctor_id,
                date=data.date, time=data.time,
                complaint=complaint, suggested_branch=suggested)
            db.add(appointment)
        db.commit()
    except IntegrityError:
        # Aynı anda iki kişi aynı slotu almaya çalışırsa veritabanı engeller
        db.rollback()
        raise HTTPException(409, "Bu saat az önce başka bir hasta tarafından alındı")

    db.refresh(appointment)
    return appointment_json(appointment)

def clean_triage_info(db: Session, data: AppointmentCreate):
    """Triyaj bilgisini temizler. Şikâyet yoksa ikisi de boş kalır;
    önerilen klinik gerçek bir klinik adı değilse yok sayılır."""
    complaint = (data.complaint or "").strip()
    if not complaint:
        return None, None
    if len(complaint) > 1000:
        raise HTTPException(400, "Şikâyet metni en fazla 1000 karakter olabilir")
    suggested = data.suggested_branch
    if suggested and not db.query(models.Branch).filter_by(name=suggested).first():
        suggested = None
    return complaint, suggested

def appointment_json(a: models.Appointment):
    h = a.doctor.hospital
    return {"id": a.id, "doctor": a.doctor.display_name, "branch": a.doctor.branch.name,
            "hospital": h.name, "district": h.district.name, "city": h.district.city.name,
            "date": a.date, "time": a.time.strftime("%H:%M"), "status": a.status,
            "complaint": a.complaint, "suggested_branch": a.suggested_branch}


@app.get("/me/appointments")
def my_appointments(db: Session = Depends(get_db),
                    user: models.User = Depends(require_role("patient"))):
    """Giriş yapan hastanın randevuları (başkasınınkini görmek mümkün değil)."""
    rows = db.query(models.Appointment).filter_by(patient_id=user.patient_id).order_by(
        models.Appointment.date.desc(), models.Appointment.time.desc()).all()
    return [appointment_json(a) for a in rows]


@app.patch("/appointments/{appointment_id}/cancel")
def cancel_appointment(appointment_id: int, db: Session = Depends(get_db),
                       user: models.User = Depends(get_current_user)):
    """Hasta kendi randevusunu, doktor kendi hastasının randevusunu, admin her randevuyu iptal edebilir."""
    appointment = db.get(models.Appointment, appointment_id)
    if not appointment:
        raise HTTPException(404, "Randevu bulunamadı")
    allowed = (
        (user.role == "patient" and appointment.patient_id == user.patient_id)
        or (user.role == "doctor" and appointment.doctor_id == user.doctor_id)
        or user.role == "admin"
    )
    if not allowed:
        # Başkasının randevusunun var olup olmadığını da belli etmemek için 404 dönülür
        raise HTTPException(404, "Randevu bulunamadı")
    if appointment.status == "cancelled":
        raise HTTPException(400, "Bu randevu zaten iptal edilmiş")
    if appointment.status == "completed":
        raise HTTPException(400, "Muayenesi yapılmış randevu iptal edilemez")
    appointment.status = "cancelled"
    db.commit()
    return {"id": appointment.id, "status": appointment.status}


# ---------- Doktor paneli ----------
# Bu bölümdeki her endpoint yalnızca "doctor" rolüne açıktır. Doktor kimliği token'dan
# alınır (user.doctor_id), yani bir doktor başka bir doktorun verisine ulaşamaz.
class WorkingHourItem(BaseModel):
    weekday: int          # 0 = Pazartesi ... 6 = Pazar
    start: time_type      # örn. "09:00"
    end: time_type        # örn. "12:00"


class WorkingHoursUpdate(BaseModel):
    hours: list[WorkingHourItem]   # haftanın tamamı; gönderilmeyen gün = çalışılmıyor


class LeaveCreate(BaseModel):
    date: date_type
    reason: Optional[str] = None


class RecordCreate(BaseModel):
    diagnosis: str
    notes: Optional[str] = None


def upcoming_active_appointments(db: Session, doctor_id: int, day: Optional[date_type] = None):
    """Doktorun henüz saati gelmemiş aktif randevuları (istenirse tek bir gün için)."""
    q = db.query(models.Appointment).filter(
        models.Appointment.doctor_id == doctor_id,
        models.Appointment.status == "active",
        models.Appointment.date >= date_type.today())
    if day:
        q = q.filter(models.Appointment.date == day)
    now = datetime.now()
    rows = q.order_by(models.Appointment.date, models.Appointment.time).all()
    return [a for a in rows if datetime.combine(a.date, a.time) > now]


def conflict_message(prefix: str, appointments) -> str:
    """Çakışan randevuları doktora okunur şekilde listeler (en fazla 3 tanesini yazar)."""
    sample = ", ".join(f"{a.date.strftime('%d.%m.%Y')} {a.time.strftime('%H:%M')}"
                       for a in appointments[:3])
    more = f" ve {len(appointments) - 3} randevu daha" if len(appointments) > 3 else ""
    return (f"{prefix} {len(appointments)} aktif randevunuz var ({sample}{more}). "
            "Önce bu randevuları iptal edin.")


def record_json(r: models.MedicalRecord):
    a = r.appointment
    return {"id": r.id,
            "date": a.date if a else r.created_at.date(),
            "time": a.time.strftime("%H:%M") if a else None,
            "doctor": r.doctor.display_name, "branch": r.doctor.branch.name,
            "hospital": r.doctor.hospital.name,
            "diagnosis": r.diagnosis, "notes": r.notes}

@app.get("/doctor/appointments")
def doctor_appointments(day: Optional[date_type] = None, db: Session = Depends(get_db),
                        user: models.User = Depends(require_role("doctor"))):
    """Doktorun bir günlük randevu listesi (gün verilmezse bugün)."""
    day = day or date_type.today()
    rows = db.query(models.Appointment).filter_by(doctor_id=user.doctor_id, date=day).order_by(
        models.Appointment.time).all()
    return {"date": day, "on_leave": is_on_leave(db, user.doctor_id, day),
            "appointments": [{"id": a.id, "time": a.time.strftime("%H:%M"), "status": a.status,
                              "patient_id": a.patient_id, "patient_name": a.patient.full_name,
                              "has_record": a.record is not None,
                              "complaint": a.complaint, "suggested_branch": a.suggested_branch}
                             for a in rows]}


@app.get("/doctor/working-hours")
def get_working_hours(db: Session = Depends(get_db),
                      user: models.User = Depends(require_role("doctor"))):
    rows = db.query(models.WorkingHour).filter_by(doctor_id=user.doctor_id).order_by(
        models.WorkingHour.weekday, models.WorkingHour.start_time).all()
    return [{"weekday": h.weekday, "start": h.start_time.strftime("%H:%M"),
             "end": h.end_time.strftime("%H:%M")} for h in rows]


@app.put("/doctor/working-hours")
def update_working_hours(data: WorkingHoursUpdate, db: Session = Depends(get_db),
                         user: models.User = Depends(require_role("doctor"))):
    """Haftalık çalışma saatlerini tümüyle değiştirir. Bir güne birden fazla aralık verilebilir
    (ör. öğle arası için 09:00-12:00 ve 13:00-17:00)."""
    # 1) Biçim kontrolleri
    by_day = {}
    for h in data.hours:
        if not 0 <= h.weekday <= 6:
            raise HTTPException(400, "Gün 0 (Pazartesi) ile 6 (Pazar) arasında olmalıdır")
        if h.start.minute % SLOT_MINUTES or h.end.minute % SLOT_MINUTES or h.start.second or h.end.second:
            raise HTTPException(400, "Saatler 30 dakikalık dilimlere uymalıdır (ör. 09:00, 09:30)")
        if h.start >= h.end:
            raise HTTPException(400, "Başlangıç saati bitiş saatinden önce olmalıdır")
        by_day.setdefault(h.weekday, []).append(h)
    for intervals in by_day.values():
        intervals.sort(key=lambda h: h.start)
        for prev, nxt in zip(intervals, intervals[1:]):
            if nxt.start < prev.end:
                raise HTTPException(400, "Aynı gün içindeki çalışma aralıkları çakışıyor")

    # 2) Çakışma kuralı (A seçeneği): yeni saatlerin dışında kalan aktif randevu varsa reddet,
    #    çünkü hastaya haber verecek bir bildirim sistemimiz yok.
    new_slots = {wd: {s for h in hs for s in generate_slots(h.start, h.end)} for wd, hs in by_day.items()}
    outside = [a for a in upcoming_active_appointments(db, user.doctor_id)
               if a.time not in new_slots.get(a.date.weekday(), set())]
    if outside:
        raise HTTPException(409, conflict_message("Yeni çalışma saatlerinin dışında kalan", outside))

    # 3) Eski saatleri silip yenilerini kaydet
    db.query(models.WorkingHour).filter_by(doctor_id=user.doctor_id).delete()
    for h in data.hours:
        db.add(models.WorkingHour(doctor_id=user.doctor_id, weekday=h.weekday,
                                  start_time=h.start, end_time=h.end))
    db.commit()
    return get_working_hours(db, user)

@app.get("/doctor/leaves")
def list_leaves(db: Session = Depends(get_db), user: models.User = Depends(require_role("doctor"))):
    """Bugünden itibaren planlanmış izin günleri."""
    rows = db.query(models.DoctorLeave).filter(
        models.DoctorLeave.doctor_id == user.doctor_id,
        models.DoctorLeave.date >= date_type.today()).order_by(models.DoctorLeave.date).all()
    return [{"id": l.id, "date": l.date, "reason": l.reason} for l in rows]


@app.post("/doctor/leaves", status_code=201)
def add_leave(data: LeaveCreate, db: Session = Depends(get_db),
              user: models.User = Depends(require_role("doctor"))):
    if data.date < date_type.today():
        raise HTTPException(400, "Geçmiş bir tarihe izin eklenemez")
    if data.date > date_type.today() + timedelta(days=365):
        raise HTTPException(400, "En fazla 1 yıl sonrasına izin eklenebilir")
    if is_on_leave(db, user.doctor_id, data.date):
        raise HTTPException(409, "Bu tarihte zaten izniniz var")
    # Çakışma kuralı (A seçeneği): o gün aktif randevu varsa önce iptal edilmeli
    booked = upcoming_active_appointments(db, user.doctor_id, data.date)
    if booked:
        raise HTTPException(409, conflict_message("Bu tarihte", booked))
    reason = (data.reason or "").strip()[:200] or None
    leave = models.DoctorLeave(doctor_id=user.doctor_id, date=data.date, reason=reason)
    db.add(leave)
    db.commit()
    db.refresh(leave)
    return {"id": leave.id, "date": leave.date, "reason": leave.reason}


@app.delete("/doctor/leaves/{leave_id}")
def delete_leave(leave_id: int, db: Session = Depends(get_db),
                 user: models.User = Depends(require_role("doctor"))):
    leave = db.get(models.DoctorLeave, leave_id)
    if not leave or leave.doctor_id != user.doctor_id:
        raise HTTPException(404, "İzin kaydı bulunamadı")
    db.delete(leave)
    db.commit()
    return {"deleted": leave_id}

@app.post("/doctor/appointments/{appointment_id}/record", status_code=201)
def add_medical_record(appointment_id: int, data: RecordCreate, db: Session = Depends(get_db),
                       user: models.User = Depends(require_role("doctor"))):
    """Muayene sonrası tanı ve not ekler; randevu 'completed' (tamamlandı) olur."""
    a = db.get(models.Appointment, appointment_id)
    if not a or a.doctor_id != user.doctor_id:
        raise HTTPException(404, "Randevu bulunamadı")
    if a.status == "cancelled":
        raise HTTPException(400, "İptal edilmiş randevuya muayene kaydı eklenemez")
    if a.record is not None or a.status == "completed":
        raise HTTPException(409, "Bu randevu için muayene kaydı zaten var")
    if datetime.combine(a.date, a.time) > datetime.now():
        raise HTTPException(400, "Muayene saati gelmeden kayıt eklenemez")
    diagnosis = data.diagnosis.strip()
    notes = (data.notes or "").strip() or None
    if not diagnosis:
        raise HTTPException(400, "Tanı alanı boş bırakılamaz")
    if len(diagnosis) > 255 or (notes and len(notes) > 2000):
        raise HTTPException(400, "Tanı en fazla 255, notlar en fazla 2000 karakter olabilir")
    record = models.MedicalRecord(patient_id=a.patient_id, doctor_id=user.doctor_id,
                                  appointment_id=a.id, diagnosis=diagnosis, notes=notes)
    a.status = "completed"
    db.add(record)
    db.commit()
    db.refresh(record)
    return record_json(record)


@app.get("/doctor/patients/{patient_id}/history")
def patient_history(patient_id: int, db: Session = Depends(get_db),
                    user: models.User = Depends(require_role("doctor"))):
    """Hastanın tüm muayene geçmişi. Gizlilik kuralı: doktor yalnızca kendisinden randevu
    almış (iptal etmemiş) hastanın geçmişini görebilir; aksi hâlde hasta yokmuş gibi 404 döner."""
    my_appointments = db.query(models.Appointment).filter(
        models.Appointment.doctor_id == user.doctor_id,
        models.Appointment.patient_id == patient_id,
        models.Appointment.status != "cancelled").order_by(
        models.Appointment.date.desc(), models.Appointment.time.desc()).all()
    if not my_appointments:
        raise HTTPException(404, "Hasta bulunamadı")
    patient = db.get(models.Patient, patient_id)
    records = db.query(models.MedicalRecord).filter_by(patient_id=patient_id).order_by(
        models.MedicalRecord.created_at.desc()).all()
    return {"patient": {"id": patient.id, "full_name": patient.full_name},
            "records": [record_json(r) for r in records],
            "appointments_with_me": [appointment_json(a) for a in my_appointments]}


# ---------- Hasta: kendi muayene geçmişi ----------
@app.get("/me/records")
def my_records(db: Session = Depends(get_db), user: models.User = Depends(require_role("patient"))):
    rows = db.query(models.MedicalRecord).filter_by(patient_id=user.patient_id).order_by(
        models.MedicalRecord.created_at.desc()).all()
    return [record_json(r) for r in rows]



# ---------- LLM ön triyaj ----------
class TriageRequest(BaseModel):
    text: str
    lang: str = "tr"


@app.post("/triage")
def triage_endpoint(data: TriageRequest, db: Session = Depends(get_db)):
    """Şikâyet metninden uygun kliniği önerir (teşhis koymaz)."""
    text = data.text.strip()
    if len(text) < 3:
        raise HTTPException(400, "Lütfen şikâyetinizi biraz daha ayrıntılı yazın")
    if len(text) > 1000:
        raise HTTPException(400, "Şikâyet metni en fazla 1000 karakter olabilir")

    branches = {b.name: b.id for b in db.query(models.Branch).all()}
    result = run_triage(text, list(branches), data.lang)
    result["branch_id"] = branches.get(result["branch"])
    result["alternatives"] = [{"id": branches[b], "name": b} for b in result["alternatives"]]
    return result


# ---------- Frontend ----------
@app.middleware("http")
async def no_cache_frontend(request, call_next):
    """Tarayıcı frontend dosyalarını her seferinde sunucuya sorsun (eski app.js takılı kalmasın)."""
    response = await call_next(request)
    if request.url.path.startswith("/app"):
        response.headers["Cache-Control"] = "no-cache"
    return response


# frontend klasöründeki HTML/CSS/JS dosyaları http://127.0.0.1:8000/app adresinden sunulur
FRONTEND_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "frontend")
app.mount("/app", StaticFiles(directory=FRONTEND_DIR, html=True), name="frontend")