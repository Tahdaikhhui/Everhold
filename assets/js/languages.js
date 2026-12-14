// Offline navigation language packs. Clinical, consent and emergency content remains in English unless translated.
export const languages = [
  {
    "code": "en",
    "name": "English",
    "english": "English",
    "coverage": "existing",
    "dir": "ltr"
  },
  {
    "code": "bn",
    "name": "বাংলা",
    "english": "Bengali",
    "coverage": "existing",
    "dir": "ltr"
  },
  {
    "code": "es",
    "name": "Español",
    "english": "Spanish",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "fr",
    "name": "Français",
    "english": "French",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "de",
    "name": "Deutsch",
    "english": "German",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "pt",
    "name": "Português",
    "english": "Portuguese",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "it",
    "name": "Italiano",
    "english": "Italian",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "nl",
    "name": "Nederlands",
    "english": "Dutch",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "ru",
    "name": "Русский",
    "english": "Russian",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "uk",
    "name": "Українська",
    "english": "Ukrainian",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "pl",
    "name": "Polski",
    "english": "Polish",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "tr",
    "name": "Türkçe",
    "english": "Turkish",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "ar",
    "name": "العربية",
    "english": "Arabic",
    "coverage": "navigation",
    "dir": "rtl"
  },
  {
    "code": "fa",
    "name": "فارسی",
    "english": "Persian",
    "coverage": "navigation",
    "dir": "rtl"
  },
  {
    "code": "ur",
    "name": "اردو",
    "english": "Urdu",
    "coverage": "navigation",
    "dir": "rtl"
  },
  {
    "code": "hi",
    "name": "हिन्दी",
    "english": "Hindi",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "ta",
    "name": "தமிழ்",
    "english": "Tamil",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "te",
    "name": "తెలుగు",
    "english": "Telugu",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "mr",
    "name": "मराठी",
    "english": "Marathi",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "pa",
    "name": "ਪੰਜਾਬੀ",
    "english": "Punjabi",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "zh-Hans",
    "name": "简体中文",
    "english": "Simplified Chinese",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "zh-Hant",
    "name": "繁體中文",
    "english": "Traditional Chinese",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "ja",
    "name": "日本語",
    "english": "Japanese",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "ko",
    "name": "한국어",
    "english": "Korean",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "id",
    "name": "Bahasa Indonesia",
    "english": "Indonesian",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "ms",
    "name": "Bahasa Melayu",
    "english": "Malay",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "vi",
    "name": "Tiếng Việt",
    "english": "Vietnamese",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "th",
    "name": "ไทย",
    "english": "Thai",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "fil",
    "name": "Filipino",
    "english": "Filipino",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "sw",
    "name": "Kiswahili",
    "english": "Swahili",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "el",
    "name": "Ελληνικά",
    "english": "Greek",
    "coverage": "navigation",
    "dir": "ltr"
  },
  {
    "code": "he",
    "name": "עברית",
    "english": "Hebrew",
    "coverage": "navigation",
    "dir": "rtl"
  }
];
export const languageCodes = languages.map(item=>item.code);
export const navigationPacks = {
  "es": {
    "navDashboard": "Resumen",
    "navGuide": "Primeros pasos",
    "navPrepare": "Responsabilidades",
    "navProtect": "Personas de confianza",
    "navPractice": "Practicar",
    "navEmergency": "Emergencia",
    "navData": "Tus datos",
    "readiness": "Preparación familiar",
    "protected": "Plan completado",
    "startGuided": "Crear un plan",
    "viewGuardians": "Cómo funciona"
  },
  "fr": {
    "navDashboard": "Vue d’ensemble",
    "navGuide": "Bien démarrer",
    "navPrepare": "Responsabilités",
    "navProtect": "Personnes de confiance",
    "navPractice": "S’entraîner",
    "navEmergency": "Urgence",
    "navData": "Vos données",
    "readiness": "Préparation familiale",
    "protected": "Plan complété",
    "startGuided": "Créer un plan",
    "viewGuardians": "Comment ça marche"
  },
  "de": {
    "navDashboard": "Übersicht",
    "navGuide": "Erste Schritte",
    "navPrepare": "Aufgaben",
    "navProtect": "Vertrauenspersonen",
    "navPractice": "Üben",
    "navEmergency": "Notfall",
    "navData": "Ihre Daten",
    "readiness": "Familienvorsorge",
    "protected": "Plan fertig",
    "startGuided": "Plan erstellen",
    "viewGuardians": "So funktioniert es"
  },
  "pt": {
    "navDashboard": "Visão geral",
    "navGuide": "Começar",
    "navPrepare": "Responsabilidades",
    "navProtect": "Pessoas de confiança",
    "navPractice": "Praticar",
    "navEmergency": "Emergência",
    "navData": "Seus dados",
    "readiness": "Preparação familiar",
    "protected": "Plano concluído",
    "startGuided": "Criar plano",
    "viewGuardians": "Como funciona"
  },
  "it": {
    "navDashboard": "Panoramica",
    "navGuide": "Inizia qui",
    "navPrepare": "Responsabilità",
    "navProtect": "Persone fidate",
    "navPractice": "Esercitazione",
    "navEmergency": "Emergenza",
    "navData": "I tuoi dati",
    "readiness": "Preparazione familiare",
    "protected": "Piano completato",
    "startGuided": "Crea un piano",
    "viewGuardians": "Come funziona"
  },
  "nl": {
    "navDashboard": "Overzicht",
    "navGuide": "Begin hier",
    "navPrepare": "Verantwoordelijkheden",
    "navProtect": "Vertrouwenspersonen",
    "navPractice": "Oefenen",
    "navEmergency": "Noodgeval",
    "navData": "Je gegevens",
    "readiness": "Gezinsvoorbereiding",
    "protected": "Plan voltooid",
    "startGuided": "Maak een plan",
    "viewGuardians": "Hoe het werkt"
  },
  "ru": {
    "navDashboard": "Обзор",
    "navGuide": "Начало работы",
    "navPrepare": "Обязанности",
    "navProtect": "Доверенные лица",
    "navPractice": "Практика",
    "navEmergency": "Экстренная ситуация",
    "navData": "Ваши данные",
    "readiness": "Готовность семьи",
    "protected": "План выполнен",
    "startGuided": "Создать план",
    "viewGuardians": "Как это работает"
  },
  "uk": {
    "navDashboard": "Огляд",
    "navGuide": "Початок роботи",
    "navPrepare": "Обов’язки",
    "navProtect": "Довірені особи",
    "navPractice": "Практика",
    "navEmergency": "Надзвичайна ситуація",
    "navData": "Ваші дані",
    "readiness": "Готовність родини",
    "protected": "План виконано",
    "startGuided": "Створити план",
    "viewGuardians": "Як це працює"
  },
  "pl": {
    "navDashboard": "Przegląd",
    "navGuide": "Zacznij tutaj",
    "navPrepare": "Obowiązki",
    "navProtect": "Zaufane osoby",
    "navPractice": "Ćwiczenia",
    "navEmergency": "Nagły wypadek",
    "navData": "Twoje dane",
    "readiness": "Gotowość rodziny",
    "protected": "Ukończenie planu",
    "startGuided": "Utwórz plan",
    "viewGuardians": "Jak to działa"
  },
  "tr": {
    "navDashboard": "Genel bakış",
    "navGuide": "Başlayın",
    "navPrepare": "Sorumluluklar",
    "navProtect": "Güvenilen kişiler",
    "navPractice": "Alıştırma",
    "navEmergency": "Acil durum",
    "navData": "Verileriniz",
    "readiness": "Aile hazırlığı",
    "protected": "Plan tamamlandı",
    "startGuided": "Plan oluştur",
    "viewGuardians": "Nasıl çalışır"
  },
  "ar": {
    "navDashboard": "نظرة عامة",
    "navGuide": "ابدأ هنا",
    "navPrepare": "المسؤوليات",
    "navProtect": "الأشخاص الموثوقون",
    "navPractice": "التدريب",
    "navEmergency": "الطوارئ",
    "navData": "بياناتك",
    "readiness": "استعداد الأسرة",
    "protected": "اكتمال الخطة",
    "startGuided": "إنشاء خطة",
    "viewGuardians": "كيف يعمل"
  },
  "fa": {
    "navDashboard": "نمای کلی",
    "navGuide": "شروع",
    "navPrepare": "مسئولیت‌ها",
    "navProtect": "افراد مورد اعتماد",
    "navPractice": "تمرین",
    "navEmergency": "وضعیت اضطراری",
    "navData": "داده‌های شما",
    "readiness": "آمادگی خانواده",
    "protected": "تکمیل برنامه",
    "startGuided": "ایجاد برنامه",
    "viewGuardians": "چگونه کار می‌کند"
  },
  "ur": {
    "navDashboard": "جائزہ",
    "navGuide": "یہاں سے شروع کریں",
    "navPrepare": "ذمہ داریاں",
    "navProtect": "قابل اعتماد افراد",
    "navPractice": "مشق",
    "navEmergency": "ہنگامی صورتحال",
    "navData": "آپ کا ڈیٹا",
    "readiness": "خاندانی تیاری",
    "protected": "منصوبے کی تکمیل",
    "startGuided": "منصوبہ بنائیں",
    "viewGuardians": "یہ کیسے کام کرتا ہے"
  },
  "hi": {
    "navDashboard": "अवलोकन",
    "navGuide": "यहाँ से शुरू करें",
    "navPrepare": "ज़िम्मेदारियाँ",
    "navProtect": "विश्वसनीय लोग",
    "navPractice": "अभ्यास",
    "navEmergency": "आपातकाल",
    "navData": "आपका डेटा",
    "readiness": "परिवार की तैयारी",
    "protected": "योजना पूर्ण",
    "startGuided": "योजना बनाएँ",
    "viewGuardians": "यह कैसे काम करता है"
  },
  "ta": {
    "navDashboard": "கண்ணோட்டம்",
    "navGuide": "இங்கே தொடங்குங்கள்",
    "navPrepare": "பொறுப்புகள்",
    "navProtect": "நம்பகமானவர்கள்",
    "navPractice": "பயிற்சி",
    "navEmergency": "அவசரம்",
    "navData": "உங்கள் தரவு",
    "readiness": "குடும்பத் தயார்நிலை",
    "protected": "திட்ட நிறைவு",
    "startGuided": "திட்டம் உருவாக்கு",
    "viewGuardians": "இது எவ்வாறு செயல்படுகிறது"
  },
  "te": {
    "navDashboard": "అవలోకనం",
    "navGuide": "ఇక్కడ ప్రారంభించండి",
    "navPrepare": "బాధ్యతలు",
    "navProtect": "విశ్వసనీయ వ్యక్తులు",
    "navPractice": "అభ్యాసం",
    "navEmergency": "అత్యవసరం",
    "navData": "మీ డేటా",
    "readiness": "కుటుంబ సన్నద్ధత",
    "protected": "ప్రణాళిక పూర్తి",
    "startGuided": "ప్రణాళిక సృష్టించండి",
    "viewGuardians": "ఇది ఎలా పనిచేస్తుంది"
  },
  "mr": {
    "navDashboard": "आढावा",
    "navGuide": "येथून सुरू करा",
    "navPrepare": "जबाबदाऱ्या",
    "navProtect": "विश्वासू व्यक्ती",
    "navPractice": "सराव",
    "navEmergency": "आपत्कालीन स्थिती",
    "navData": "तुमचा डेटा",
    "readiness": "कुटुंबाची तयारी",
    "protected": "योजना पूर्णता",
    "startGuided": "योजना तयार करा",
    "viewGuardians": "हे कसे कार्य करते"
  },
  "pa": {
    "navDashboard": "ਸੰਖੇਪ",
    "navGuide": "ਇੱਥੋਂ ਸ਼ੁਰੂ ਕਰੋ",
    "navPrepare": "ਜ਼ਿੰਮੇਵਾਰੀਆਂ",
    "navProtect": "ਭਰੋਸੇਯੋਗ ਲੋਕ",
    "navPractice": "ਅਭਿਆਸ",
    "navEmergency": "ਐਮਰਜੈਂਸੀ",
    "navData": "ਤੁਹਾਡਾ ਡਾਟਾ",
    "readiness": "ਪਰਿਵਾਰ ਦੀ ਤਿਆਰੀ",
    "protected": "ਯੋਜਨਾ ਪੂਰੀ",
    "startGuided": "ਯੋਜਨਾ ਬਣਾਓ",
    "viewGuardians": "ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ"
  },
  "zh-Hans": {
    "navDashboard": "概览",
    "navGuide": "从这里开始",
    "navPrepare": "责任事项",
    "navProtect": "可信联系人",
    "navPractice": "演练",
    "navEmergency": "紧急情况",
    "navData": "你的数据",
    "readiness": "家庭准备情况",
    "protected": "计划完成度",
    "startGuided": "创建计划",
    "viewGuardians": "使用方法"
  },
  "zh-Hant": {
    "navDashboard": "總覽",
    "navGuide": "從這裡開始",
    "navPrepare": "責任事項",
    "navProtect": "可信任聯絡人",
    "navPractice": "演練",
    "navEmergency": "緊急情況",
    "navData": "你的資料",
    "readiness": "家庭準備狀況",
    "protected": "計畫完成度",
    "startGuided": "建立計畫",
    "viewGuardians": "使用方法"
  },
  "ja": {
    "navDashboard": "概要",
    "navGuide": "はじめに",
    "navPrepare": "責任と役割",
    "navProtect": "信頼できる人",
    "navPractice": "練習",
    "navEmergency": "緊急時",
    "navData": "データ管理",
    "readiness": "家族の備え",
    "protected": "計画の完成度",
    "startGuided": "計画を作成",
    "viewGuardians": "使い方"
  },
  "ko": {
    "navDashboard": "개요",
    "navGuide": "시작하기",
    "navPrepare": "책임",
    "navProtect": "신뢰할 수 있는 사람",
    "navPractice": "연습",
    "navEmergency": "비상 상황",
    "navData": "내 데이터",
    "readiness": "가족 준비 상태",
    "protected": "계획 완료율",
    "startGuided": "계획 만들기",
    "viewGuardians": "사용 방법"
  },
  "id": {
    "navDashboard": "Ringkasan",
    "navGuide": "Mulai di sini",
    "navPrepare": "Tanggung jawab",
    "navProtect": "Orang tepercaya",
    "navPractice": "Latihan",
    "navEmergency": "Darurat",
    "navData": "Data Anda",
    "readiness": "Kesiapan keluarga",
    "protected": "Rencana selesai",
    "startGuided": "Buat rencana",
    "viewGuardians": "Cara kerja"
  },
  "ms": {
    "navDashboard": "Gambaran keseluruhan",
    "navGuide": "Mula di sini",
    "navPrepare": "Tanggungjawab",
    "navProtect": "Orang dipercayai",
    "navPractice": "Latihan",
    "navEmergency": "Kecemasan",
    "navData": "Data anda",
    "readiness": "Kesediaan keluarga",
    "protected": "Pelan lengkap",
    "startGuided": "Cipta pelan",
    "viewGuardians": "Cara ia berfungsi"
  },
  "vi": {
    "navDashboard": "Tổng quan",
    "navGuide": "Bắt đầu",
    "navPrepare": "Trách nhiệm",
    "navProtect": "Người đáng tin cậy",
    "navPractice": "Thực hành",
    "navEmergency": "Khẩn cấp",
    "navData": "Dữ liệu của bạn",
    "readiness": "Mức độ chuẩn bị của gia đình",
    "protected": "Hoàn thành kế hoạch",
    "startGuided": "Tạo kế hoạch",
    "viewGuardians": "Cách hoạt động"
  },
  "th": {
    "navDashboard": "ภาพรวม",
    "navGuide": "เริ่มต้นที่นี่",
    "navPrepare": "ความรับผิดชอบ",
    "navProtect": "บุคคลที่ไว้วางใจ",
    "navPractice": "ฝึกซ้อม",
    "navEmergency": "เหตุฉุกเฉิน",
    "navData": "ข้อมูลของคุณ",
    "readiness": "ความพร้อมของครอบครัว",
    "protected": "ความคืบหน้าแผน",
    "startGuided": "สร้างแผน",
    "viewGuardians": "วิธีใช้งาน"
  },
  "fil": {
    "navDashboard": "Pangkalahatang tingin",
    "navGuide": "Magsimula rito",
    "navPrepare": "Mga responsibilidad",
    "navProtect": "Mga pinagkakatiwalaang tao",
    "navPractice": "Pagsasanay",
    "navEmergency": "Emerhensiya",
    "navData": "Iyong data",
    "readiness": "Kahandaan ng pamilya",
    "protected": "Pagkumpleto ng plano",
    "startGuided": "Gumawa ng plano",
    "viewGuardians": "Paano ito gumagana"
  },
  "sw": {
    "navDashboard": "Muhtasari",
    "navGuide": "Anza hapa",
    "navPrepare": "Majukumu",
    "navProtect": "Watu unaowaamini",
    "navPractice": "Mazoezi",
    "navEmergency": "Dharura",
    "navData": "Data yako",
    "readiness": "Utayari wa familia",
    "protected": "Ukamilishaji wa mpango",
    "startGuided": "Unda mpango",
    "viewGuardians": "Jinsi inavyofanya kazi"
  },
  "el": {
    "navDashboard": "Επισκόπηση",
    "navGuide": "Ξεκινήστε εδώ",
    "navPrepare": "Ευθύνες",
    "navProtect": "Έμπιστα πρόσωπα",
    "navPractice": "Εξάσκηση",
    "navEmergency": "Έκτακτη ανάγκη",
    "navData": "Τα δεδομένα σας",
    "readiness": "Οικογενειακή ετοιμότητα",
    "protected": "Ολοκλήρωση σχεδίου",
    "startGuided": "Δημιουργία σχεδίου",
    "viewGuardians": "Πώς λειτουργεί"
  },
  "he": {
    "navDashboard": "סקירה",
    "navGuide": "התחילו כאן",
    "navPrepare": "אחריות",
    "navProtect": "אנשים מהימנים",
    "navPractice": "תרגול",
    "navEmergency": "חירום",
    "navData": "הנתונים שלך",
    "readiness": "מוכנות המשפחה",
    "protected": "השלמת תוכנית",
    "startGuided": "יצירת תוכנית",
    "viewGuardians": "איך זה עובד"
  }
};
export const normalizeLanguage = value => languageCodes.includes(value) ? value : 'en';
