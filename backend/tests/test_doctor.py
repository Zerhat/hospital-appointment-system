"""Doktor paneli testleri: günlük liste, çalışma saatleri, izin, muayene kaydı, hasta geçmişi."""
from datetime import date, time, timedelta

import models
from database import SessionLocal

DEFAULT_HOURS = [{"weekday": d, "start": "09:00", "end": "17:00"} for d in range(5)]


def book(client, headers, doctor_id, day, at):
    return client.post("/appointments", headers=headers,
                       json={"doctor_id": doctor_id, "date": day, "time": at})


def cancel(client, headers, appointment_id):
    return client.patch(f"/appointments/{appointment_id}/cancel", headers=headers)


def past_appointment(email, doctor_id, at):
    """Geçmiş tarihli randevu (API geçmişe randevu vermediği için doğrudan veritabanına yazılır)."""
    db = SessionLocal()
    patient_id = db.query(models.User).filter_by(email=email).one().patient_id
    a = models.Appointment(patient_id=patient_id, doctor_id=doctor_id,
                           date=date.today() - timedelta(days=3), time=at)
    db.add(a)
    db.commit()
    appointment_id = a.id
    db.close()
    return appointment_id


# ---------- Yetki ----------
def test_doctor_endpoints_are_for_doctors_only(client, patient, admin):
    assert client.get("/doctor/appointments").status_code == 401
    assert client.get("/doctor/appointments", headers=patient).status_code == 403
    assert client.get("/doctor/working-hours", headers=admin).status_code == 403


# ---------- Günlük liste ----------
def test_daily_list_shows_only_own_appointments(client, patient, doctor, doctor2, demo_doctor_id, day):
    r = book(client, patient, demo_doctor_id, day, "09:30")
    assert r.status_code == 201, r.text
    mine = client.get("/doctor/appointments", headers=doctor, params={"day": day}).json()
    other = client.get("/doctor/appointments", headers=doctor2, params={"day": day}).json()
    # Liste iptal edilenleri de gösterir; aktif olan tek randevu bizimki olmalı
    assert [a["patient_name"] for a in mine["appointments"] if a["status"] == "active"] == ["Test Hasta"]
    assert other["appointments"] == []
    cancel(client, patient, r.json()["id"])


# ---------- Çalışma saatleri ----------
def test_working_hours_validation(client, doctor):
    assert len(client.get("/doctor/working-hours", headers=doctor).json()) == 5
    bad = [
        [{"weekday": 7, "start": "09:00", "end": "17:00"}],                   # geçersiz gün
        [{"weekday": 0, "start": "09:15", "end": "17:00"}],                   # 30 dk dilime uymuyor
        [{"weekday": 0, "start": "17:00", "end": "09:00"}],                   # başlangıç > bitiş
        [{"weekday": 0, "start": "09:00", "end": "13:00"},
         {"weekday": 0, "start": "12:00", "end": "17:00"}],                   # aralıklar çakışıyor
    ]
    for hours in bad:
        assert client.put("/doctor/working-hours", headers=doctor, json={"hours": hours}).status_code == 400


def test_working_hours_change_with_lunch_break(client, doctor, demo_doctor_id, day):
    hours = [h for h in DEFAULT_HOURS if h["weekday"] != 0] + [
        {"weekday": 0, "start": "09:00", "end": "12:00"},
        {"weekday": 0, "start": "13:00", "end": "17:00"}]
    assert client.put("/doctor/working-hours", headers=doctor, json={"hours": hours}).status_code == 200
    monday = date.fromisoformat(day)
    while monday.weekday() != 0:
        monday += timedelta(days=1)
    slots = client.get("/doctor/working-hours", headers=doctor).json()
    assert {"weekday": 0, "start": "13:00", "end": "17:00"} in slots
    if monday <= date.today() + timedelta(days=14):
        free = client.get(f"/doctors/{demo_doctor_id}/slots", params={"day": monday.isoformat()}).json()
        assert "12:00" not in free["free_slots"] and "12:30" not in free["free_slots"]
    client.put("/doctor/working-hours", headers=doctor, json={"hours": DEFAULT_HOURS})


def test_working_hours_change_blocked_by_appointments(client, patient, doctor, demo_doctor_id, day):
    r = book(client, patient, demo_doctor_id, day, "16:00")
    weekday = date.fromisoformat(day).weekday()
    without_that_day = [h for h in DEFAULT_HOURS if h["weekday"] != weekday]
    resp = client.put("/doctor/working-hours", headers=doctor, json={"hours": without_that_day})
    assert resp.status_code == 409 and "aktif randevunuz var" in resp.json()["detail"]

    cancel(client, patient, r.json()["id"])               # randevu iptal edilince değişiklik yapılabilir
    assert client.put("/doctor/working-hours", headers=doctor,
                      json={"hours": without_that_day}).status_code == 200
    free = client.get(f"/doctors/{demo_doctor_id}/slots", params={"day": day}).json()
    assert free["free_slots"] == []
    client.put("/doctor/working-hours", headers=doctor, json={"hours": DEFAULT_HOURS})


# ---------- İzin ----------
def test_leave_rules(client, patient, doctor, demo_doctor_id, day):
    r = book(client, patient, demo_doctor_id, day, "11:00")
    assert client.post("/doctor/leaves", headers=doctor, json={"date": day}).status_code == 409
    cancel(client, patient, r.json()["id"])

    r = client.post("/doctor/leaves", headers=doctor, json={"date": day, "reason": "Kongre"})
    assert r.status_code == 201
    leave_id = r.json()["id"]
    assert client.post("/doctor/leaves", headers=doctor, json={"date": day}).status_code == 409

    # İzinli günde boş saat yok ve randevu alınamaz
    assert client.get(f"/doctors/{demo_doctor_id}/slots", params={"day": day}).json()["free_slots"] == []
    blocked = book(client, patient, demo_doctor_id, day, "11:00")
    assert blocked.status_code == 400 and "izinli" in blocked.json()["detail"]
    assert any(l["id"] == leave_id for l in client.get("/doctor/leaves", headers=doctor).json())

    # İzin silinince saatler geri gelir
    assert client.delete(f"/doctor/leaves/{leave_id}", headers=doctor).status_code == 200
    assert "11:00" in client.get(f"/doctors/{demo_doctor_id}/slots", params={"day": day}).json()["free_slots"]


def test_leave_date_limits_and_ownership(client, doctor, doctor2):
    yesterday = (date.today() - timedelta(days=1)).isoformat()
    assert client.post("/doctor/leaves", headers=doctor, json={"date": yesterday}).status_code == 400
    far = (date.today() + timedelta(days=30)).isoformat()
    leave_id = client.post("/doctor/leaves", headers=doctor, json={"date": far}).json()["id"]
    assert client.delete(f"/doctor/leaves/{leave_id}", headers=doctor2).status_code == 404
    assert client.delete(f"/doctor/leaves/{leave_id}", headers=doctor).status_code == 200


# ---------- Muayene kaydı ve hasta geçmişi ----------
def test_medical_record_flow(client, patient, patient2, doctor, doctor2, demo_doctor_id):
    appointment_id = past_appointment("hasta@test.com", demo_doctor_id, time(10, 0))
    url = f"/doctor/appointments/{appointment_id}/record"

    assert client.post(url, headers=doctor2, json={"diagnosis": "x"}).status_code == 404   # başka doktor
    assert client.post(url, headers=doctor, json={"diagnosis": "  "}).status_code == 400   # boş tanı
    r = client.post(url, headers=doctor, json={"diagnosis": "Hipertansiyon",
                                               "notes": "Tansiyon takibi önerildi."})
    assert r.status_code == 201
    assert client.post(url, headers=doctor, json={"diagnosis": "Tekrar"}).status_code == 409

    # Randevu tamamlandı; artık iptal edilemez
    assert cancel(client, patient, appointment_id).status_code == 400

    # Hasta kendi geçmişini görür, başka hasta göremez
    assert [x["diagnosis"] for x in client.get("/me/records", headers=patient).json()] == ["Hipertansiyon"]
    assert client.get("/me/records", headers=patient2).json() == []


def test_record_not_allowed_before_visit(client, patient, doctor, demo_doctor_id, day):
    r = book(client, patient, demo_doctor_id, day, "15:00")
    resp = client.post(f"/doctor/appointments/{r.json()['id']}/record", headers=doctor,
                       json={"diagnosis": "Erken"})
    assert resp.status_code == 400
    cancel(client, patient, r.json()["id"])


def test_patient_history_privacy(client, doctor, doctor2, patient):
    patient_id = client.get("/me", headers=patient).json()["patient_id"]
    # demo doktorun bu hastayla (geçmiş, tamamlanmış) randevusu var → görebilir
    history = client.get(f"/doctor/patients/{patient_id}/history", headers=doctor)
    assert history.status_code == 200
    assert history.json()["patient"]["full_name"] == "Test Hasta"
    assert any(r["diagnosis"] == "Hipertansiyon" for r in history.json()["records"])
    # İkinci doktorun bu hastayla randevusu yok → göremez
    assert client.get(f"/doctor/patients/{patient_id}/history", headers=doctor2).status_code == 404




# ---------- Triyaj bilgisinin randevuya kaydedilmesi ----------
def test_triage_info_is_saved_with_appointment(client, patient, doctor, demo_doctor_id, day):
    r = book_with_complaint(client, patient, demo_doctor_id, day, "14:00",
                            "Göğsümde baskı hissi var", "Kardiyoloji")
    assert r.status_code == 201, r.text
    assert r.json()["complaint"] == "Göğsümde baskı hissi var"
    listed = client.get("/doctor/appointments", headers=doctor, params={"day": day}).json()
    mine = [a for a in listed["appointments"] if a["id"] == r.json()["id"]][0]
    assert mine["complaint"] == "Göğsümde baskı hissi var"
    assert mine["suggested_branch"] == "Kardiyoloji"
    cancel(client, patient, r.json()["id"])


def test_triage_info_rules(client, patient, patient2, doctor, demo_doctor_id, day):
    # Çok uzun şikâyet reddedilir
    assert book_with_complaint(client, patient, demo_doctor_id, day, "14:30",
                               "a" * 1001, "Kardiyoloji").status_code == 400
    # Uydurma klinik adı yok sayılır, şikâyet yine kaydedilir
    r = book_with_complaint(client, patient, demo_doctor_id, day, "14:30", "Çarpıntı", "Uydurma Klinik")
    assert r.status_code == 201 and r.json()["suggested_branch"] is None
    cancel(client, patient, r.json()["id"])
    # İptal edilen saat başka hastaya verilince eski şikâyet ona geçmez
    r2 = book(client, patient2, demo_doctor_id, day, "14:30")
    assert r2.status_code == 201 and r2.json()["complaint"] is None
    cancel(client, patient2, r2.json()["id"])


def book_with_complaint(client, headers, doctor_id, day, at, complaint, branch):
    return client.post("/appointments", headers=headers,
                       json={"doctor_id": doctor_id, "date": day, "time": at,
                             "complaint": complaint, "suggested_branch": branch})