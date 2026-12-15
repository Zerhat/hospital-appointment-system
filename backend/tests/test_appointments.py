"""Randevu alma, çakışma kontrolü ve yetki testleri."""
from datetime import date, timedelta


def book(client, headers, doctor_id, day, time):
    return client.post("/appointments", headers=headers,
                       json={"doctor_id": doctor_id, "date": day, "time": time})


def test_booking_requires_login(client, demo_doctor_id, day):
    assert book(client, {}, demo_doctor_id, day, "09:00").status_code == 401


def test_only_patients_can_book(client, doctor, admin, demo_doctor_id, day):
    assert book(client, doctor, demo_doctor_id, day, "09:00").status_code == 403
    assert book(client, admin, demo_doctor_id, day, "09:00").status_code == 403


def test_conflict_and_ownership(client, patient, patient2, demo_doctor_id, day):
    r = book(client, patient, demo_doctor_id, day, "10:00")
    assert r.status_code == 201
    appointment_id = r.json()["id"]

    # Aynı dilim başka bir hastaya verilemez (çakışma)
    assert book(client, patient2, demo_doctor_id, day, "10:00").status_code == 409
    # Aynı klinikte ikinci aktif randevu alınamaz (MHRS kuralı)
    assert book(client, patient, demo_doctor_id, day, "11:00").status_code == 409

    # Her hasta yalnızca kendi randevularını görür
    mine = [a["id"] for a in client.get("/me/appointments", headers=patient).json()]
    theirs = [a["id"] for a in client.get("/me/appointments", headers=patient2).json()]
    assert appointment_id in mine and appointment_id not in theirs

    # Başka hasta iptal edemez, sahibi edebilir, iki kez iptal edilemez
    assert client.patch(f"/appointments/{appointment_id}/cancel", headers=patient2).status_code == 404
    assert client.patch(f"/appointments/{appointment_id}/cancel", headers=patient).status_code == 200
    assert client.patch(f"/appointments/{appointment_id}/cancel", headers=patient).status_code == 400

    # İptal edilen dilim başka hastaya verilebilir
    r = book(client, patient2, demo_doctor_id, day, "10:00")
    assert r.status_code == 201
    client.patch(f"/appointments/{r.json()['id']}/cancel", headers=patient2)


def test_patient_id_in_body_is_ignored(client, patient, patient2, demo_doctor_id, day):
    """Gövdeye başka bir hastanın numarası yazılsa bile randevu token sahibine açılır."""
    r = client.post("/appointments", headers=patient2,
                    json={"patient_id": 1, "doctor_id": demo_doctor_id, "date": day, "time": "14:00"})
    assert r.status_code == 201
    appointment_id = r.json()["id"]
    assert appointment_id in [a["id"] for a in client.get("/me/appointments", headers=patient2).json()]
    assert appointment_id not in [a["id"] for a in client.get("/me/appointments", headers=patient).json()]
    client.patch(f"/appointments/{appointment_id}/cancel", headers=patient2)


def test_invalid_times_are_rejected(client, patient, demo_doctor_id, day):
    yesterday = (date.today() - timedelta(days=1)).isoformat()
    too_far = (date.today() + timedelta(days=30)).isoformat()
    assert book(client, patient, demo_doctor_id, yesterday, "10:00").status_code == 400
    assert book(client, patient, demo_doctor_id, too_far, "10:00").status_code == 400
    assert book(client, patient, demo_doctor_id, day, "18:00").status_code == 400


def test_public_endpoints_still_open(client, demo_doctor_id, day):
    assert len(client.get("/cities").json()) == 81
    assert client.get(f"/doctors/{demo_doctor_id}/slots", params={"day": day}).status_code == 200
    r = client.post("/triage", json={"text": "Boğazım ağrıyor ve ateşim var", "lang": "tr"})
    assert r.status_code == 200 and r.json()["branch"].startswith("Kulak")
