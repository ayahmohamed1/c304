/**
 * =========================================================================
 * ملف بيانات وتفاصيل دعوة الخطوبة
 * INVITATION CONFIGURATION FILE
 * =========================================================================
 * يمكنك تغيير أي صورة بكل سهولة إما:
 * 1) استبدال ملف الصورة مباشرة في مجلد public
 * 2) أو تعديل المسار هنا في هذا الملف مباشرة.
 * =========================================================================
 */

export const INVITATION_DATA = {
  // =========================================================================
  // 📸 قسم الصور (جميع الصور موجودة في مجلد public ويمكن استبدالها وتغييرها بسهولة)
  // =========================================================================
  images: {
    // صور معرض الصور
    gallery1: "/gallery1.jpg",
    gallery2: "/gallery2.jpg",
    gallery3: "/gallery3.jpg",
    gallery4: "/gallery4.jpg",

    // 1. صورة الظرف الملكي (شاشة البداية)
    envelope: "/envelope.png",

    // 2. صورة الستارة المخملية (أعلى البطاقة)
    curtain: "/curtain.png",

    // 3. صورة باقة الورد (أعلى اليمين)
    bouquet: "/bouquet.png",

    // 4. صورة الحمامة الطائرة
    dove: "/dove.png",
  },

  // ترويسة الغلاف والظرف
  envelopeHeader: "We're getting married",

  // الاسمان بالخط الإنجليزي المائل (مثل الصورة المرجعية تماماً)
  scriptNames: "Khaled & Salma",

  // ترويسة الدعوة
  headerTitleEn: "THE MARRIAGE OF OUR CHILDREN",
  headerTitleAr: "حفل زواج مبارك",

  // بيانات العريس
  groom: {
    name: "Khaled",
    nameAr: "خالد",
    subtitle: "GROOM"
  },

  // بيانات العروس
  bride: {
    name: "Salma",
    nameAr: "سلمي",
    subtitle: "BRIDE"
  },

  // عبارة الدعوة الترحيبية بالإنجليزية
  welcomeMessage: "We would love to have you with us as we celebrate the beginning of our forever.",

  // تفاصيل الموعد والوقت (العد التنازلي)
  schedule: {
    headingEn: "THE WEDDING PARTY WILL TAKE PLACE AT:",
    timeDisplay: "7:00 PM",
    dateDayName: "SATURDAY",
    dateDayNameAr: "السبت",
    dateDayNumber: "13",
    dateMonthYear: "MARCH 2027",
    dateMonthYearAr: "مارس ٢٠٢٧",
    // تاريخ ووقت الحفل لحساب العد التنازلي: 13 مارس 2027 الساعة 7:00 مساءً
    targetDateTime: "2027-03-13T19:00:00"
  },

  // تفاصيل المكان وخريطة Google Maps
  location: {
    title: "LOCATION",
    venueName: "فيلا الدار  ",
    venueNameAr: "فيلا الدار  ",
    address: "  ",
    addressAr: "فيلا الدار  ",
    // رابط خريطة Google Maps المرسل من المستخدم
    googleMapsUrl: "https://maps.google.com/?q=29.951603,31.178886",
    // تضمين خريطة Google Maps
    mapEmbedIframe: "https://maps.google.com/maps?q=29.951603,31.178886&t=&z=15&ie=UTF8&iwloc=&output=embed"
  },

  // تأكيد الحضور ورسائل التهنئة للعروسين (RSVP)
  rsvp: {
    title: "RSVP",
    subtitle: "PLEASE CONFIRM YOUR ATTENDANCE",
    namePlaceholder: "Name",
    messagePlaceholder: "Leave a message for Khaled & Salma...",
    submitText: "SEND RSVP",
    successHeading: "THANK YOU!",
    successMessage: "Your message has been received with love for Khaled & Salma ❤️"
  },

  // مسار ملف الموسيقى الرومانسية
  audioTrack: "/song.mp3"
};

