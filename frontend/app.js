/* =========================================================
   HAS · Hospital Appointment System — Frontend
   Backend aynı sunucuda çalıştığı için istekler göreli adreslere gider.
   ========================================================= */

// =========================================================
// 1) ÇOK DİLLİ YAPI (TR / EN)
// =========================================================
const I18N = {
  tr: {
        // Hasta profil ekranı metinleri
    profileTitle: "Profilim",
    profileClose: "Kapat",
    profileFullName: "Ad Soyad",
    profileEmail: "E-posta",
    profileBirthDate: "Doğum Tarihi",
    profileAge: "Yaş",
    profileMemberSince: "Üyelik Tarihi",
    profileSave: "Bilgileri Kaydet",
    profileSummary: "Randevu Özeti",
    profileUpcoming: "Yaklaşan",
    profileCompleted: "Tamamlanan",
    profileCancelled: "İptal Edilen",
    profileMedicalHistory: "Muayene Geçmişim",
    profileNoBirth: "Doğum tarihi ekleyin",
    profileLoading: "Profil bilgileri yükleniyor...",
    profileSaved: "Profil bilgileriniz güncellendi.",
    profileInvalidName: "Ad soyad 1-100 karakter olmalıdır.",
        // İzin yönetimi metinleri
    doctorLeaves: "İzin Yönetimi",
    doctorLeavesSub: "İzin günlerinizi ekleyin ve düzenleyin.",
    doctorLeaveDate: "İzin Tarihi",
    doctorLeaveReason: "İzin Nedeni (İsteğe Bağlı)",
    doctorAddLeave: "İzin Ekle",
    doctorUpcomingLeaves: "Yaklaşan İzinler",
    doctorNoLeaves: "Planlanmış izin gününüz bulunmuyor.",
    doctorLeavesLoading: "İzinler yükleniyor...",
    doctorLeaveAdded: "İzin başarıyla eklendi.",
    doctorLeaveDeleted: "İzin başarıyla silindi.",
    doctorDeleteLeave: "Sil",
    doctorLeaveDateRequired: "Lütfen bir izin tarihi seçiniz.",
    doctorConfirmDeleteLeave: "Bu izin kaydını silmek istediğinizden emin misiniz?",
        // Hasta geçmişi ve muayene ekranı metinleri
    doctorSelectPatient: "Günlük randevular listesinden bir hasta seçiniz.",
    doctorViewHistory: "Hasta Geçmişi",
    doctorAddRecord: "Muayene Kaydı Ekle",
    doctorDiagnosis: "Tanı",
    doctorNotes: "Muayene Notları",
    doctorSaveRecord: "Kaydı Oluştur",
    doctorRecordSaved: "Muayene kaydı başarıyla oluşturuldu.",
    doctorNoRecords: "Henüz muayene kaydı bulunmuyor.",
    doctorHistoryLoading: "Hasta geçmişi yükleniyor...",
    doctorDiagnosisRequired: "Tanı alanı boş bırakılamaz.",
    doctorPreviousAppointments: "Bu doktorla olan randevular",
    doctorHoursInvalidTime: "Saatleri eksiksiz ve 30 dakikalık dilimlere uygun giriniz. Örneğin 09:00 veya 09:30.",
        // Çalışma saatleri ekranındaki metinler
    doctorHoursHint: "Haftalık çalışma saatlerinizi düzenleyin. Kaydederken haftanın tüm saatleri güncellenir.",
    doctorAddHour: "+ Saat Ekle",
    doctorSaveHours: "Değişiklikleri Kaydet",
    doctorDay: "Gün",
    doctorStartTime: "Başlangıç",
    doctorEndTime: "Bitiş",
    doctorRemoveHour: "Sil",
    doctorHoursSaved: "Çalışma saatleri kaydedildi.",
    doctorHoursLoading: "Çalışma saatleri yükleniyor...",
    doctorMonday: "Pazartesi",
    doctorTuesday: "Salı",
    doctorWednesday: "Çarşamba",
    doctorThursday: "Perşembe",
    doctorFriday: "Cuma",
    doctorSaturday: "Cumartesi",
    doctorSunday: "Pazar",
        // Doktor randevu ekranındaki metinler
    doctorDailyAppointments: "Günlük Randevular",
    doctorDate: "Randevu Tarihi",
    doctorShowAppointments: "Randevuları Göster",
    doctorNoAppointments: "Seçilen tarihte randevu bulunmuyor.",
    doctorOnLeave: "Bu tarihte izinlisiniz.",
    doctorLoadingAppointments: "Randevular yükleniyor...",
    doctorComplaint: "Hasta şikâyeti",
    doctorSuggestedBranch: "Önerilen klinik",
    doctorStatusActive: "Aktif",
    doctorStatusCancelled: "İptal Edildi",
    doctorStatusCompleted: "Tamamlandı",
        // Doktor panelindeki Türkçe metinler
    doctorPanel: "Doktor Paneli",
    doctorPanelSub: "Randevularınızı ve hasta bilgilerinizi yönetin.",
    doctorAppointments: "Randevularım",
    doctorAppointmentsSub: "Hastalarınızın randevularını görüntüleyin.",
    workingHours: "Çalışma Saatlerim",
    workingHoursSub: "Çalışma günlerinizi ve saatlerinizi düzenleyin.",
    patientHistory: "Hasta Geçmişi",
    patientHistorySub: "Hastalarınızın geçmiş muayenelerini inceleyin.",
    medicalRecords: "Muayene Kayıtları",
    medicalRecordsSub: "Hasta muayene kayıtlarını yönetin.",
    todayAppointments: "Bugünkü Randevular",
    doctorDataPending: "Randevu bağlantısı henüz tamamlanmadı.",
    pageTitle: "HAS · Hastane Randevu Sistemi",
    brandSub: "Hastane Randevu Sistemi",
    heroTitle: "Doğru hekime,<br>doğru zamanda ulaşın.",
    feat1: "81 il, 973 ilçe ve 1.000'den fazla hastane",
    feat2: "Çakışmasız randevu: her saat yalnızca bir hastaya",
    feat3: "Semptomlarınıza göre klinik öneren akıllı asistan",
    footNote: "CEN317 Engineering Design · Çukurova Üniversitesi",
    loginTitle: "Giriş Yap",
    loginSub: "Randevularınızı yönetmek için hesabınıza giriş yapın.",
    emailPh: "E-posta adresi",
    passwordPh: "Parola",
    showPassword: "Parolayı göster",
    loginBtn: "Giriş",
    or: "veya",
    registerLink: "Üye Ol",
    demoHint: "Deneme hesabı: <b>hasta@test.com</b> / <b>123456</b>",
    regTitle: "Üye Ol",
    regSub: "Birkaç bilgiyle hesabınızı oluşturun.",
    fullNamePh: "Ad Soyad",
    regPasswordPh: "Parola (en az 6 karakter)",
    regBtn: "Hesap Oluştur",
    haveAccount: "Zaten hesabım var, giriş yap",
    navHome: "Ana Sayfa",
    navBook: "Randevu Al",
    navMy: "Randevularım",
    logout: "Çıkış yap",
    welcome: "Hoş geldiniz",
    greeting: "Merhaba, {name}",
    whatToDo: "Ne yapmak istersiniz?",
    cardBookTitle: "Hastaneden Randevu Al",
    cardBookSub: "İl, ilçe, klinik ve hekim seçerek randevu alın",
    cardMySub: "Aktif ve geçmiş randevularınızı görüntüleyin",
    cardTriage: "Akıllı Ön Triyaj",
    soon: "Yakında",
    cardTriageSub: "Şikâyetinizi yazın, size uygun kliniği önerelim",
    upcomingTitle: "Yaklaşan Randevunuz",
    noUpcoming: "Yaklaşan randevunuz yok.",
    bookNow: "Hemen randevu alın →",
    step1: "Arama", step2: "Hekim", step3: "Gün ve Saat", step4: "Onay",
    searchTitle: "Randevu Arama",
    searchSub: "Yıldızlı alanlar zorunludur. Diğerlerinde \"Fark Etmez\" seçebilirsiniz.",
    cityLabel: "İl *", districtLabel: "İlçe", clinicLabel: "Klinik *",
    hospitalLabel: "Hastane", doctorLabel: "Hekim",
    selectCity: "İl seçiniz", any: "Fark Etmez", cityFirst: "Önce il seçiniz", selectClinic: "Klinik seçiniz",
    clear: "Temizle", search: "Randevu Ara",
    resultsTitle: "Uygun Hekimler",
    changeSearch: "← Aramayı Değiştir",
    resultInfo: "{where} · {branch} · {n} hekim (en erken randevuya göre sıralı)",
    noDoctors: "Bu kriterlere uygun hekim bulunamadı. Aramayı genişletmeyi deneyin.",
    earliest: "En yakın: {date}",
    noSlots14: "14 gün içinde boş yer yok",
    pick: "Randevu Seç",
    changeDoctor: "← Hekim Değiştir",
    pickDay: "Gün seçin",
    free: "{n} boş",
    noDays: "Bu hekimin önümüzdeki 14 gün içinde boş randevusu yok.",
    pickTime: "{date} · Saat seçin",
    morning: "Sabah", afternoon: "Öğleden Sonra",
    noSlotsDay: "Bu günde boş saat kalmadı.",
    confirmTitle: "Randevuyu onaylıyor musunuz?",
    confirmSub: "Lütfen bilgileri kontrol edin.",
    lDoctor: "Hekim", lClinic: "Klinik", lHospital: "Hastane", lLocation: "Konum", lDate: "Tarih", lTime: "Saat",
    back: "Vazgeç",
    confirmBtn: "Randevuyu Onayla",
    bookedTitle: "Randevunuz oluşturuldu",
    bookedSub: "{date}, saat <b>{time}</b><br>{doctor} · {hospital}",
    newAppt: "Yeni Randevu",
    tabActive: "Aktif", tabPast: "Geçmiş / İptal",
    statusCancelled: "İptal edildi", statusActive: "Aktif", statusPast: "Geçmiş",
    cancelBtn: "İptal Et",
    noActive: "Aktif randevunuz bulunmuyor.",
    noPast: "Geçmiş veya iptal edilmiş randevunuz yok.",
    cancelTitle: "Randevu iptal edilsin mi?",
    cancelYes: "İptal Et",
    cancelledToast: "Randevunuz iptal edildi",
    genericError: "İşlem başarısız oldu",
    staffSoon: "Doktor ve yönetici ekranları yakında eklenecek. Şimdilik yalnızca hasta hesaplarıyla giriş yapılabilir.",
    navTriage: "Ön Triyaj",
    aiTag: "Yapay Zekâ",
    triageSub: "Şikâyetinizi kendi cümlelerinizle yazın; size uygun polikliniği önerelim.",
    triagePh: "Örn: 3 gündür boğazım ağrıyor, yutkunurken zorlanıyorum ve hafif ateşim var.",
    examples: ["Boğazım ağrıyor ve ateşim var", "Dizimi burktum, şişti", "Kollarımda kaşıntılı kızarıklık var"],
    disclaimer: "Bu asistan teşhis koymaz ve ilaç önermez; yalnızca hangi kliniğe başvurabileceğinizi önerir. Acil durumlarda 112'yi arayın.",
    analyze: "Klinik Öner",
    analyzing: "Analiz ediliyor…",
    resultLabel: "Önerilen klinik",
    urgency_routine: "Normal randevu yeterli",
    urgency_urgent: "1-2 gün içinde muayene önerilir",
    emergencyTitle: "Acil durum olabilir",
    lUrgency: "Aciliyet",
    call112: "112'yi Ara",
    bookThis: "Bu klinikten randevu al",
    alsoConsider: "Diğer seçenekler:",
    source_llm: "Yapay zekâ ({provider}) tarafından önerildi",
    source_rules: "Kural tabanlı yedek mod ile önerildi",
    "source_safety-rules": "Güvenlik kuralı ile tespit edildi",
    hintBranch: "Önerilen klinik: <b>{branch}</b>. İl seçtiğinizde otomatik olarak seçilecek.",
    months: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
    days: ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"],
    daysShort: ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"],
  },
  en: {
        // Hasta profil ekranı İngilizce metinleri
    profileTitle: "My Profile",
    profileClose: "Close",
    profileFullName: "Full Name",
    profileEmail: "E-mail",
    profileBirthDate: "Date of Birth",
    profileAge: "Age",
    profileMemberSince: "Member Since",
    profileSave: "Save Information",
    profileSummary: "Appointment Summary",
    profileUpcoming: "Upcoming",
    profileCompleted: "Completed",
    profileCancelled: "Cancelled",
    profileMedicalHistory: "My Medical History",
    profileNoBirth: "Add your date of birth",
    profileLoading: "Loading profile information...",
    profileSaved: "Your profile has been updated.",
    profileInvalidName: "Full name must contain 1-100 characters.",
        // İzin yönetimi İngilizce metinleri
    doctorLeaves: "Leave Management",
    doctorLeavesSub: "Add and manage your leave days.",
    doctorLeaveDate: "Leave Date",
    doctorLeaveReason: "Leave Reason (Optional)",
    doctorAddLeave: "Add Leave",
    doctorUpcomingLeaves: "Upcoming Leave Days",
    doctorNoLeaves: "You have no scheduled leave days.",
    doctorLeavesLoading: "Loading leave days...",
    doctorLeaveAdded: "Leave added successfully.",
    doctorLeaveDeleted: "Leave deleted successfully.",
    doctorDeleteLeave: "Delete",
    doctorLeaveDateRequired: "Please select a leave date.",
    doctorConfirmDeleteLeave: "Are you sure you want to delete this leave?",
        // Hasta geçmişi ve muayene ekranı İngilizce metinleri
    doctorSelectPatient: "Select a patient from the daily appointments list.",
    doctorViewHistory: "Patient History",
    doctorAddRecord: "Add Medical Record",
    doctorDiagnosis: "Diagnosis",
    doctorNotes: "Medical Notes",
    doctorSaveRecord: "Create Record",
    doctorRecordSaved: "Medical record created successfully.",
    doctorNoRecords: "No medical records found.",
    doctorHistoryLoading: "Loading patient history...",
    doctorDiagnosisRequired: "Diagnosis cannot be empty.",
    doctorPreviousAppointments: "Appointments with this doctor",
    doctorHoursInvalidTime: "Please enter valid times in 30-minute intervals, such as 09:00 or 09:30.",
        // Çalışma saatleri İngilizce metinleri
    doctorHoursHint: "Manage your weekly working hours. Saving updates the entire weekly schedule.",
    doctorAddHour: "+ Add Hours",
    doctorSaveHours: "Save Changes",
    doctorDay: "Day",
    doctorStartTime: "Start",
    doctorEndTime: "End",
    doctorRemoveHour: "Remove",
    doctorHoursSaved: "Working hours saved successfully.",
    doctorHoursLoading: "Loading working hours...",
    doctorMonday: "Monday",
    doctorTuesday: "Tuesday",
    doctorWednesday: "Wednesday",
    doctorThursday: "Thursday",
    doctorFriday: "Friday",
    doctorSaturday: "Saturday",
    doctorSunday: "Sunday",
        // Doktor randevu ekranındaki İngilizce metinler
    doctorDailyAppointments: "Daily Appointments",
    doctorDate: "Appointment Date",
    doctorShowAppointments: "Show Appointments",
    doctorNoAppointments: "No appointments on the selected date.",
    doctorOnLeave: "You are on leave on this date.",
    doctorLoadingAppointments: "Loading appointments...",
    doctorComplaint: "Patient complaint",
    doctorSuggestedBranch: "Suggested clinic",
    doctorStatusActive: "Active",
    doctorStatusCancelled: "Cancelled",
    doctorStatusCompleted: "Completed",
        // Doktor panelindeki İngilizce metinler
    doctorPanel: "Doctor Panel",
    doctorPanelSub: "Manage your appointments and patient information.",
    doctorAppointments: "My Appointments",
    doctorAppointmentsSub: "View your patients' appointments.",
    workingHours: "Working Hours",
    workingHoursSub: "Manage your working days and hours.",
    patientHistory: "Patient History",
    patientHistorySub: "View previous patient examinations.",
    medicalRecords: "Medical Records",
    medicalRecordsSub: "Manage patient medical records.",
    todayAppointments: "Today's Appointments",
    doctorDataPending: "Appointment integration is not available yet.",
    pageTitle: "HAS · Hospital Appointment System",
    brandSub: "Hospital Appointment System",
    heroTitle: "The right doctor,<br>at the right time.",
    feat1: "81 provinces, 973 districts and 1,000+ hospitals",
    feat2: "Conflict-free booking: one patient per time slot",
    feat3: "Smart assistant that suggests a clinic from your symptoms",
    footNote: "CEN317 Engineering Design · Çukurova University",
    loginTitle: "Sign In",
    loginSub: "Sign in to manage your appointments.",
    emailPh: "E-mail address",
    passwordPh: "Password",
    showPassword: "Show password",
    loginBtn: "Sign In",
    or: "or",
    registerLink: "Sign Up",
    demoHint: "Demo account: <b>hasta@test.com</b> / <b>123456</b>",
    regTitle: "Create Account",
    regSub: "Create your account in a few steps.",
    fullNamePh: "Full name",
    regPasswordPh: "Password (min. 6 characters)",
    regBtn: "Create Account",
    haveAccount: "I already have an account, sign in",
    navHome: "Home",
    navBook: "Book Appointment",
    navMy: "My Appointments",
    logout: "Sign out",
    welcome: "Welcome",
    greeting: "Hello, {name}",
    whatToDo: "What would you like to do?",
    cardBookTitle: "Book a Hospital Appointment",
    cardBookSub: "Choose a province, district, clinic and doctor",
    cardMySub: "View your upcoming and past appointments",
    cardTriage: "Smart Pre-Triage",
    soon: "Coming soon",
    cardTriageSub: "Describe your complaint and we will suggest a clinic",
    upcomingTitle: "Your Next Appointment",
    noUpcoming: "You have no upcoming appointments.",
    bookNow: "Book one now →",
    step1: "Search", step2: "Doctor", step3: "Date & Time", step4: "Confirm",
    searchTitle: "Find an Appointment",
    searchSub: "Fields marked * are required. You can choose \"Any\" for the others.",
    cityLabel: "Province *", districtLabel: "District", clinicLabel: "Clinic *",
    hospitalLabel: "Hospital", doctorLabel: "Doctor",
    selectCity: "Select a province", any: "Any", cityFirst: "Select a province first", selectClinic: "Select a clinic",
    clear: "Clear", search: "Search",
    resultsTitle: "Available Doctors",
    changeSearch: "← Change Search",
    resultInfo: "{where} · {branch} · {n} doctors (sorted by earliest availability)",
    noDoctors: "No doctors match these criteria. Try broadening your search.",
    earliest: "Earliest: {date}",
    noSlots14: "No availability in 14 days",
    pick: "Select",
    changeDoctor: "← Change Doctor",
    pickDay: "Select a day",
    free: "{n} free",
    noDays: "This doctor has no availability in the next 14 days.",
    pickTime: "{date} · Select a time",
    morning: "Morning", afternoon: "Afternoon",
    noSlotsDay: "No free slots left on this day.",
    confirmTitle: "Confirm your appointment?",
    confirmSub: "Please review the details.",
    lDoctor: "Doctor", lClinic: "Clinic", lHospital: "Hospital", lLocation: "Location", lDate: "Date", lTime: "Time",
    back: "Go Back",
    confirmBtn: "Confirm Appointment",
    bookedTitle: "Your appointment is booked",
    bookedSub: "{date} at <b>{time}</b><br>{doctor} · {hospital}",
    newAppt: "New Appointment",
    tabActive: "Upcoming", tabPast: "Past / Cancelled",
    statusCancelled: "Cancelled", statusActive: "Upcoming", statusPast: "Past",
    cancelBtn: "Cancel",
    noActive: "You have no upcoming appointments.",
    noPast: "You have no past or cancelled appointments.",
    cancelTitle: "Cancel this appointment?",
    cancelYes: "Cancel Appointment",
    cancelledToast: "Your appointment has been cancelled",
    genericError: "Operation failed",
    staffSoon: "Doctor and admin screens are coming soon. For now, only patient accounts can sign in.",
    navTriage: "Pre-Triage",
    aiTag: "AI",
    triageSub: "Describe your complaint in your own words and we will suggest a suitable clinic.",
    triagePh: "e.g. My throat has been sore for 3 days, it hurts to swallow and I have a mild fever.",
    examples: ["I have a sore throat and fever", "I twisted my knee and it is swollen", "Itchy red rash on my arms"],
    disclaimer: "This assistant does not diagnose or recommend medication; it only suggests which clinic to visit. In an emergency, call 112.",
    analyze: "Suggest a Clinic",
    analyzing: "Analyzing…",
    resultLabel: "Suggested clinic",
    urgency_routine: "A regular appointment is fine",
    urgency_urgent: "See a doctor within 1-2 days",
    emergencyTitle: "This may be an emergency",
    lUrgency: "Urgency",
    call112: "Call 112",
    bookThis: "Book in this clinic",
    alsoConsider: "Also consider:",
    source_llm: "Suggested by AI ({provider})",
    source_rules: "Suggested by rule-based fallback",
    "source_safety-rules": "Detected by safety rules",
    hintBranch: "Suggested clinic: <b>{branch}</b>. It will be selected automatically when you choose a province.",
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    daysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  },
};

// Veritabanındaki Türkçe veriler için İngilizce karşılıklar
const BRANCH_EN = {
  "İç Hastalıkları (Dahiliye)": "Internal Medicine",
  "Çocuk Sağlığı ve Hastalıkları": "Pediatrics",
  "Kadın Hastalıkları ve Doğum": "Obstetrics and Gynecology",
  "Genel Cerrahi": "General Surgery",
  "Ortopedi ve Travmatoloji": "Orthopedics and Traumatology",
  "Kulak Burun Boğaz Hastalıkları": "Otorhinolaryngology (ENT)",
  "Göz Hastalıkları": "Ophthalmology",
  "Kardiyoloji": "Cardiology",
  "Nöroloji": "Neurology",
  "Dermatoloji (Cildiye)": "Dermatology",
  "Üroloji": "Urology",
  "Göğüs Hastalıkları": "Pulmonology",
  "Fiziksel Tıp ve Rehabilitasyon": "Physical Medicine and Rehabilitation",
  "Ruh Sağlığı ve Hastalıkları (Psikiyatri)": "Psychiatry",
  "Endokrinoloji ve Metabolizma Hastalıkları": "Endocrinology and Metabolism",
  "Gastroenteroloji": "Gastroenterology",
  "Beyin ve Sinir Cerrahisi": "Neurosurgery",
  "Enfeksiyon Hastalıkları": "Infectious Diseases",
  "Romatoloji": "Rheumatology",
  "Nefroloji": "Nephrology",
  "Kalp ve Damar Cerrahisi": "Cardiovascular Surgery",
};
const HOSPITAL_EN = [
  [" Eğitim ve Araştırma Hastanesi", " Training and Research Hospital"],
  [" Şehir Hastanesi", " City Hospital"],
  [" Devlet Hastanesi", " State Hospital"],
];
const TITLE_EN = [["Prof. Dr.", "Prof. Dr."], ["Doç. Dr.", "Assoc. Prof. Dr."], ["Op. Dr.", "Op. Dr."], ["Uzm. Dr.", "Spec. Dr."]];
// Backend hata mesajları (Türkçe gelir) -> İngilizce
const ERROR_EN = {
    "Ad soyad 1-100 karakter olmalıdır": "Full name must contain 1-100 characters",
  "Doğum tarihi gelecekte olamaz": "Date of birth cannot be in the future",
  "Geçerli bir doğum tarihi girin": "Please enter a valid date of birth",
    "Geçmiş bir tarihe izin eklenemez": "Leave cannot be added for a past date",
  "En fazla 1 yıl sonrasına izin eklenebilir": "Leave can be scheduled at most one year in advance",
  "Bu tarihte zaten izniniz var": "You already have leave on this date",
  "İzin kaydı bulunamadı": "Leave record not found",
    "Hasta bulunamadı": "Patient not found",
  "Randevu bulunamadı": "Appointment not found",
  "İptal edilmiş randevuya muayene kaydı eklenemez": "A medical record cannot be added to a cancelled appointment",
  "Bu randevu için muayene kaydı zaten var": "A medical record already exists for this appointment",
  "Muayene saati gelmeden kayıt eklenemez": "A medical record cannot be created before the appointment time",
  "Tanı alanı boş bırakılamaz": "Diagnosis cannot be empty",
  "Tanı en fazla 255, notlar en fazla 2000 karakter olabilir": "Diagnosis can contain at most 255 characters and notes at most 2000 characters",
  "E-posta veya şifre hatalı": "Incorrect e-mail or password",
  "Bu e-posta ile kayıtlı bir hesap zaten var": "An account with this e-mail already exists",
  "Bu saat dolu, lütfen başka bir saat seçin": "This time slot is already taken, please choose another one",
  "Bu saatte zaten başka bir randevunuz var": "You already have another appointment at this time",
  "Bu klinikte zaten aktif bir randevunuz var": "You already have an active appointment in this clinic",
  "Bu saat az önce başka bir hasta tarafından alındı": "This slot was just taken by another patient",
  "Geçmiş bir tarihe randevu alınamaz": "Appointments cannot be made for a past date",
  "Seçilen saat doktorun çalışma saatleri dışında": "The selected time is outside the doctor's working hours",
  "En fazla 14 gün sonrasına randevu alınabilir": "Appointments can be made at most 14 days in advance",
  "Lütfen şikâyetinizi biraz daha ayrıntılı yazın": "Please describe your complaint in a bit more detail",
  "Bu işlem için giriş yapmalısınız": "Please sign in to continue",
  "Oturumunuzun süresi doldu, lütfen tekrar giriş yapın": "Your session has expired, please sign in again",
  "Geçersiz oturum, lütfen tekrar giriş yapın": "Invalid session, please sign in again",
  "Bu işlem için yetkiniz yok": "You are not allowed to do this",
  "Şifre en az 6 karakter olmalıdır": "The password must be at least 6 characters",
  "Şifre en fazla 72 bayt olabilir": "The password is too long",
  "Ad soyad ve geçerli bir e-posta girin": "Enter your full name and a valid e-mail address",
  "Bu randevu zaten iptal edilmiş": "This appointment is already cancelled",
  "Doktor bu tarihte izinli": "The doctor is on leave on this date",
  "Muayenesi yapılmış randevu iptal edilemez": "A completed appointment cannot be cancelled",
  "Şikâyet metni en fazla 1000 karakter olabilir": "The complaint can be at most 1000 characters",
};

let lang = "en";
try { lang = localStorage.getItem("has_lang") || "en"; } catch (e) {}

function t(key, vars = {}) {
  let s = (I18N[lang] && I18N[lang][key]) ?? I18N.tr[key] ?? key;
  for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
  return s;
}
const trBranch = (name) => (lang === "en" ? BRANCH_EN[name] || name : name);
function trHospital(name) {
  if (lang !== "en") return name;
  for (const [tr, en] of HOSPITAL_EN) if (name.endsWith(tr)) return name.slice(0, -tr.length) + en;
  return name;
}
function trDoctor(name) {
  if (lang !== "en") return name;
  for (const [tr, en] of TITLE_EN) if (name.startsWith(tr)) return en + name.slice(tr.length);
  return name;
}
// Backend hata mesajlarını seçilen dile göre göster
function trError(msg) {
  if (lang !== "en") return msg;

  // Randevu sayısı ve tarihi içeren çakışma mesajı
  const conflict = msg.match(
    /^Yeni çalışma saatlerinin dışında kalan (\d+) aktif randevunuz var (.*)$/
  );

  if (conflict) {
    const details = conflict[2].replace(
      "Önce bu randevuları iptal edin.",
      "Please cancel these appointments first."
    );

    return `You have ${conflict[1]} active appointment(s) outside the new working hours ${details}`;
  }
  // İzin günü aktif randevu varsa uyarıyı çevir
  const leaveConflict = msg.match(
    /^Bu tarihte (\d+) aktif randevunuz var (.*)$/
  );

  if (leaveConflict) {
    const details = leaveConflict[2].replace(
      "Önce bu randevuları iptal edin.",
      "Please cancel these appointments first."
    );

    return `You have ${leaveConflict[1]} active appointment(s) on this date ${details}`;
  }
  return ERROR_EN[msg] || msg;
}
function applyStaticTexts() {
  document.documentElement.lang = lang;
  document.title = t("pageTitle");
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
    el.setAttribute("aria-label", t(el.dataset.i18nTitle));
  });
  document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
}

function setLanguage(newLang) {
  lang = newLang;
  try { localStorage.setItem("has_lang", lang); } catch (e) {}
  applyStaticTexts();
  if (patient) refreshDynamicTexts();
}
document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));

// =========================================================
// 2) İKONLAR (satır içi SVG)
// =========================================================
const ICONS = {
  logo: `<svg viewBox="0 0 48 48"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#12a58a"/><stop offset="1" stop-color="#1e88e5"/></linearGradient></defs>
          <rect x="2" y="6" width="40" height="38" rx="10" fill="url(#lg)"/>
          <rect x="11" y="2" width="4" height="9" rx="2" fill="#0d8a73"/><rect x="29" y="2" width="4" height="9" rx="2" fill="#166fc0"/>
          <path d="M22 17v16M14 25h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
          <circle cx="38" cy="38" r="9" fill="#fff"/><circle cx="38" cy="38" r="6.5" fill="none" stroke="#1e88e5" stroke-width="2"/>
          <path d="M38 34.5V38l2.5 1.5" stroke="#1e88e5" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>`,
  hospital: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14"/><path d="M2 21h20M12 8v6M9 11h6M10 21v-3h4v3"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,
  steth: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3v6a5 5 0 0 0 10 0V3"/><path d="M10 14v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="12" r="2"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg>`,
  sunset: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17 18a5 5 0 0 0-10 0M12 3v6M4.2 10.2l1.4 1.4M18.4 11.6l1.4-1.4M2 18h20M8 6l4-3 4 3"/></svg>`,
};

let iconUid = 0;
function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    if (el.querySelector("svg")) return;
    let svg = ICONS[el.dataset.icon] || "";
    // Her logo kendi renk geçişi kimliğini kullansın (gizli logolar diğerini bozmasın)
    if (svg.includes('id="lg"')) {
      const id = "lg" + ++iconUid;
      svg = svg.replace('id="lg"', `id="${id}"`).replace("url(#lg)", `url(#${id})`);
    }
    el.insertAdjacentHTML("afterbegin", svg);
  });
}

// =========================================================
// 3) YARDIMCILAR
// =========================================================
const $ = (id) => document.getElementById(id);

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function parseDate(iso) {                 // "2026-11-16" -> yerel Date
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function longDate(iso) {                  // TR: "16 Kasım 2026 Pazartesi"  EN: "Monday, 16 November 2026"
  const d = parseDate(iso);
  const day = t("days")[d.getDay()], month = t("months")[d.getMonth()];
  return lang === "en"
    ? `${day}, ${d.getDate()} ${month} ${d.getFullYear()}`
    : `${d.getDate()} ${month} ${d.getFullYear()} ${day}`;
}
function shortDate(iso) {                 // "16 Kasım" / "16 November"
  const d = parseDate(iso);
  return `${d.getDate()} ${t("months")[d.getMonth()]}`;
}
function initials(name) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toLocaleUpperCase("tr");
}

async function api(path, options = {}) {
  const headers = { "Content-Type": "application/json" };
  // Giriş yapılmışsa JWT token her isteğe eklenir; backend kullanıcıyı buradan tanır
  if (patient && patient.access_token) headers.Authorization = `Bearer ${patient.access_token}`;
  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && patient) {
    // Token süresi dolmuş ya da geçersiz: oturumu kapatıp giriş ekranına dön
    logout();
    toast(typeof data.detail === "string" ? trError(data.detail) : t("genericError"), "error");
  }
    // Hata mesajının orijinal halini de sakla
  if (!res.ok) {
    const detail = typeof data.detail === "string" ? data.detail : "";
    const error = new Error(detail ? trError(detail) : t("genericError"));
    error.serverDetail = detail;
    throw error;
  }
  return data;
}

let toastTimer;
function toast(text, type = "") {
  const el = $("toast");
  el.textContent = text;
  el.className = "toast " + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 3500);
}

function openModal(html, actions) {
  $("modalBody").innerHTML = html;
  $("modalActions").innerHTML = "";
  actions.forEach((a) => {
    const b = document.createElement("button");
    b.className = "btn " + a.cls;
    b.textContent = a.label;
    b.addEventListener("click", a.onClick);
    $("modalActions").appendChild(b);
  });
  hydrateIcons($("modal"));
  $("modal").classList.remove("hidden");
}
function closeModal() { $("modal").classList.add("hidden"); }
$("modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });

// ---------- Oturum ----------
// patient = /login veya /register cevabı: {access_token, role, full_name, patient_id, doctor_id}
let patient = null;
function saveSession(p) { patient = p; try { localStorage.setItem("has_session", JSON.stringify(p)); } catch (e) {} }
function loadSession() {
  try {
    localStorage.removeItem("has_patient");               // token'sız eski oturum biçimi
    const s = JSON.parse(localStorage.getItem("has_session"));
    return s && s.access_token ? s : null;
  } catch (e) { return null; }
}
function clearSession() { patient = null; try { localStorage.removeItem("has_session"); } catch (e) {} }

// =========================================================
// 4) GİRİŞ / KAYIT
// =========================================================
document.querySelectorAll("[data-switch]").forEach((b) => b.addEventListener("click", () => {
  const toLogin = b.dataset.switch === "login";
  $("loginForm").classList.toggle("hidden", !toLogin);
  $("registerForm").classList.toggle("hidden", toLogin);
  $("authMsg").textContent = "";
}));

document.querySelectorAll("[data-toggle]").forEach((b) => b.addEventListener("click", () => {
  const input = $(b.dataset.toggle);
  input.type = input.type === "password" ? "text" : "password";
}));

async function handleAuth(path, body) {
  try {
    const p = await api(path, { method: "POST", body: JSON.stringify(body) });
   // Hasta ve doktor hesaplarının giriş yapmasına izin ver
if (p.role !== "patient" && p.role !== "doctor") {
  $("authMsg").textContent = t("staffSoon");
  $("authMsg").className = "form-msg error";
  return;
}
    saveSession(p);
    enterApp();
  } catch (err) {
    $("authMsg").textContent = err.message;
    $("authMsg").className = "form-msg error";
  }
}

$("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  handleAuth("/login", { email: $("loginEmail").value.trim(), password: $("loginPassword").value });
});
$("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  handleAuth("/register", {
    full_name: $("regName").value.trim(), email: $("regEmail").value.trim(), password: $("regPassword").value,
  });
});

// Oturumu kapatıp giriş ekranına dön
function logout() {
  clearSession();
  resetDoctorVisit();
  resetDoctorLeaves();
  closePatientProfile();
  $("appView").classList.add("hidden");
  $("doctorView").classList.add("hidden");
  $("authView").classList.remove("hidden");
  $("authMsg").textContent = "";
  $("loginForm").reset();      // giriş kutularını temizle
  $("registerForm").reset();   // kayıt kutularını temizle
}
}

$("logoutBtn").addEventListener("click", logout);
$("doctorLogoutBtn").addEventListener("click", logout);

// Doktorun günlük randevularını getir
let doctorAppointmentRequest = 0;

async function loadDoctorAppointments(day = "") {
  if (!patient || patient.role !== "doctor") return;

  const session = patient;
  const request = ++doctorAppointmentRequest;
  const list = $("doctorAppointmentList");
  const msg = $("doctorAppointmentMsg");

  list.innerHTML = "";
  msg.textContent = t("doctorLoadingAppointments");

  try {
    const path = day
      ? "/doctor/appointments?day=" + encodeURIComponent(day)
      : "/doctor/appointments";

    const data = await api(path);

    // Eski isteklerin yeni ekrandaki verileri değiştirmesini önle
    if (patient !== session || request !== doctorAppointmentRequest) return;

    $("doctorDate").value = data.date;
    msg.textContent = "";

    // Doktor seçilen tarihte izinliyse bilgi göster
    if (data.on_leave) {
      msg.textContent = t("doctorOnLeave");
    }

    // Randevu yoksa bilgilendirme mesajı göster
    if (data.appointments.length === 0) {
      if (!data.on_leave) {
        msg.textContent = t("doctorNoAppointments");
      }
      return;
    }

    data.appointments.forEach((appointment) => {
      renderDoctorAppointment(appointment, list);
    });

  } catch (error) {
    if (patient === session && request === doctorAppointmentRequest) {
      msg.textContent = error.message;
    }
  }
}
// Gelen randevu bilgilerini ekranda göster
function renderDoctorAppointment(appointment, list) {
  const row = document.createElement("div");
  row.className = "doctor-appointment-row";

  const time = document.createElement("span");
  time.className = "doctor-appointment-time";
  time.textContent = appointment.time;

  const info = document.createElement("div");
  info.className = "doctor-appointment-info";

  const name = document.createElement("b");
  name.textContent = appointment.patient_name;
  info.appendChild(name);

  // Hastanın şikâyeti varsa göster
  if (appointment.complaint) {
    const complaint = document.createElement("p");
    complaint.className = "muted";
    complaint.textContent =
      t("doctorComplaint") + ": " + appointment.complaint;
    info.appendChild(complaint);
  }

  // Yapay zekânın önerdiği klinik
  if (appointment.suggested_branch) {
    const branch = document.createElement("p");
    branch.className = "muted";
    branch.textContent =
      t("doctorSuggestedBranch") + ": " + trBranch(appointment.suggested_branch);
    info.appendChild(branch);
  }

  // Randevunun durumunu belirle
  const status = document.createElement("span");
  status.className = "doctor-status " + appointment.status;

  if (appointment.status === "active") {
    status.textContent = t("doctorStatusActive");
  } else if (appointment.status === "cancelled") {
    status.textContent = t("doctorStatusCancelled");
  } else if (appointment.status === "completed") {
    status.textContent = t("doctorStatusCompleted");
  } else {
    status.textContent = appointment.status;
  }

  row.appendChild(time);
  row.appendChild(info);
  row.appendChild(status);
  // Randevu üzerinden hasta geçmişine ve muayene kaydına ulaş
  const actions = document.createElement("div");
  actions.className = "doctor-appointment-actions";

  if (appointment.status !== "cancelled") {
    const historyBtn = document.createElement("button");
    historyBtn.className = "btn btn-ghost";
    historyBtn.textContent = t("doctorViewHistory");

    historyBtn.addEventListener("click", () => {
      loadDoctorHistory(appointment);
    });

    actions.appendChild(historyBtn);
  }

  if (appointment.status === "active" && !appointment.has_record) {
    const recordBtn = document.createElement("button");
    recordBtn.className = "btn btn-green";
    recordBtn.textContent = t("doctorAddRecord");

    recordBtn.addEventListener("click", () => {
      openDoctorRecord(appointment);
    });

    actions.appendChild(recordBtn);
  }

  info.appendChild(actions);
  list.appendChild(row);
}
// Seçilen tarihin randevularını getir
// Tarih değiştiğinde eski hasta bilgilerini temizle
$("doctorDate").addEventListener("change", () => {
  if (doctorRecordBusy) return;

  resetDoctorVisit();
  loadDoctorAppointments($("doctorDate").value);
});

// Seçilen tarihin randevularını getir
$("doctorDateForm").addEventListener("submit", (e) => {
  e.preventDefault();

  if (doctorRecordBusy) return;

  resetDoctorVisit();
  loadDoctorAppointments($("doctorDate").value);
});

// Randevularım kartına basınca listeye git
$("doctorAppointmentsBtn").addEventListener("click", () => {
  $("doctorAppointmentsSection").scrollIntoView({
    behavior: "smooth"
  });
});
// Haftanın günleri
const doctorWeekDays = [
  "doctorMonday",
  "doctorTuesday",
  "doctorWednesday",
  "doctorThursday",
  "doctorFriday",
  "doctorSaturday",
  "doctorSunday"
];

let doctorHoursReady = false;
let doctorHoursBusy = false;

// Çalışma saatleri mesajını göster
function doctorHoursMessage(key, error = null) {
  const msg = $("doctorHoursMsg");

  delete msg.dataset.errorDetail;
  delete msg.dataset.i18n;

  if (error && error.serverDetail) {
    msg.dataset.errorDetail = error.serverDetail;
    msg.textContent = trError(error.serverDetail);
  } else {
    const messageKey = error ? "genericError" : key;
    msg.dataset.i18n = messageKey;
    msg.textContent = t(messageKey);
  }
}
// İşlem sırasında formun tekrar kullanılmasını engelle
function setDoctorHoursBusy(busy) {
  doctorHoursBusy = busy;

  $("doctorHoursForm")
    .querySelectorAll("button, input, select")
    .forEach((el) => {
      el.disabled = busy || !doctorHoursReady;
    });
}

// Yeni çalışma saati satırı oluştur
function addDoctorHourRow(hour = { weekday: 0, start: "09:00", end: "17:00" }) {
  const row = document.createElement("div");
  row.className = "doctor-hour-row";

  row.innerHTML = `
    <label class="select-field">
      <span data-i18n="doctorDay">${t("doctorDay")}</span>
      <select class="hour-day"></select>
    </label>

    <label class="select-field">
      <span data-i18n="doctorStartTime">${t("doctorStartTime")}</span>
      <input type="time" class="hour-start" step="1800" required>
    </label>

    <label class="select-field">
      <span data-i18n="doctorEndTime">${t("doctorEndTime")}</span>
      <input type="time" class="hour-end" step="1800" required>
    </label>

    <button type="button" class="btn btn-outline-red"
      data-i18n="doctorRemoveHour">${t("doctorRemoveHour")}</button>
  `;

  const select = row.querySelector(".hour-day");

  doctorWeekDays.forEach((day, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.dataset.i18n = day;
    option.textContent = t(day);
    select.appendChild(option);
  });

  select.value = hour.weekday;
  row.querySelector(".hour-start").value = hour.start;
  row.querySelector(".hour-end").value = hour.end;

  // Sil butonuna basınca satırı kaldır
  row.querySelector("button").addEventListener("click", () => {
    row.remove();
  });

  $("doctorHoursList").appendChild(row);
}
// Doktorun mevcut çalışma saatlerini getir
async function loadDoctorHours() {
  if (!patient || patient.role !== "doctor") return;

  const session = patient;

  doctorHoursReady = false;
  $("doctorHoursList").innerHTML = "";
  doctorHoursMessage("doctorHoursLoading");
  setDoctorHoursBusy(true);

  try {
    const hours = await api("/doctor/working-hours");

    if (patient !== session) return;

    hours.forEach((hour) => {
      addDoctorHourRow(hour);
    });

    doctorHoursReady = true;
    $("doctorHoursMsg").textContent = "";
    delete $("doctorHoursMsg").dataset.i18n;

  } catch (error) {
    if (patient === session) {
doctorHoursMessage("", error);    }
  } finally {
    if (patient === session) {
      setDoctorHoursBusy(false);
    }
  }
}
// Haftalık çalışma saatlerini kaydet
$("doctorHoursForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!patient || patient.role !== "doctor") return;
  if (!doctorHoursReady || doctorHoursBusy) return;
  // Girilen saatlerin geçerli olup olmadığını kontrol et
  const timeInputs = $("doctorHoursList").querySelectorAll('input[type="time"]');

  for (const input of timeInputs) {
    if (!input.validity.valid) {
      doctorHoursMessage("doctorHoursInvalidTime");
      return;
    }
  }
  const session = patient;
  const hours = [];

  // Ekrandaki tüm çalışma saatlerini al
  document.querySelectorAll(".doctor-hour-row").forEach((row) => {
    hours.push({
      weekday: Number(row.querySelector(".hour-day").value),
      start: row.querySelector(".hour-start").value,
      end: row.querySelector(".hour-end").value
    });
  });

  setDoctorHoursBusy(true);

  try {
    await api("/doctor/working-hours", {
      method: "PUT",
      body: JSON.stringify({ hours: hours })
    });

    if (patient === session) {
      doctorHoursMessage("doctorHoursSaved");
    }

  } catch (error) {
    if (patient === session) {
doctorHoursMessage("", error);    }
  } finally {
    if (patient === session) {
      setDoctorHoursBusy(false);
    }
  }
});

// Yeni çalışma saati ekle
$("addDoctorHour").addEventListener("click", () => {
  if (doctorHoursReady && !doctorHoursBusy) {
    addDoctorHourRow();
  }
});

// Çalışma saatleri kartına basınca ilgili bölüme git
$("doctorHoursBtn").addEventListener("click", () => {
  $("doctorHoursSection").scrollIntoView({
    behavior: "smooth"
  });

  if (!doctorHoursReady && !doctorHoursBusy) {
    loadDoctorHours();
  }
});
// Seçilen hastanın ve randevunun bilgileri
let doctorHistoryData = null;
let doctorHistoryPatient = null;
let doctorHistoryRequest = 0;
let doctorSelectedAppointment = null;
let doctorRecordBusy = false;

// Hasta geçmişi ve muayene ekranındaki mesajlar
function doctorVisitMessage(id, key = "", error = null) {
  const msg = $(id);

  delete msg.dataset.i18n;
  delete msg.dataset.errorDetail;

  if (error && error.serverDetail) {
    msg.dataset.errorDetail = error.serverDetail;
    msg.textContent = trError(error.serverDetail);
  } else {
    const messageKey = error ? "genericError" : key;

    if (messageKey) {
      msg.dataset.i18n = messageKey;
      msg.textContent = t(messageKey);
    } else {
      msg.textContent = "";
    }
  }
}

// Muayene kayıtlarını ekranda listele
function renderMedicalRecords(records, container) {
  if (!records.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = t("doctorNoRecords");
    container.appendChild(empty);
    return;
  }

  records.forEach((record) => {
    const card = document.createElement("div");
    card.className = "doctor-history-card";

    const title = document.createElement("b");
    title.textContent = longDate(record.date);

    const doctor = document.createElement("p");
    doctor.textContent = trDoctor(record.doctor);

    const clinic = document.createElement("p");
    clinic.className = "muted";
    clinic.textContent =
      trBranch(record.branch) + " - " + trHospital(record.hospital);

    const diagnosis = document.createElement("p");
    diagnosis.textContent =
      t("doctorDiagnosis") + ": " + record.diagnosis;

    const notes = document.createElement("p");
    notes.textContent =
      t("doctorNotes") + ": " + (record.notes || "-");

    card.append(title, doctor, clinic, diagnosis, notes);
    container.appendChild(card);
  });
}

// Seçilen hastanın geçmişini göster
function renderDoctorHistory() {
  const list = $("doctorHistoryList");
  list.innerHTML = "";

  if (!doctorHistoryData) return;

  $("doctorHistoryName").textContent =
    doctorHistoryData.patient.full_name;

  renderMedicalRecords(doctorHistoryData.records, list);

  const heading = document.createElement("h3");
  heading.textContent = t("doctorPreviousAppointments");
  heading.style.marginTop = "20px";
  list.appendChild(heading);

  const statusKeys = {
    active: "doctorStatusActive",
    cancelled: "doctorStatusCancelled",
    completed: "doctorStatusCompleted"
  };

  doctorHistoryData.appointments_with_me.forEach((appointment) => {
    const row = document.createElement("div");
    row.className = "doctor-appointment-row";

    row.textContent =
      longDate(appointment.date) + " - " +
      appointment.time + " - " +
      t(statusKeys[appointment.status] || appointment.status);

    list.appendChild(row);
  });
}

// Hastanın geçmişini backend'den getir
async function loadDoctorHistory(appointment, scroll = true) {
  if (!patient || patient.role !== "doctor") return;

  const session = patient;
  const request = ++doctorHistoryRequest;

  doctorHistoryPatient = appointment;
  doctorHistoryData = null;

  $("doctorHistoryName").textContent = appointment.patient_name;
  $("doctorHistoryList").innerHTML = "";

  doctorVisitMessage("doctorHistoryMsg", "doctorHistoryLoading");

  if (scroll) {
    $("doctorHistorySection").scrollIntoView({ behavior: "smooth" });
  }

  try {
    const data = await api(
      "/doctor/patients/" + appointment.patient_id + "/history"
    );

    if (patient !== session || request !== doctorHistoryRequest) return;

    doctorHistoryData = data;
    doctorVisitMessage("doctorHistoryMsg");
    renderDoctorHistory();
    renderDoctorLeaves();

  } catch (error) {
    if (patient === session && request === doctorHistoryRequest) {
      doctorVisitMessage("doctorHistoryMsg", "", error);
    }
  }
}
// Doktorun izin bilgileri
let doctorLeaves = [];
let doctorLeavesReady = false;
let doctorLeavesBusy = false;

// İzin ekleme butonunu işlem sırasında kapat
function setDoctorLeavesBusy(busy) {
  doctorLeavesBusy = busy;
  $("doctorAddLeave").disabled = busy || !doctorLeavesReady;

  $("doctorLeaveList").querySelectorAll("button").forEach((button) => {
    button.disabled = busy;
  });
}

// Doktorun izinlerini ekranda göster
function renderDoctorLeaves() {
  const list = $("doctorLeaveList");
  list.innerHTML = "";

  if (!doctorLeavesReady) return;

  if (doctorLeaves.length === 0) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = t("doctorNoLeaves");
    list.appendChild(empty);
    return;
  }

  doctorLeaves.forEach((leave) => {
    const row = document.createElement("div");
    row.className = "doctor-appointment-row";

    const info = document.createElement("div");

    const date = document.createElement("b");
    date.textContent = longDate(leave.date);

    const reason = document.createElement("p");
    reason.className = "muted";
    reason.textContent = leave.reason || "-";

    info.append(date, reason);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-outline-red";
    button.textContent = t("doctorDeleteLeave");
    button.disabled = doctorLeavesBusy;

    button.addEventListener("click", () => {
      deleteDoctorLeave(leave.id);
    });

    row.append(info, button);
    list.appendChild(row);
  });
}

// Backend'den izin listesini getir
async function loadDoctorLeaves() {
  if (!patient || patient.role !== "doctor") return;

  const session = patient;

  doctorLeavesReady = false;
  doctorLeaves = [];
  renderDoctorLeaves();

  doctorVisitMessage("doctorLeaveMsg", "doctorLeavesLoading");
  setDoctorLeavesBusy(true);

  try {
    const data = await api("/doctor/leaves");

    if (patient !== session) return;

    doctorLeaves = data;
    doctorLeavesReady = true;

    doctorVisitMessage("doctorLeaveMsg");
    renderDoctorLeaves();

  } catch (error) {
    if (patient === session) {
      doctorVisitMessage("doctorLeaveMsg", "", error);
    }
  } finally {
    if (patient === session) {
      setDoctorLeavesBusy(false);
    }
  }
}

// Yeni izin günü ekle
$("doctorLeaveForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!patient || patient.role !== "doctor") return;
  if (!doctorLeavesReady || doctorLeavesBusy) return;

  const session = patient;
  const date = $("doctorLeaveDate").value;
  const reason = $("doctorLeaveReason").value.trim();

  if (!date || !$("doctorLeaveDate").validity.valid) {
    doctorVisitMessage("doctorLeaveMsg", "doctorLeaveDateRequired");
    return;
  }

  setDoctorLeavesBusy(true);

  try {
    const leave = await api("/doctor/leaves", {
      method: "POST",
      body: JSON.stringify({ date: date, reason: reason })
    });

    if (patient !== session) return;

    doctorLeaves.push(leave);
    doctorLeaves.sort((a, b) => a.date.localeCompare(b.date));

    $("doctorLeaveForm").reset();

    doctorVisitMessage("doctorLeaveMsg", "doctorLeaveAdded");
    renderDoctorLeaves();

    loadDoctorAppointments($("doctorDate").value);

  } catch (error) {
    if (patient === session) {
      doctorVisitMessage("doctorLeaveMsg", "", error);
    }
  } finally {
    if (patient === session) {
      setDoctorLeavesBusy(false);
    }
  }
});

// Seçilen izin kaydını sil
async function deleteDoctorLeave(id) {
  if (!patient || patient.role !== "doctor") return;
  if (doctorLeavesBusy) return;

  if (!confirm(t("doctorConfirmDeleteLeave"))) return;

  const session = patient;

  setDoctorLeavesBusy(true);

  try {
    await api("/doctor/leaves/" + id, {
      method: "DELETE"
    });

    if (patient !== session) return;

    doctorLeaves = doctorLeaves.filter((leave) => leave.id !== id);

    doctorVisitMessage("doctorLeaveMsg", "doctorLeaveDeleted");
    renderDoctorLeaves();

    loadDoctorAppointments($("doctorDate").value);

  } catch (error) {
    if (patient === session) {
      doctorVisitMessage("doctorLeaveMsg", "", error);
    }
  } finally {
    if (patient === session) {
      setDoctorLeavesBusy(false);
    }
  }
}

// İzin kartına basınca ilgili bölüme git
$("doctorLeaveBtn").addEventListener("click", () => {
  $("doctorLeaveSection").scrollIntoView({
    behavior: "smooth"
  });

  if (!doctorLeavesReady && !doctorLeavesBusy) {
    loadDoctorLeaves();
  }
});

// Oturum kapatıldığında izin bilgilerini temizle
function resetDoctorLeaves() {
  doctorLeaves = [];
  doctorLeavesReady = false;
  doctorLeavesBusy = false;

  $("doctorLeaveForm").reset();
  $("doctorLeaveList").innerHTML = "";

  doctorVisitMessage("doctorLeaveMsg");
  setDoctorLeavesBusy(false);
}
// Hasta profiline ait bilgiler
let patientProfileData = null;
let patientProfileRecords = [];
let patientProfileRequest = 0;
let patientProfileBusy = false;

// Profil bilgilerini ekranda göster
function renderPatientProfile(fillForm = false) {
  if (!patientProfileData) return;

  const data = patientProfileData;

  if (fillForm) {
    $("profileNameInput").value = data.full_name;
    $("profileBirthInput").value = data.birth_date || "";
  }

  $("profileEmail").textContent = data.email;

  $("profileAge").textContent =
    data.age ?? t("profileNoBirth");

  $("profileMemberSince").textContent = data.member_since
    ? longDate(String(data.member_since).slice(0, 10))
    : "-";

  $("profileUpcoming").textContent = data.stats.upcoming;
  $("profileCompleted").textContent = data.stats.completed;
  $("profileCancelled").textContent = data.stats.cancelled;

  const records = $("profileRecordsList");
  records.innerHTML = "";

  // Doktor panelinde kullandığımız kayıt fonksiyonunu tekrar kullan
  renderMedicalRecords(patientProfileRecords, records);
}

// Profil formunu işlem sırasında kapat
function setPatientProfileBusy(busy) {
  patientProfileBusy = busy;

  $("patientProfileForm")
    .querySelectorAll("input, button")
    .forEach((el) => {
      el.disabled = busy || !patientProfileData;
    });
}

// Profil penceresini kapat ve bilgileri temizle
function closePatientProfile() {
  patientProfileRequest++;
  patientProfileData = null;
  patientProfileRecords = [];

  $("patientProfileForm").reset();
  $("profileRecordsList").innerHTML = "";

  ["profileEmail", "profileAge", "profileMemberSince",
   "profileUpcoming", "profileCompleted", "profileCancelled"]
    .forEach((id) => {
      $(id).textContent = "-";
    });

  doctorVisitMessage("patientProfileMsg");
  setPatientProfileBusy(false);

  if ($("patientProfileDialog").open) {
    $("patientProfileDialog").close();
  }
}

// Hasta profilini backend'den getir
async function openPatientProfile() {
  if (!patient || patient.role !== "patient") return;

  const session = patient;
  const request = ++patientProfileRequest;

  patientProfileData = null;
  patientProfileRecords = [];

  $("patientProfileDialog").showModal();

  doctorVisitMessage("patientProfileMsg", "profileLoading");
  setPatientProfileBusy(true);

  try {
    const [profile, records] = await Promise.all([
      api("/me/profile"),
      api("/me/records")
    ]);

    if (patient !== session || request !== patientProfileRequest) return;

    patientProfileData = profile;
    patientProfileRecords = records;

    renderPatientProfile(true);
    doctorVisitMessage("patientProfileMsg");

  } catch (error) {
    if (patient === session && request === patientProfileRequest) {
      doctorVisitMessage("patientProfileMsg", "", error);
    }
  } finally {
    if (patient === session && request === patientProfileRequest) {
      setPatientProfileBusy(false);
    }
  }
}

// Profil bilgilerini güncelle
$("patientProfileForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!patient || patient.role !== "patient") return;
  if (!patientProfileData || patientProfileBusy) return;

  const session = patient;
  const request = patientProfileRequest;

  const name = $("profileNameInput").value.trim();
  const birthDate = $("profileBirthInput").value;

  if (!name || name.length > 100) {
    doctorVisitMessage("patientProfileMsg", "profileInvalidName");
    return;
  }

  const body = { full_name: name };

  if (birthDate) {
    body.birth_date = birthDate;
  }

  setPatientProfileBusy(true);

  try {
    const data = await api("/me/profile", {
      method: "PATCH",
      body: JSON.stringify(body)
    });

    if (patient !== session) return;

    // Yeni adı mevcut oturuma kaydet
    patient.full_name = data.full_name;
    saveSession(patient);

    $("userName").textContent = patient.full_name;
    $("userAvatar").textContent = initials(patient.full_name);
    $("greeting").textContent = t("greeting", {
      name: patient.full_name.split(" ")[0]
    });

    if (request !== patientProfileRequest) return;

    patientProfileData = data;

    renderPatientProfile(true);
    doctorVisitMessage("patientProfileMsg", "profileSaved");

  } catch (error) {
    if (patient === session && request === patientProfileRequest) {
      doctorVisitMessage("patientProfileMsg", "", error);
    }
  } finally {
    if (patient === session && request === patientProfileRequest) {
      setPatientProfileBusy(false);
    }
  }
});

// Profil penceresinin butonları
$("patientProfileBtn").addEventListener("click", openPatientProfile);

$("closePatientProfile").addEventListener("click", closePatientProfile);

$("patientProfileDialog").addEventListener("cancel", (e) => {
  e.preventDefault();
  closePatientProfile();
});

// Hastayı randevularım sayfasına yönlendir
$("profileAppointmentsBtn").addEventListener("click", () => {
  closePatientProfile();
  showPage("myPage");
});
// Kullanıcının rolüne göre ilgili paneli aç
// Seçilen randevu için muayene formunu aç
function openDoctorRecord(appointment) {
  if (!patient || patient.role !== "doctor" || doctorRecordBusy) return;

  doctorSelectedAppointment = appointment;

  $("doctorRecordName").textContent =
    appointment.patient_name + " - " + appointment.time;

  $("doctorDiagnosisInput").value = "";
  $("doctorNotesInput").value = "";

  doctorVisitMessage("doctorRecordMsg");

  $("doctorRecordForm").classList.remove("hidden");

  $("doctorRecordSection").scrollIntoView({
    behavior: "smooth"
  });
}

// Muayene kaydını backend'e gönder
$("doctorRecordForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!patient || patient.role !== "doctor") return;
  if (!doctorSelectedAppointment || doctorRecordBusy) return;

  const session = patient;
  const appointment = doctorSelectedAppointment;

  const diagnosis = $("doctorDiagnosisInput").value.trim();
  const notes = $("doctorNotesInput").value.trim();

  if (!diagnosis) {
    doctorVisitMessage("doctorRecordMsg", "doctorDiagnosisRequired");
    return;
  }

  doctorRecordBusy = true;
  $("doctorSaveRecord").disabled = true;

  try {
    await api("/doctor/appointments/" + appointment.id + "/record", {
      method: "POST",
      body: JSON.stringify({
        diagnosis: diagnosis,
        notes: notes
      })
    });

    if (patient !== session) return;

    doctorVisitMessage("doctorRecordMsg", "doctorRecordSaved");

    $("doctorRecordForm").reset();
    $("doctorRecordForm").classList.add("hidden");

    doctorSelectedAppointment = null;

    // Randevunun tamamlandı durumunu ekranda göster
    loadDoctorAppointments($("doctorDate").value);

    // Aynı hastanın geçmişi açıksa yeni kaydı getir
    if (doctorHistoryPatient &&
        doctorHistoryPatient.patient_id === appointment.patient_id) {
      loadDoctorHistory(doctorHistoryPatient, false);
    }

  } catch (error) {
    if (patient === session) {
      doctorVisitMessage("doctorRecordMsg", "", error);
    }
  } finally {
    if (patient === session) {
      doctorRecordBusy = false;
      $("doctorSaveRecord").disabled = false;
    }
  }
});

// Doktor panelindeki kartları ilgili bölümlere bağla
$("doctorHistoryBtn").addEventListener("click", () => {
  $("doctorHistorySection").scrollIntoView({ behavior: "smooth" });
});

$("doctorRecordBtn").addEventListener("click", () => {
  $("doctorRecordSection").scrollIntoView({ behavior: "smooth" });
});

// Oturum değiştiğinde eski hasta bilgilerini temizle
function resetDoctorVisit() {
  doctorHistoryRequest++;
  doctorHistoryData = null;
  doctorHistoryPatient = null;
  doctorSelectedAppointment = null;
  doctorRecordBusy = false;

  $("doctorHistoryName").textContent = "";
  $("doctorHistoryList").innerHTML = "";
  $("doctorRecordName").textContent = "";

  $("doctorRecordForm").reset();
  $("doctorRecordForm").classList.add("hidden");
  $("doctorSaveRecord").disabled = false;

  doctorVisitMessage("doctorHistoryMsg", "doctorSelectPatient");
  doctorVisitMessage("doctorRecordMsg", "doctorSelectPatient");
}
function enterApp() {
  if (!patient) return;

  $("authView").classList.add("hidden");
  $("authMsg").textContent = "";

  if (patient.role === "doctor") {
    $("appView").classList.add("hidden");
    $("doctorView").classList.remove("hidden");

    $("doctorName").textContent = trDoctor(patient.full_name);
    $("doctorAvatar").textContent = initials(patient.full_name);
    $("doctorGreeting").textContent = t("greeting", {
      name: trDoctor(patient.full_name)
    });

  // Doktor giriş yaptığında bugünkü randevuları getir
  loadDoctorAppointments();
// Doktorun haftalık çalışma saatlerini getir
loadDoctorHours();
loadDoctorLeaves();
// Önceki hastaya ait bilgileri temizle
resetDoctorVisit();

  } else if (patient.role === "patient") {
    $("doctorView").classList.add("hidden");
    $("appView").classList.remove("hidden");

    $("userName").textContent = patient.full_name;
    $("userAvatar").textContent = initials(patient.full_name);
    $("greeting").textContent = t("greeting", {
      name: patient.full_name.split(" ")[0]
    });

    resetSearchForm();
    loadCities();
    showPage("homePage");

  } else {
    logout();
  }
}

// =========================================================
// 5) SAYFA GEÇİŞLERİ
// =========================================================
let currentPage = "homePage";
function showPage(id) {
  currentPage = id;
  ["homePage", "bookPage", "myPage", "triagePage"].forEach((p) => $(p).classList.toggle("hidden", p !== id));
  document.querySelectorAll(".nav-link").forEach((n) => n.classList.toggle("active", n.dataset.page === id));
  window.scrollTo({ top: 0 });
  if (id === "homePage") loadNextAppointment();
  if (id === "myPage") loadMyAppointments();
  if (id === "triagePage") renderExamples();
}
document.querySelectorAll("[data-page]").forEach((b) => b.addEventListener("click", () => showPage(b.dataset.page)));

// Dil değişince ekrandaki dinamik içerikleri yeniden çiz
function refreshDynamicTexts() {
  // Doktor panelindeki dinamik metinleri güncelle
  if (patient.role === "doctor") {
        // Dil değiştiğinde doktorun unvanını güncelle
    $("doctorName").textContent = trDoctor(patient.full_name);
    $("doctorGreeting").textContent = t("greeting", {
      name: trDoctor(patient.full_name)
    });

    loadDoctorAppointments($("doctorDate").value);
        // Dil değiştiğinde mevcut hata mesajını yeniden çevir
    const hoursMsg = $("doctorHoursMsg");

    if (hoursMsg.dataset.errorDetail) {
      hoursMsg.textContent = trError(hoursMsg.dataset.errorDetail);
    }
        // Dil değiştiğinde hasta geçmişini ve hata mesajlarını güncelle
    renderDoctorHistory();

    ["doctorHistoryMsg", "doctorRecordMsg", "doctorLeaveMsg"].forEach((id) => {
      const msg = $(id);

      if (msg.dataset.errorDetail) {
        msg.textContent = trError(msg.dataset.errorDetail);
      }
    });
    return;
  }
  $("greeting").textContent = t("greeting", { name: patient.full_name.split(" ")[0] });
  relabelSelects();
  renderBranchHint();
  if (currentPage === "triagePage") { renderExamples(); if (lastTriage) renderTriageResult(lastTriage); }
  if (currentPage === "homePage") loadNextAppointment();
  if (currentPage === "myPage") loadMyAppointments();
  if (currentPage === "bookPage") {
    if (!$("step2").classList.contains("hidden")) renderDoctorList();
    if (!$("step3").classList.contains("hidden")) { renderSelectedDoctor(); loadDays(); }
  }
}

// =========================================================
// 6) ANA SAYFA: yaklaşan randevu
// =========================================================
function isUpcoming(a) {
  const [h, m] = a.time.split(":").map(Number);
  const d = parseDate(a.date);
  d.setHours(h, m);
  return a.status === "active" && d > new Date();
}

async function loadNextAppointment() {
  const rows = await api("/me/appointments");
  const upcoming = rows.filter(isUpcoming).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  $("nextAppointment").innerHTML = upcoming.length
    ? appointmentCard(upcoming[0], false)
    : `<p class="empty">${t("noUpcoming")} <button class="btn btn-link" data-page-go="bookPage">${t("bookNow")}</button></p>`;
  $("nextAppointment").querySelectorAll("[data-page-go]").forEach((b) =>
    b.addEventListener("click", () => showPage(b.dataset.pageGo)));
  hydrateIcons($("nextAppointment"));
}

// =========================================================
// 7) RANDEVU AL
// =========================================================
const state = { doctors: [], doctor: null, day: null };

function setStep(n) {
  ["step1", "step2", "step3"].forEach((s, i) => $(s).classList.toggle("hidden", i + 1 !== n));
  stepperOnly(n);
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function stepperOnly(n) {
  document.querySelectorAll("#stepper li").forEach((li) => {
    const s = Number(li.dataset.step);
    li.classList.toggle("active", s === n);
    li.classList.toggle("done", s < n);
  });
}
document.querySelectorAll("[data-back]").forEach((b) => b.addEventListener("click", () => setStep(Number(b.dataset.back))));

// --- Açılır listeler ---
// Her seçeneğin orijinal (Türkçe) adı data-name'de tutulur; dil değişince etiket yeniden çevrilir
const LABELERS = {
  citySelect: (n) => n,
  districtSelect: (n) => n,
  branchSelect: trBranch,
  hospitalSelect: trHospital,
  doctorSelect: trDoctor,
};

function fillSelect(select, items, placeholderKey, nameFn = (x) => x.name, sort = false) {
  const label = LABELERS[select.id];
  let rows = items.map((x) => ({ id: x.id, name: nameFn(x) }));
  if (sort) rows.sort((a, b) => label(a.name).localeCompare(label(b.name), lang));
  select.innerHTML = `<option value="" data-ph="${placeholderKey}">${t(placeholderKey)}</option>` +
    rows.map((r) => `<option value="${r.id}" data-name="${esc(r.name)}">${esc(label(r.name))}</option>`).join("");
}
function resetSelect(select, placeholderKey, disabled = true) {
  select.innerHTML = `<option value="" data-ph="${placeholderKey}">${t(placeholderKey)}</option>`;
  select.disabled = disabled;
}
function relabelSelects() {
  Object.entries(LABELERS).forEach(([id, label]) => {
    $(id).querySelectorAll("option").forEach((o) => {
      o.textContent = o.dataset.ph ? t(o.dataset.ph) : label(o.dataset.name);
    });
  });
}
const selectedName = (select) => select.selectedOptions[0]?.dataset.name || "";

function resetSearchForm() {
  if ($("citySelect").options.length <= 1) resetSelect($("citySelect"), "selectCity", false);
  else $("citySelect").value = "";
  resetSelect($("districtSelect"), "any");
  resetSelect($("branchSelect"), "cityFirst");
  resetSelect($("hospitalSelect"), "any");
  resetSelect($("doctorSelect"), "any");
  updateSearchButton();
  setStep(1);
}

function filterParams() {
  const p = new URLSearchParams();
  if ($("citySelect").value) p.set("city_id", $("citySelect").value);
  if ($("districtSelect").value) p.set("district_id", $("districtSelect").value);
  if ($("branchSelect").value) p.set("branch_id", $("branchSelect").value);
  if ($("hospitalSelect").value) p.set("hospital_id", $("hospitalSelect").value);
  return p;
}

async function loadCities() {
  if ($("citySelect").options.length > 1) return;
  const cities = await api("/cities");
  fillSelect($("citySelect"), cities, "selectCity");
}

async function loadBranches() {
  const keep = $("branchSelect").value;
  const p = new URLSearchParams();
  p.set("city_id", $("citySelect").value);
  if ($("districtSelect").value) p.set("district_id", $("districtSelect").value);
  const branches = await api(`/branches?${p}`);
  fillSelect($("branchSelect"), branches, "selectClinic", (x) => x.name, true);
  $("branchSelect").disabled = false;
  if (branches.some((b) => String(b.id) === keep)) $("branchSelect").value = keep;
  // Ön triyajdan gelen klinik önerisi varsa otomatik seç
  if (pendingBranch && branches.some((b) => b.id === pendingBranch.id)) {
    $("branchSelect").value = String(pendingBranch.id);
    pendingBranch = null;
    renderBranchHint();
    await loadHospitals();
  }
}

async function loadHospitals() {
  resetSelect($("doctorSelect"), "any");
  if (!$("branchSelect").value) return resetSelect($("hospitalSelect"), "any");
  const p = filterParams();
  p.delete("hospital_id");
  const hospitals = await api(`/hospitals?${p}`);
  fillSelect($("hospitalSelect"), hospitals, "any");
  $("hospitalSelect").disabled = false;
}

function updateSearchButton() {
  $("searchBtn").disabled = !($("citySelect").value && $("branchSelect").value);
}

$("citySelect").addEventListener("change", async () => {
  resetSelect($("districtSelect"), "any");
  resetSelect($("branchSelect"), "cityFirst");
  resetSelect($("hospitalSelect"), "any");
  resetSelect($("doctorSelect"), "any");
  updateSearchButton();
  const cityId = $("citySelect").value;
  if (!cityId) return;
  const districts = await api(`/cities/${cityId}/districts`);
  fillSelect($("districtSelect"), districts, "any");
  $("districtSelect").disabled = false;
  await loadBranches();
  updateSearchButton();
});

$("districtSelect").addEventListener("change", async () => {
  await loadBranches();
  await loadHospitals();
  updateSearchButton();
});

$("branchSelect").addEventListener("change", async () => {
  await loadHospitals();
  updateSearchButton();
});

$("hospitalSelect").addEventListener("change", async () => {
  if (!$("hospitalSelect").value) return resetSelect($("doctorSelect"), "any");
  const doctors = await api(`/doctors?${filterParams()}`);
  fillSelect($("doctorSelect"), doctors, "any", (d) => d.display_name);
  $("doctorSelect").disabled = false;
});

$("clearBtn").addEventListener("click", () => { pendingBranch = null; renderBranchHint(); resetSearchForm(); });

$("searchBtn").addEventListener("click", async () => {
  $("searchBtn").disabled = true;
  try {
    let doctors = await api(`/doctors?${filterParams()}`);
    const chosen = $("doctorSelect").value;
    if (chosen) doctors = doctors.filter((d) => String(d.id) === chosen);
    state.doctors = doctors;
    if (chosen && doctors.length) return selectDoctor(doctors[0]);   // hekim seçildiyse direkt takvime
    renderDoctorList();
    setStep(2);
  } catch (err) {
    toast(err.message, "error");
  } finally {
    updateSearchButton();
  }
});

// --- Hekim listesi ---
function doctorInfoHtml(d) {
  return `
    <div class="doc-avatar">${esc(initials(d.full_name))}</div>
    <div>
      <div class="doc-name">${esc(trDoctor(d.display_name))}</div>
      <div class="doc-meta">
        <span data-icon="steth">${esc(trBranch(d.branch))}</span>
        <span data-icon="hospital">${esc(trHospital(d.hospital))}</span>
        <span data-icon="pin">${esc(d.district)} / ${esc(d.city)}</span>
      </div>
    </div>`;
}

function renderDoctorList() {
  const city = selectedName($("citySelect"));
  const district = selectedName($("districtSelect"));
  $("resultInfo").textContent = t("resultInfo", {
    where: district ? `${district}, ${city}` : city,
    branch: trBranch(selectedName($("branchSelect"))),
    n: state.doctors.length,
  });

  if (!state.doctors.length) {
    $("doctorList").innerHTML = `<p class="empty">${t("noDoctors")}</p>`;
    return;
  }
  $("doctorList").innerHTML = state.doctors.map((d, i) => `
    <div class="doctor-card">
      ${doctorInfoHtml(d)}
      <div class="doc-side">
        ${d.next_available
          ? `<span class="badge green" data-icon="calendar">${esc(t("earliest", { date: shortDate(d.next_available) }))}</span>`
          : `<span class="badge gray">${t("noSlots14")}</span>`}
        <button class="btn btn-green" data-pick="${i}" ${d.next_available ? "" : "disabled"}>${t("pick")}</button>
      </div>
    </div>`).join("");
  hydrateIcons($("doctorList"));
  $("doctorList").querySelectorAll("[data-pick]").forEach((b) =>
    b.addEventListener("click", () => selectDoctor(state.doctors[Number(b.dataset.pick)])));
}

// --- Gün ve saat ---
function renderSelectedDoctor() {
  $("selectedDoctorCard").innerHTML = `<div class="selected-doc">${doctorInfoHtml(state.doctor)}</div>`;
  hydrateIcons($("selectedDoctorCard"));
}

async function selectDoctor(doctor) {
  state.doctor = doctor;
  state.day = null;
  renderSelectedDoctor();
  setStep(3);
  await loadDays();
}

async function loadDays() {
  const days = await api(`/doctors/${state.doctor.id}/days`);
  $("dayStrip").innerHTML = days.map((d) => {
    const date = parseDate(d.date);
    return `
      <button class="day-card" data-day="${d.date}" ${d.free_count ? "" : "disabled"}>
        <small>${t("daysShort")[date.getDay()]}</small>
        <b>${date.getDate()}</b>
        <small>${t("months")[date.getMonth()].slice(0, 3)}</small>
        <span class="count">${d.free_count ? t("free", { n: d.free_count }) : "—"}</span>
      </button>`;
  }).join("");
  $("dayStrip").querySelectorAll(".day-card").forEach((b) => b.addEventListener("click", () => selectDay(b.dataset.day)));

  const keep = state.day && days.find((d) => d.date === state.day && d.free_count);
  const first = keep || days.find((d) => d.free_count);
  if (first) selectDay(first.date);
  else $("slotArea").innerHTML = `<p class="empty">${t("noDays")}</p>`;
}

async function selectDay(day) {
  state.day = day;
  $("dayStrip").querySelectorAll(".day-card").forEach((b) => b.classList.toggle("selected", b.dataset.day === day));
  const data = await api(`/doctors/${state.doctor.id}/slots?day=${day}`);
  const morning = data.free_slots.filter((x) => x < "12:00");
  const afternoon = data.free_slots.filter((x) => x >= "12:00");
  const group = (title, icon, slots) => slots.length ? `
    <div class="slot-group">
      <h4><span data-icon="${icon}"></span>${title}</h4>
      <div class="slots">${slots.map((x) => `<button class="slot" data-time="${x}">${x}</button>`).join("")}</div>
    </div>` : "";
  $("slotArea").innerHTML = `<h3 class="section-title">${esc(t("pickTime", { date: longDate(day) }))}</h3>` +
    (data.free_slots.length
      ? group(t("morning"), "sun", morning) + group(t("afternoon"), "sunset", afternoon)
      : `<p class="empty">${t("noSlotsDay")}</p>`);
  hydrateIcons($("slotArea"));
  $("slotArea").querySelectorAll(".slot").forEach((b) => b.addEventListener("click", () => confirmBooking(b.dataset.time)));
}

// --- Onay ---
function confirmBooking(time) {
  const d = state.doctor;
  stepperOnly(4);
  openModal(`
    <div class="modal-icon green" data-icon="calendar"></div>
    <h3>${t("confirmTitle")}</h3>
    <p class="muted">${t("confirmSub")}</p>
    <ul class="summary">
      <li><span>${t("lDoctor")}</span><b>${esc(trDoctor(d.display_name))}</b></li>
      <li><span>${t("lClinic")}</span><b>${esc(trBranch(d.branch))}</b></li>
      <li><span>${t("lHospital")}</span><b>${esc(trHospital(d.hospital))}</b></li>
      <li><span>${t("lLocation")}</span><b>${esc(d.district)} / ${esc(d.city)}</b></li>
      <li><span>${t("lDate")}</span><b>${esc(longDate(state.day))}</b></li>
      <li><span>${t("lTime")}</span><b>${esc(time)}</b></li>
    </ul>`,
  [
    { label: t("back"), cls: "btn-ghost", onClick: () => { closeModal(); stepperOnly(3); } },
    { label: t("confirmBtn"), cls: "btn-green", onClick: () => book(time) },
  ]);
}

async function book(time) {
  try {
    const body = { doctor_id: state.doctor.id, date: state.day, time };
    // Hasta triyajdan geldiyse ve aynı klinikte randevu alıyorsa şikâyeti de gönder
    if (triageNote && Number($("branchSelect").value) === triageNote.branchId) {
      body.complaint = triageNote.complaint;
      body.suggested_branch = triageNote.suggested_branch;
    }
    const a = await api("/appointments", { method: "POST", body: JSON.stringify(body) });
    openModal(`
      <div class="modal-icon green" data-icon="check"></div>
      <h3>${t("bookedTitle")}</h3>
      <p class="muted">${t("bookedSub", {
        date: esc(longDate(a.date)), time: esc(a.time),
        doctor: esc(trDoctor(a.doctor)), hospital: esc(trHospital(a.hospital)),
      })}</p>`,
    [
      { label: t("newAppt"), cls: "btn-ghost", onClick: () => { closeModal(); setStep(1); } },
      { label: t("navMy"), cls: "btn-green", onClick: () => { closeModal(); setStep(1); showPage("myPage"); } },
    ]);
  } catch (err) {
    // Çakışma (409) vb. hatalar kullanıcıya gösterilir, takvim yenilenir
    closeModal();
    stepperOnly(3);
    toast(err.message, "error");
    loadDays();
  }
}

// =========================================================
// 7b) ÖN TRİYAJ (LLM)
// =========================================================
let pendingBranch = null;   // {id, name}: triyajdan randevu sayfasına taşınan klinik
let triageNote = null;      // triyajdan gelinirse randevuyla birlikte gönderilecek şikâyet
let lastTriage = null;

function renderBranchHint() {
  const el = $("branchHint");
  if (!pendingBranch) return el.classList.add("hidden");
  el.innerHTML = `<span data-icon="spark"></span><span>${t("hintBranch", { branch: esc(trBranch(pendingBranch.name)) })}</span>
                  <button type="button" aria-label="close">×</button>`;
  el.classList.remove("hidden");
  hydrateIcons(el);
  el.querySelector("button").addEventListener("click", () => { pendingBranch = null; renderBranchHint(); });
}

function renderExamples() {
  $("triageExamples").innerHTML = t("examples")
    .map((x) => `<button type="button" class="chip">${esc(x)}</button>`).join("");
  $("triageExamples").querySelectorAll(".chip").forEach((c) => c.addEventListener("click", () => {
    $("triageText").value = c.textContent;
    $("charCount").textContent = `${c.textContent.length} / 1000`;
  }));
}

$("triageText").addEventListener("input", () => {
  $("charCount").textContent = `${$("triageText").value.length} / 1000`;
});

$("triageBtn").addEventListener("click", async () => {
  const text = $("triageText").value.trim();
  const btn = $("triageBtn");
  btn.disabled = true;
  btn.querySelector("svg").outerHTML = `<span class="spinner"></span>`;
  $("triageBtnText").textContent = t("analyzing");
  try {
    lastTriage = await api("/triage", { method: "POST", body: JSON.stringify({ text, lang }) });
    renderTriageResult(lastTriage);
  } catch (err) {
    toast(err.message, "error");
  } finally {
    btn.disabled = false;
    const sp = btn.querySelector(".spinner");
    if (sp) sp.outerHTML = ICONS.spark;
    $("triageBtnText").textContent = t("analyze");
  }
});

function goBookWithBranch(id, name) {
  pendingBranch = { id, name };
  triageNote = { branchId: id, complaint: $("triageText").value.trim(),
  suggested_branch: lastTriage && lastTriage.branch };
  renderBranchHint();
  setStep(1);
  showPage("bookPage");
  if ($("citySelect").value) loadBranches().then(updateSearchButton);
}

function renderTriageResult(r) {
  const box = $("triageResult");
  const source = `<span class="source-tag">${t("source_" + r.source, { provider: r.provider || "LLM" })}</span>`;
  if (r.urgency === "emergency") {
    box.innerHTML = `
      <div class="result-card emergency">
        <div class="result-top">
          <div class="result-icon red" data-icon="alert"></div>
          <div><div class="result-label">${t("lUrgency")}</div><div class="result-branch">${t("emergencyTitle")}</div></div>
        </div>
        <p class="result-reason">${esc(r.reason)}</p>
        <div class="result-actions">
          <a class="call-112" href="tel:112">📞 ${t("call112")}</a>
          ${source}
        </div>
      </div>`;
  } else {
    const urgencyBadge = r.urgency === "urgent"
      ? `<span class="badge amber">${t("urgency_urgent")}</span>`
      : `<span class="badge green">${t("urgency_routine")}</span>`;
    const alts = r.alternatives.length ? `
      <div class="alt-row"><span class="muted">${t("alsoConsider")}</span>
        ${r.alternatives.map((a) => `<button class="chip" data-alt="${a.id}" data-name="${esc(a.name)}">${esc(trBranch(a.name))}</button>`).join("")}
      </div>` : "";
    box.innerHTML = `
      <div class="result-card">
        <div class="result-top">
          <div class="result-icon purple" data-icon="steth"></div>
          <div><div class="result-label">${t("resultLabel")}</div><div class="result-branch">${esc(trBranch(r.branch))}</div></div>
        </div>
        <p class="result-reason">${esc(r.reason)}</p>
        <div class="result-meta">${urgencyBadge}</div>
        ${alts}
        <div class="result-actions">
          <button class="btn btn-green" id="bookSuggested"><span data-icon="calendar"></span>${t("bookThis")}</button>
          ${source}
        </div>
      </div>`;
    box.querySelector("#bookSuggested").addEventListener("click", () => goBookWithBranch(r.branch_id, r.branch));
    box.querySelectorAll("[data-alt]").forEach((c) =>
      c.addEventListener("click", () => goBookWithBranch(Number(c.dataset.alt), c.dataset.name)));
  }
  box.classList.remove("hidden");
  hydrateIcons(box);
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// =========================================================
// 8) RANDEVULARIM
// =========================================================
let myFilter = "active";
document.querySelectorAll("#mySeg .seg-btn").forEach((b) => b.addEventListener("click", () => {
  myFilter = b.dataset.filter;
  document.querySelectorAll("#mySeg .seg-btn").forEach((x) => x.classList.toggle("active", x === b));
  loadMyAppointments();
}));

function appointmentCard(a, withCancel = true) {
  const d = parseDate(a.date);
  const upcoming = isUpcoming(a);
  const cls = a.status === "cancelled" ? "cancelled" : upcoming ? "" : "past";
  const badge = a.status === "cancelled" ? `<span class="badge red">${t("statusCancelled")}</span>`
    : upcoming ? `<span class="badge green">${t("statusActive")}</span>` : `<span class="badge gray">${t("statusPast")}</span>`;
  return `
    <div class="appt-card ${cls}">
      <div class="date-block">
        <div class="m">${t("months")[d.getMonth()].slice(0, 3)}</div>
        <div class="d">${d.getDate()}</div>
        <div class="w">${t("daysShort")[d.getDay()]} · ${esc(a.time)}</div>
      </div>
      <div>
        <div class="appt-title">${esc(trBranch(a.branch))}</div>
        <div class="appt-sub">
          <span data-icon="user">${esc(trDoctor(a.doctor))}</span>
          <span data-icon="hospital">${esc(trHospital(a.hospital))}</span>
          <span data-icon="pin">${esc(a.district)} / ${esc(a.city)}</span>
        </div>
      </div>
      <div class="appt-side">
        ${badge}
        ${withCancel && upcoming ? `<button class="btn btn-outline-red" data-cancel="${a.id}">${t("cancelBtn")}</button>` : ""}
      </div>
    </div>`;
}

async function loadMyAppointments() {
  const rows = await api("/me/appointments");
  const list = myFilter === "active"
    ? rows.filter(isUpcoming).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    : rows.filter((a) => !isUpcoming(a));
  $("myList").innerHTML = list.length ? list.map((a) => appointmentCard(a)).join("")
    : `<p class="empty">${myFilter === "active" ? t("noActive") : t("noPast")}</p>`;
  hydrateIcons($("myList"));
  $("myList").querySelectorAll("[data-cancel]").forEach((b) => b.addEventListener("click", () => {
    const a = rows.find((x) => String(x.id) === b.dataset.cancel);
    openModal(`
      <div class="modal-icon red" data-icon="alert"></div>
      <h3>${t("cancelTitle")}</h3>
      <p class="muted">${esc(longDate(a.date))} · ${esc(a.time)}<br>${esc(trDoctor(a.doctor))} · ${esc(trBranch(a.branch))}</p>`,
    [
      { label: t("back"), cls: "btn-ghost", onClick: closeModal },
      { label: t("cancelYes"), cls: "btn-red", onClick: async () => {
          await api(`/appointments/${a.id}/cancel`, { method: "PATCH" });
          closeModal();
          toast(t("cancelledToast"), "success");
          loadMyAppointments();
        } },
    ]);
  }));
}

// =========================================================
// 9) BAŞLANGIÇ
// =========================================================
hydrateIcons();
applyStaticTexts();
const saved = loadSession();
if (saved) {
  // Kayıtlı oturumun token'ı hâlâ geçerli mi? Geçersizse api() oturumu kapatır.
  patient = saved;
  api("/me").then(enterApp).catch(() => {});
}