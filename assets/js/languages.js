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

// Expanded interaction vocabulary: never translate stored user data.
const interactionKeys=["headline","loadDemo","themeLight","themeDark","themeSystem","languageTitle","languageSearch","save","cancel","edit","remove","close","back","continue","name","contact","role","status","owner","backup","instructions","reviewDate","dependents","addDependentTitle","addGuardianTitle","addResponsibilityTitle","exportJson","importJson","deleteData","nextBestAction","readinessChecks","guideTitle"];
const interactionRows={
  "es": "Que lo importante continúe.|Explorar un ejemplo|Claro|Oscuro|Sistema|Elige tu idioma|Buscar idiomas|Guardar|Cancelar|Editar|Eliminar|Cerrar|Atrás|Continuar|Nombre|Contacto|Función|Estado|Responsable|Suplente|Instrucciones|Fecha de revisión|Personas dependientes|Añadir dependiente|Añadir persona de confianza|Añadir responsabilidad|Exportar copia JSON|Importar JSON|Eliminar plan local|Siguiente paso|Hitos del plan|Una pequeña preparación puede significar mucho.",
  "fr": "Que l’essentiel continue.|Explorer un exemple|Clair|Sombre|Système|Choisissez votre langue|Rechercher une langue|Enregistrer|Annuler|Modifier|Supprimer|Fermer|Retour|Continuer|Nom|Contact|Rôle|Statut|Responsable|Remplaçant|Instructions|Date de révision|Personnes à charge|Ajouter une personne à charge|Ajouter une personne de confiance|Ajouter une responsabilité|Exporter une sauvegarde JSON|Importer JSON|Supprimer le plan local|Prochaine étape|Étapes du plan|Un peu de préparation peut faire beaucoup.",
  "de": "Was zählt, soll weitergehen.|Beispiel ansehen|Hell|Dunkel|System|Sprache auswählen|Sprachen suchen|Speichern|Abbrechen|Bearbeiten|Entfernen|Schließen|Zurück|Weiter|Name|Kontakt|Rolle|Status|Verantwortliche Person|Vertretung|Anweisungen|Prüfdatum|Abhängige Personen|Person hinzufügen|Vertrauensperson hinzufügen|Aufgabe hinzufügen|JSON-Sicherung exportieren|JSON importieren|Lokalen Plan löschen|Nächster Schritt|Planungsmeilensteine|Ein wenig Vorbereitung kann viel bedeuten.",
  "pt": "Que o que importa continue.|Explorar um exemplo|Claro|Escuro|Sistema|Escolha seu idioma|Pesquisar idiomas|Salvar|Cancelar|Editar|Remover|Fechar|Voltar|Continuar|Nome|Contato|Função|Estado|Responsável|Substituto|Instruções|Data de revisão|Dependentes|Adicionar dependente|Adicionar pessoa de confiança|Adicionar responsabilidade|Exportar backup JSON|Importar JSON|Excluir plano local|Próximo passo|Marcos do plano|Um pouco de preparação pode significar muito.",
  "it": "Che ciò che conta continui.|Esplora un esempio|Chiaro|Scuro|Sistema|Scegli la lingua|Cerca lingue|Salva|Annulla|Modifica|Rimuovi|Chiudi|Indietro|Continua|Nome|Contatto|Ruolo|Stato|Responsabile|Sostituto|Istruzioni|Data di revisione|Persone a carico|Aggiungi persona a carico|Aggiungi persona fidata|Aggiungi responsabilità|Esporta backup JSON|Importa JSON|Elimina piano locale|Prossimo passo|Tappe del piano|Un po’ di preparazione può fare molto.",
  "nl": "Laat wat telt doorgaan.|Bekijk een voorbeeld|Licht|Donker|Systeem|Kies je taal|Zoek talen|Opslaan|Annuleren|Bewerken|Verwijderen|Sluiten|Terug|Doorgaan|Naam|Contact|Rol|Status|Verantwoordelijke|Vervanger|Instructies|Controledatum|Afhankelijke personen|Persoon toevoegen|Vertrouwenspersoon toevoegen|Verantwoordelijkheid toevoegen|JSON-back-up exporteren|JSON importeren|Lokaal plan verwijderen|Volgende stap|Planningsmijlpalen|Een beetje voorbereiding kan veel betekenen.",
  "ru": "Пусть важное продолжается.|Посмотреть пример|Светлая|Тёмная|Системная|Выберите язык|Поиск языка|Сохранить|Отмена|Изменить|Удалить|Закрыть|Назад|Продолжить|Имя|Контакт|Роль|Статус|Ответственный|Заместитель|Инструкции|Дата проверки|Иждивенцы|Добавить иждивенца|Добавить доверенное лицо|Добавить обязанность|Экспорт копии JSON|Импорт JSON|Удалить локальный план|Следующий шаг|Этапы планирования|Небольшая подготовка может многое значить.",
  "uk": "Нехай важливе триває.|Переглянути приклад|Світла|Темна|Системна|Оберіть мову|Пошук мов|Зберегти|Скасувати|Редагувати|Видалити|Закрити|Назад|Продовжити|Ім’я|Контакт|Роль|Статус|Відповідальний|Заступник|Інструкції|Дата перегляду|Утриманці|Додати утриманця|Додати довірену особу|Додати обов’язок|Експорт копії JSON|Імпорт JSON|Видалити локальний план|Наступний крок|Етапи планування|Невелика підготовка може багато означати.",
  "pl": "Niech to, co ważne, trwa.|Zobacz przykład|Jasny|Ciemny|Systemowy|Wybierz język|Szukaj języków|Zapisz|Anuluj|Edytuj|Usuń|Zamknij|Wstecz|Kontynuuj|Imię|Kontakt|Rola|Status|Osoba odpowiedzialna|Zastępca|Instrukcje|Data przeglądu|Osoby zależne|Dodaj osobę zależną|Dodaj zaufaną osobę|Dodaj obowiązek|Eksport kopii JSON|Import JSON|Usuń lokalny plan|Następny krok|Etapy planu|Odrobina przygotowania może wiele znaczyć.",
  "tr": "Önemli olan devam etsin.|Örneği incele|Açık|Koyu|Sistem|Dil seçin|Dil ara|Kaydet|İptal|Düzenle|Kaldır|Kapat|Geri|Devam|Ad|İletişim|Rol|Durum|Sorumlu|Yedek|Talimatlar|İnceleme tarihi|Bakmakla yükümlü olunanlar|Kişi ekle|Güvenilen kişi ekle|Sorumluluk ekle|JSON yedeğini dışa aktar|JSON içe aktar|Yerel planı sil|Sonraki adım|Planlama aşamaları|Biraz hazırlık çok şey ifade edebilir.",
  "ar": "ليستمر ما يهمك.|استكشف مثالاً|فاتح|داكن|النظام|اختر لغتك|ابحث عن لغة|حفظ|إلغاء|تعديل|إزالة|إغلاق|رجوع|متابعة|الاسم|جهة الاتصال|الدور|الحالة|المسؤول|البديل|التعليمات|تاريخ المراجعة|المعالون|إضافة شخص معال|إضافة شخص موثوق|إضافة مسؤولية|تصدير نسخة JSON|استيراد JSON|حذف الخطة المحلية|الخطوة التالية|مراحل التخطيط|القليل من الاستعداد قد يعني الكثير.",
  "fa": "بگذارید آنچه مهم است ادامه یابد.|مشاهده نمونه|روشن|تیره|سیستم|زبان خود را انتخاب کنید|جستجوی زبان|ذخیره|لغو|ویرایش|حذف|بستن|بازگشت|ادامه|نام|تماس|نقش|وضعیت|مسئول|جانشین|دستورالعمل‌ها|تاریخ بازبینی|افراد تحت تکفل|افزودن فرد تحت تکفل|افزودن فرد مورد اعتماد|افزودن مسئولیت|خروجی پشتیبان JSON|ورود JSON|حذف برنامه محلی|گام بعدی|مراحل برنامه‌ریزی|کمی آمادگی می‌تواند بسیار ارزشمند باشد.",
  "ur": "جو اہم ہے اسے جاری رہنے دیں۔|مثال دیکھیں|روشن|تاریک|سسٹم|اپنی زبان منتخب کریں|زبان تلاش کریں|محفوظ کریں|منسوخ|ترمیم|ہٹائیں|بند کریں|واپس|جاری رکھیں|نام|رابطہ|کردار|حالت|ذمہ دار|متبادل|ہدایات|جائزے کی تاریخ|زیر کفالت افراد|زیر کفالت فرد شامل کریں|قابل اعتماد فرد شامل کریں|ذمہ داری شامل کریں|JSON بیک اپ برآمد کریں|JSON درآمد کریں|مقامی منصوبہ حذف کریں|اگلا قدم|منصوبہ بندی کے مراحل|تھوڑی سی تیاری بہت معنی رکھتی ہے۔",
  "hi": "जो महत्वपूर्ण है, वह चलता रहे।|उदाहरण देखें|हल्का|गहरा|सिस्टम|अपनी भाषा चुनें|भाषाएँ खोजें|सहेजें|रद्द करें|संपादित करें|हटाएँ|बंद करें|वापस|जारी रखें|नाम|संपर्क|भूमिका|स्थिति|ज़िम्मेदार व्यक्ति|विकल्प|निर्देश|समीक्षा तिथि|आश्रित|आश्रित जोड़ें|विश्वसनीय व्यक्ति जोड़ें|ज़िम्मेदारी जोड़ें|JSON बैकअप निर्यात करें|JSON आयात करें|स्थानीय योजना हटाएँ|अगला कदम|योजना के चरण|थोड़ी तैयारी बहुत मायने रखती है।",
  "ta": "முக்கியமானவை தொடரட்டும்.|உதாரணத்தைப் பாருங்கள்|வெளிர்|இருள்|அமைப்பு|மொழியைத் தேர்ந்தெடுக்கவும்|மொழிகளைத் தேடுங்கள்|சேமி|ரத்து|திருத்து|நீக்கு|மூடு|பின்|தொடரவும்|பெயர்|தொடர்பு|பங்கு|நிலை|பொறுப்பாளர்|மாற்று நபர்|வழிமுறைகள்|மறுஆய்வு தேதி|சார்ந்தவர்கள்|சார்ந்தவரைச் சேர்|நம்பகமானவரைச் சேர்|பொறுப்பைச் சேர்|JSON காப்பை ஏற்றுமதி செய்|JSON இறக்குமதி|உள்ளூர் திட்டத்தை நீக்கு|அடுத்த படி|திட்ட மைல்கற்கள்|சிறிய தயாரிப்பு பெரிய உதவியாகும்.",
  "te": "ముఖ్యమైనవి కొనసాగాలి.|ఉదాహరణ చూడండి|వెలుతురు|చీకటి|సిస్టమ్|భాష ఎంచుకోండి|భాషలు వెతకండి|సేవ్ చేయండి|రద్దు|సవరించండి|తొలగించండి|మూసివేయండి|వెనుకకు|కొనసాగించండి|పేరు|సంప్రదింపు|పాత్ర|స్థితి|బాధ్యుడు|ప్రత్యామ్నాయం|సూచనలు|సమీక్ష తేదీ|ఆధారితులు|ఆధారితుడిని జోడించండి|విశ్వసనీయ వ్యక్తిని జోడించండి|బాధ్యత జోడించండి|JSON బ్యాకప్ ఎగుమతి|JSON దిగుమతి|స్థానిక ప్రణాళిక తొలగించండి|తదుపరి దశ|ప్రణాళిక మైలురాళ్లు|కొద్దిపాటి సన్నద్ధత ఎంతో ఉపయోగపడుతుంది.",
  "mr": "जे महत्त्वाचे आहे ते सुरू राहू दे.|उदाहरण पहा|फिकट|गडद|सिस्टम|भाषा निवडा|भाषा शोधा|जतन करा|रद्द करा|संपादित करा|काढा|बंद करा|मागे|पुढे|नाव|संपर्क|भूमिका|स्थिती|जबाबदार व्यक्ती|पर्यायी व्यक्ती|सूचना|पुनरावलोकन दिनांक|अवलंबित|अवलंबित जोडा|विश्वासू व्यक्ती जोडा|जबाबदारी जोडा|JSON बॅकअप निर्यात|JSON आयात|स्थानिक योजना हटवा|पुढील पाऊल|योजनेचे टप्पे|थोडी तयारी खूप उपयोगी ठरू शकते.",
  "pa": "ਜੋ ਮਹੱਤਵਪੂਰਨ ਹੈ ਉਹ ਜਾਰੀ ਰਹੇ।|ਉਦਾਹਰਨ ਵੇਖੋ|ਹਲਕਾ|ਗੂੜ੍ਹਾ|ਸਿਸਟਮ|ਭਾਸ਼ਾ ਚੁਣੋ|ਭਾਸ਼ਾਵਾਂ ਲੱਭੋ|ਸੰਭਾਲੋ|ਰੱਦ ਕਰੋ|ਸੋਧੋ|ਹਟਾਓ|ਬੰਦ ਕਰੋ|ਪਿੱਛੇ|ਜਾਰੀ ਰੱਖੋ|ਨਾਮ|ਸੰਪਰਕ|ਭੂਮਿਕਾ|ਸਥਿਤੀ|ਜ਼ਿੰਮੇਵਾਰ ਵਿਅਕਤੀ|ਬਦਲ|ਹਦਾਇਤਾਂ|ਸਮੀਖਿਆ ਦੀ ਮਿਤੀ|ਨਿਰਭਰ ਵਿਅਕਤੀ|ਨਿਰਭਰ ਵਿਅਕਤੀ ਜੋੜੋ|ਭਰੋਸੇਯੋਗ ਵਿਅਕਤੀ ਜੋੜੋ|ਜ਼ਿੰਮੇਵਾਰੀ ਜੋੜੋ|JSON ਬੈਕਅੱਪ ਨਿਰਯਾਤ|JSON ਆਯਾਤ|ਸਥਾਨਕ ਯੋਜਨਾ ਮਿਟਾਓ|ਅਗਲਾ ਕਦਮ|ਯੋਜਨਾ ਦੇ ਪੜਾਅ|ਥੋੜ੍ਹੀ ਤਿਆਰੀ ਬਹੁਤ ਮਾਇਨੇ ਰੱਖਦੀ ਹੈ।",
  "zh-Hans": "让重要的事继续下去。|查看示例|浅色|深色|系统|选择语言|搜索语言|保存|取消|编辑|移除|关闭|返回|继续|姓名|联系方式|角色|状态|负责人|备用负责人|操作说明|复查日期|受照顾者|添加受照顾者|添加可信联系人|添加责任事项|导出 JSON 备份|导入 JSON|删除本地计划|下一步|计划里程碑|一点准备也能带来很大帮助。",
  "zh-Hant": "讓重要的事繼續下去。|查看範例|淺色|深色|系統|選擇語言|搜尋語言|儲存|取消|編輯|移除|關閉|返回|繼續|姓名|聯絡方式|角色|狀態|負責人|備用負責人|操作說明|複查日期|受照顧者|新增受照顧者|新增可信任聯絡人|新增責任事項|匯出 JSON 備份|匯入 JSON|刪除本機計畫|下一步|計畫里程碑|一點準備也能帶來很大幫助。",
  "ja": "大切なことを、未来へ。|例を見る|ライト|ダーク|システム|言語を選択|言語を検索|保存|キャンセル|編集|削除|閉じる|戻る|続ける|名前|連絡先|役割|状態|担当者|予備担当者|手順|見直し日|扶養・支援対象|対象者を追加|信頼できる人を追加|責任を追加|JSON バックアップを出力|JSON を読み込む|ローカル計画を削除|次のステップ|計画の達成項目|少しの備えが大きな意味を持ちます。",
  "ko": "소중한 것이 계속 이어지도록.|예시 보기|라이트|다크|시스템|언어 선택|언어 검색|저장|취소|편집|제거|닫기|뒤로|계속|이름|연락처|역할|상태|담당자|대체 담당자|지침|검토 날짜|부양 대상|부양 대상 추가|신뢰할 사람 추가|책임 추가|JSON 백업 내보내기|JSON 가져오기|로컬 계획 삭제|다음 단계|계획 이정표|작은 준비가 큰 도움이 됩니다.",
  "id": "Biarkan yang berarti terus berlanjut.|Lihat contoh|Terang|Gelap|Sistem|Pilih bahasa Anda|Cari bahasa|Simpan|Batal|Edit|Hapus|Tutup|Kembali|Lanjutkan|Nama|Kontak|Peran|Status|Penanggung jawab|Cadangan|Petunjuk|Tanggal tinjauan|Tanggungan|Tambah tanggungan|Tambah orang tepercaya|Tambah tanggung jawab|Ekspor cadangan JSON|Impor JSON|Hapus rencana lokal|Langkah berikutnya|Tonggak perencanaan|Sedikit persiapan dapat sangat berarti.",
  "ms": "Biarkan perkara penting diteruskan.|Lihat contoh|Cerah|Gelap|Sistem|Pilih bahasa anda|Cari bahasa|Simpan|Batal|Sunting|Buang|Tutup|Kembali|Teruskan|Nama|Hubungan|Peranan|Status|Penanggungjawab|Pengganti|Arahan|Tarikh semakan|Tanggungan|Tambah tanggungan|Tambah orang dipercayai|Tambah tanggungjawab|Eksport sandaran JSON|Import JSON|Padam pelan setempat|Langkah seterusnya|Pencapaian pelan|Sedikit persediaan sangat bermakna.",
  "vi": "Hãy để điều quan trọng tiếp nối.|Xem ví dụ|Sáng|Tối|Hệ thống|Chọn ngôn ngữ|Tìm ngôn ngữ|Lưu|Hủy|Chỉnh sửa|Xóa|Đóng|Quay lại|Tiếp tục|Tên|Liên hệ|Vai trò|Trạng thái|Người phụ trách|Người thay thế|Hướng dẫn|Ngày xem xét|Người phụ thuộc|Thêm người phụ thuộc|Thêm người tin cậy|Thêm trách nhiệm|Xuất bản sao JSON|Nhập JSON|Xóa kế hoạch cục bộ|Bước tiếp theo|Các mốc kế hoạch|Một chút chuẩn bị có thể rất ý nghĩa.",
  "th": "ให้สิ่งสำคัญดำเนินต่อไป|ดูตัวอย่าง|สว่าง|มืด|ระบบ|เลือกภาษาของคุณ|ค้นหาภาษา|บันทึก|ยกเลิก|แก้ไข|ลบ|ปิด|ย้อนกลับ|ดำเนินการต่อ|ชื่อ|ข้อมูลติดต่อ|บทบาท|สถานะ|ผู้รับผิดชอบ|ผู้สำรอง|คำแนะนำ|วันที่ทบทวน|ผู้ที่อยู่ในความดูแล|เพิ่มผู้ที่อยู่ในความดูแล|เพิ่มบุคคลที่ไว้วางใจ|เพิ่มความรับผิดชอบ|ส่งออกข้อมูลสำรอง JSON|นำเข้า JSON|ลบแผนในเครื่อง|ขั้นตอนถัดไป|เป้าหมายการวางแผน|การเตรียมตัวเพียงเล็กน้อยมีความหมายมาก",
  "fil": "Ipagpatuloy ang mga mahalaga.|Tingnan ang halimbawa|Maliwanag|Madilim|Sistema|Piliin ang wika|Maghanap ng wika|I-save|Kanselahin|I-edit|Alisin|Isara|Bumalik|Magpatuloy|Pangalan|Kontak|Tungkulin|Katayuan|Responsableng tao|Kapalit|Mga tagubilin|Petsa ng pagsusuri|Mga umaasa sa iyo|Magdagdag ng umaasa sa iyo|Magdagdag ng pinagkakatiwalaang tao|Magdagdag ng responsibilidad|I-export ang JSON backup|I-import ang JSON|Burahin ang lokal na plano|Susunod na hakbang|Mga yugto ng plano|Malaki ang halaga ng kaunting paghahanda.",
  "sw": "Mambo muhimu yaendelee.|Angalia mfano|Mwanga|Giza|Mfumo|Chagua lugha yako|Tafuta lugha|Hifadhi|Ghairi|Hariri|Ondoa|Funga|Rudi|Endelea|Jina|Mawasiliano|Jukumu|Hali|Mhusika|Mbadala|Maelekezo|Tarehe ya mapitio|Wategemezi|Ongeza mtegemezi|Ongeza mtu unayemwamini|Ongeza jukumu|Hamisha nakala ya JSON|Ingiza JSON|Futa mpango wa kifaa|Hatua inayofuata|Hatua za mpango|Maandalizi kidogo yanaweza kuwa na maana kubwa.",
  "el": "Ας συνεχιστεί ό,τι έχει σημασία.|Δείτε ένα παράδειγμα|Φωτεινό|Σκούρο|Σύστημα|Επιλέξτε γλώσσα|Αναζήτηση γλωσσών|Αποθήκευση|Ακύρωση|Επεξεργασία|Αφαίρεση|Κλείσιμο|Πίσω|Συνέχεια|Όνομα|Επικοινωνία|Ρόλος|Κατάσταση|Υπεύθυνος|Αναπληρωτής|Οδηγίες|Ημερομηνία αναθεώρησης|Εξαρτώμενα άτομα|Προσθήκη εξαρτώμενου ατόμου|Προσθήκη έμπιστου προσώπου|Προσθήκη ευθύνης|Εξαγωγή αντιγράφου JSON|Εισαγωγή JSON|Διαγραφή τοπικού σχεδίου|Επόμενο βήμα|Ορόσημα σχεδίου|Λίγη προετοιμασία μπορεί να σημαίνει πολλά.",
  "he": "שמה שחשוב יימשך.|צפו בדוגמה|בהיר|כהה|מערכת|בחרו שפה|חיפוש שפות|שמירה|ביטול|עריכה|הסרה|סגירה|חזרה|המשך|שם|איש קשר|תפקיד|מצב|אחראי|מחליף|הוראות|תאריך סקירה|תלויים|הוספת אדם תלוי|הוספת אדם מהימן|הוספת אחריות|ייצוא גיבוי JSON|ייבוא JSON|מחיקת תוכנית מקומית|השלב הבא|אבני דרך בתוכנית|מעט הכנה יכולה להיות משמעותית מאוד."
};
for (const [code,row] of Object.entries(interactionRows)) {
 const p=navigationPacks[code];const values=row.split('|');
 interactionKeys.forEach((key,i)=>{p[key]=values[i];});
 Object.assign(p,{modePrepare:p.navPrepare,modeProtect:p.navProtect,modePractice:p.navPractice,modeEmergency:p.navEmergency,modeData:p.navData,prepareEyebrow:p.navPrepare,protectEyebrow:p.navProtect,practiceEyebrow:p.navPractice,emergencyEyebrow:p.navEmergency,dataEyebrow:p.navData,prepareTitle:p.navPrepare,protectTitle:p.navProtect,practiceTitle:p.navPractice,emergencyTitle:p.navEmergency,dataTitle:p.navData,addDependent:p.addDependentTitle,addGuardian:p.addGuardianTitle,addResponsibility:p.addResponsibilityTitle,editDependentTitle:p.edit+' — '+p.dependents,editGuardianTitle:p.edit+' — '+p.navProtect,editResponsibilityTitle:p.edit+' — '+p.navPrepare,responsibilities:p.navPrepare,statDependents:p.dependents,statGuardians:p.navProtect,statResponsibilities:p.navPrepare,passportName:p.name,planCompletion:p.protected,themeLabel:p.themeSystem});
}
