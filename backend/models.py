from datetime import datetime
from sqlalchemy import (Column, Integer, String, Date, Time, DateTime,
                        ForeignKey, Text, UniqueConstraint)
from sqlalchemy.orm import relationship
from database import Base


# ---------- Konum: İl -> İlçe -> Hastane ----------
class City(Base):
    __tablename__ = "cities"
    id = Column(Integer, primary_key=True)
    plate_code = Column(String(2), unique=True, nullable=False)  # 01 = Adana
    name = Column(String(50), unique=True, nullable=False)

    districts = relationship("District", back_populates="city")


class District(Base):
    __tablename__ = "districts"
    id = Column(Integer, primary_key=True)
    name = Column(String(50), nullable=False)
    city_id = Column(Integer, ForeignKey("cities.id"), nullable=False, index=True)

    city = relationship("City", back_populates="districts")
    hospitals = relationship("Hospital", back_populates="district")

    __table_args__ = (UniqueConstraint("city_id", "name", name="uq_city_district"),)


class Hospital(Base):
    __tablename__ = "hospitals"
    id = Column(Integer, primary_key=True)
    name = Column(String(150), nullable=False)
    hospital_type = Column(String(50), nullable=False)  # Devlet / Şehir / Eğitim ve Araştırma
    district_id = Column(Integer, ForeignKey("districts.id"), nullable=False, index=True)

    district = relationship("District", back_populates="hospitals")
    doctors = relationship("Doctor", back_populates="hospital")


# ---------- Klinik (branş) ve doktor ----------
class Branch(Base):
    __tablename__ = "branches"
    id = Column(Integer, primary_key=True)
    name = Column(String(100), unique=True, nullable=False)

    doctors = relationship("Doctor", back_populates="branch")


class Doctor(Base):
    __tablename__ = "doctors"
    id = Column(Integer, primary_key=True)
    title = Column(String(20), nullable=False)          # Uzm. Dr., Op. Dr., Doç. Dr., Prof. Dr.
    full_name = Column(String(100), nullable=False)
    branch_id = Column(Integer, ForeignKey("branches.id"), nullable=False, index=True)
    hospital_id = Column(Integer, ForeignKey("hospitals.id"), nullable=False, index=True)

    branch = relationship("Branch", back_populates="doctors")
    hospital = relationship("Hospital", back_populates="doctors")
    working_hours = relationship("WorkingHour", back_populates="doctor")
    appointments = relationship("Appointment", back_populates="doctor")
    user = relationship("User", back_populates="doctor", uselist=False)
    leaves = relationship("DoctorLeave", back_populates="doctor")

    @property
    def display_name(self):
        return f"{self.title} {self.full_name}"
class DoctorLeave(Base):
    """Doktorun izinli olduğu gün. O gün hiç boş saat gösterilmez, randevu alınamaz."""
    __tablename__ = "doctor_leaves"
    id = Column(Integer, primary_key=True)
    doctor_id = Column(Integer, ForeignKey("doctors.id"), nullable=False, index=True)
    date = Column(Date, nullable=False)
    reason = Column(String(200))
    created_at = Column(DateTime, default=datetime.now)

    doctor = relationship("Doctor", back_populates="leaves")

    __table_args__ = (UniqueConstraint("doctor_id", "date", name="uq_doctor_leave_day"),)

class WorkingHour(Base):
    __tablename__ = "working_hours"
    id = Column(Integer, primary_key=True)
    doctor_id = Column(Integer, ForeignKey("doctors.id"), nullable=False, index=True)
    weekday = Column(Integer, nullable=False)      # 0=Pazartesi ... 6=Pazar
    start_time = Column(Time, nullable=False)
    end_time = Column(Time, nullable=False)

    doctor = relationship("Doctor", back_populates="working_hours")


# ---------- Hasta, randevu, muayene geçmişi ----------
class Patient(Base):
    """Hasta profili. Giriş bilgileri (e-posta, şifre) User tablosunda tutulur."""
    __tablename__ = "patients"
    id = Column(Integer, primary_key=True)
    full_name = Column(String(100), nullable=False)
    birth_date = Column(Date, nullable=True)   # profilde girilir; yaş buradan hesaplanır

    appointments = relationship("Appointment", back_populates="patient")
    records = relationship("MedicalRecord", back_populates="patient")
    user = relationship("User", back_populates="patient", uselist=False)


# ---------- Kullanıcı hesabı (giriş + rol) ----------
class User(Base):
    """Sisteme giriş yapan herkes: hasta, doktor veya admin.
    role = "patient" ise patient_id, role = "doctor" ise doctor_id dolu olur."""
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    email = Column(String(100), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)        # bcrypt
    role = Column(String(20), nullable=False)                  # patient / doctor / admin
    patient_id = Column(Integer, ForeignKey("patients.id"), unique=True)
    doctor_id = Column(Integer, ForeignKey("doctors.id"), unique=True)
    created_at = Column(DateTime, default=datetime.now)

    patient = relationship("Patient", back_populates="user")
    doctor = relationship("Doctor", back_populates="user")

    @property
    def full_name(self):
        if self.patient:
            return self.patient.full_name
        if self.doctor:
            return self.doctor.display_name
        return "Admin"


class Appointment(Base):
    __tablename__ = "appointments"
    id = Column(Integer, primary_key=True)
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False, index=True)
    doctor_id = Column(Integer, ForeignKey("doctors.id"), nullable=False, index=True)
    date = Column(Date, nullable=False)
    time = Column(Time, nullable=False)
    status = Column(String(20), default="active")   # active / cancelled / completed (muayene yapıldı)
    complaint = Column(String(1000), nullable=True)        # triyajda yazılan şikâyet (isteğe bağlı)
    suggested_branch = Column(String(100), nullable=True)  # triyajın önerdiği klinik
    created_at = Column(DateTime, default=datetime.now)

    patient = relationship("Patient", back_populates="appointments")
    doctor = relationship("Doctor", back_populates="appointments")
    record = relationship("MedicalRecord", back_populates="appointment", uselist=False)

    # ÇAKIŞMA ENGELİ: aynı doktor + aynı gün + aynı saat sadece 1 kez olabilir
    __table_args__ = (
        UniqueConstraint("doctor_id", "date", "time", name="uq_doctor_slot"),
    )


class MedicalRecord(Base):
    __tablename__ = "medical_records"
    id = Column(Integer, primary_key=True)
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False, index=True)
    doctor_id = Column(Integer, ForeignKey("doctors.id"), nullable=False)
    appointment_id = Column(Integer, ForeignKey("appointments.id"), unique=True)  # her randevuya en fazla 1 kayıt
    diagnosis = Column(String(255))
    notes = Column(Text)
    created_at = Column(DateTime, default=datetime.now)

    patient = relationship("Patient", back_populates="records")
    doctor = relationship("Doctor")
    appointment = relationship("Appointment", back_populates="record")