/* =========================================================
   Sahyadri Science Academy (sample) — page script
   1. English / Marathi switch (client-side only)
   2. Light / dark mode switch
   Nothing here sends data anywhere.
   ========================================================= */

(function () {
  'use strict';

  /* ---------- Marathi text ----------
     English text lives in index.html itself. When the page loads,
     the script copies it, so switching back to English is exact.
     Each key matches a data-i18n="..." attribute in index.html. */
  var MR = {
    pageTitle: 'सह्याद्री सायन्स अ‍ॅकॅडमी, सातारा (नमुना वेबसाइट)',
    banner: 'कोचिंग क्लासची वेबसाइट कशी दिसू शकते हे दाखवण्यासाठी बनवलेली ही नमुना वेबसाइट आहे. यातील नावे, बॅचेस आणि संपर्क तपशील खरे नाहीत.',
    brandName: 'सह्याद्री सायन्स अ‍ॅकॅडमी',
    brandPlace: 'सातारा · नमुना',
    navCourses: 'कोर्सेस',
    navWhy: 'आमची खासियत',
    navFaculty: 'शिक्षक',
    navFaq: 'फी व प्रश्न',
    navContact: 'संपर्क',

    heroEyebrow: '१०वी · ११वी-१२वी विज्ञान · NEET / MHT-CET',
    heroTitle: 'आजचा पाया पक्का, उद्याचं यश नक्की.',
    heroSub: 'साताऱ्यात विज्ञानाचं कोचिंग — लहान बॅचेस, दर आठवड्याला चाचणी, आणि विषय समजेपर्यंत शांतपणे समजावून सांगणारे शिक्षक.',
    ctaWhatsapp: 'WhatsApp वर चौकशी करा',
    ctaCourses: 'कोर्सेस व वेळा पाहा',
    chip1: 'एका बॅचमध्ये जास्तीत जास्त ३० विद्यार्थी',
    chip2: 'मोफत डेमो लेक्चर',
    chip3: 'इंग्रजी व मराठी माध्यम',

    coursesTag: 'कोर्सेस',
    coursesTitle: 'कोर्सेस आणि बॅचच्या वेळा',
    coursesNote: 'या डेमोसाठी दिलेल्या नमुना बॅचेस. खऱ्या क्लासच्या वेबसाइटवर त्यांच्या स्वतःच्या बॅचेस असतील.',
    c1Title: 'इयत्ता १०वी (SSC बोर्ड)',
    c1Desc: 'बोर्ड परीक्षेसाठी विज्ञान आणि गणित — प्रत्येक धडा नीट, आणि जानेवारीपासून पूर्ण उजळणीचं नियोजन.',
    c2Title: 'इयत्ता ११वी-१२वी विज्ञान',
    c2Desc: 'HSC बोर्डासाठी भौतिकशास्त्र, रसायनशास्त्र, जीवशास्त्र आणि गणित, सोबत प्रवेश परीक्षेच्या धर्तीवर प्रश्नांचा नियमित सराव.',
    c3Title: 'NEET / MHT-CET फाउंडेशन',
    c3Desc: 'प्रवेश परीक्षेची तयारी लवकर सुरू करायची आहे, अशा विद्यार्थ्यांसाठी संकल्पना पक्क्या करणं आणि MCQ सराव.',
    thBatch: 'बॅच',
    thDays: 'दिवस',
    thTime: 'वेळ',
    bMorning: 'सकाळची',
    bEvening: 'संध्याकाळची',
    bWeekend: 'शनिवार-रविवार',
    bTest: 'टेस्ट सिरीज',
    dMonSat: 'सोम–शनि',
    dSatSun: 'शनि–रवि',
    dSun: 'रविवार',
    t1: 'सकाळी ७:०० – ९:००',
    t2: 'संध्या. ५:३० – ७:३०',
    t3: 'सकाळी ६:३० – ९:३०',
    t4: 'दुपारी ४:०० – संध्या. ७:००',
    t5: 'सकाळी ९:०० – दुपारी १:००',
    t6: 'दुपारी २:०० – ५:००',

    whyTag: 'आमची खासियत',
    whyTitle: 'पालक असा क्लास का निवडतात — चार कारणं',
    w1Title: 'लहान बॅचेस',
    w1Desc: 'एका बॅचमध्ये ३० पेक्षा जास्त विद्यार्थी नाहीत, त्यामुळे प्रत्येकाला प्रश्न विचारता येतो.',
    w2Title: 'दर आठवड्याला चाचणी',
    w2Desc: 'दर आठवड्याला छोटी चाचणी, आणि त्याचे गुण पालकांना कळवले जातात.',
    w3Title: 'रोज शंकानिरसन',
    w3Desc: 'प्रत्येक बॅचनंतर ३० मिनिटं शिक्षक थांबतात आणि शंका सोडवतात.',
    w4Title: 'दोन भाषांत नोट्स',
    w4Desc: 'महत्त्वाचे मुद्दे इंग्रजी आणि मराठी दोन्हींत समजावले जातात, म्हणजे काहीच अडत नाही.',

    facTag: 'शिक्षक',
    facTitle: 'आमचे शिक्षक',
    facNote: 'या नमुन्यासाठी काल्पनिक शिक्षक.',
    f1Name: 'रोहन पाटील',
    f1Sub: 'भौतिकशास्त्र',
    f1Desc: 'शिकवण्याचा १२ वर्षांचा अनुभव. गणितं टप्प्याटप्प्याने सोडवून दाखवतात.',
    f2Name: 'स्नेहल जाधव',
    f2Sub: 'रसायनशास्त्र',
    f2Desc: 'शिकवण्याचा ९ वर्षांचा अनुभव. अभिक्रिया सोप्या पॅटर्नमध्ये बसवून शिकवतात.',
    f3Name: 'विक्रम मोरे',
    f3Sub: 'जीवशास्त्र व गणित',
    f3Desc: 'शिकवण्याचा १० वर्षांचा अनुभव. प्रत्येक धड्यासाठी आकृत्यांचा वापर करतात.',

    faqTag: 'फी व प्रश्न',
    faqTitle: 'नेहमी विचारले जाणारे प्रश्न',
    q1: 'फी किती आहे?',
    a1: 'नमुना आकडे: १०वी – वर्षाला ₹१८,०००, ११वी-१२वी विज्ञान – वर्षाला ₹३२,०००, NEET / MHT-CET फाउंडेशन – वर्षाला ₹२४,०००. फी तीन हप्त्यांत भरता येते.',
    q2: 'प्रवेश घेण्याआधी मुलाला डेमो लेक्चर बसता येईल का?',
    a2: 'हो. प्रवेश घेण्याआधी कोणताही विद्यार्थी आपल्या बॅचमध्ये एक मोफत डेमो लेक्चर बसू शकतो. बुकिंगसाठी फक्त आम्हाला WhatsApp वर मेसेज करा.',
    q3: 'एखादं लेक्चर बुडलं तर काय?',
    a3: 'प्रत्येक लेक्चरच्या नोट्स ऑफिसमध्ये ठेवलेल्या असतात, आणि त्याच आठवड्यात त्याच कोर्सच्या दुसऱ्या बॅचमध्ये बसून विद्यार्थी तो भाग भरून काढू शकतो.',

    mapTag: 'पत्ता',
    mapTitle: 'क्लास कुठे आहे',
    mapBox: 'नकाशा इथे येईल',
    mapBoxNote: 'खऱ्या वेबसाइटवर या चौकटीत क्लासच्या ठिकाणाचा Google नकाशा दिसेल.',

    contactTag: 'संपर्क',
    contactTitle: 'प्रवेशाबद्दल आमच्याशी बोला',
    phoneLabel: 'फोन करा',
    waLabel: 'WhatsApp',
    waValue: 'चौकशी पाठवा',
    addrLabel: 'पत्ता',
    addrValue: 'नमुना पत्ता, सातारा, महाराष्ट्र',
    hoursLabel: 'ऑफिसची वेळ',
    hoursValue: 'सोम–शनि, सकाळी ९:०० – रात्री ८:००',
    contactNote: 'या नमुन्यातील फोन नंबर आणि पत्ता खरे नाहीत.',

    footer1: '“सह्याद्री सायन्स अ‍ॅकॅडमी” हे या नमुना वेबसाइटसाठी वापरलेलं काल्पनिक नाव आहे.',
    footer2: 'साताऱ्यातील कोचिंग क्लासेस आणि शिक्षकांसाठी डेमो म्हणून बनवलेली वेबसाइट.'
  };

  /* Pre-filled WhatsApp message in each language */
  var WA_MSG = {
    en: 'Hello, I would like to know about admission and batch timings at Sahyadri Science Academy.',
    mr: 'नमस्कार, मला सह्याद्री सायन्स अ‍ॅकॅडमीमधील प्रवेश आणि बॅचच्या वेळांबद्दल माहिती हवी आहे.'
  };

  /* Text for the buttons themselves */
  var UI = {
    en: { langBtn: 'मराठी', langAria: 'Switch language to Marathi', dark: 'Switch to dark mode', light: 'Switch to light mode' },
    mr: { langBtn: 'English', langAria: 'भाषा इंग्रजीत बदला', dark: 'डार्क मोड चालू करा', light: 'लाइट मोड चालू करा' }
  };

  var root = document.documentElement;
  var textEls = document.querySelectorAll('[data-i18n]');
  var ariaEls = document.querySelectorAll('[data-i18n-aria]');
  var waLinks = document.querySelectorAll('a.wa-link');
  var langBtn = document.getElementById('langToggle');
  var themeBtn = document.getElementById('themeToggle');

  /* Copy the English text from the page */
  var EN = { pageTitle: document.title };
  textEls.forEach(function (el) {
    var key = el.getAttribute('data-i18n');
    if (!(key in EN)) EN[key] = el.textContent.trim();
  });
  ariaEls.forEach(function (el) {
    var key = el.getAttribute('data-i18n-aria');
    if (!(key in EN)) EN[key] = el.getAttribute('aria-label');
  });

  var currentLang = 'en';

  function setLanguage(lang) {
    var dict = lang === 'mr' ? MR : EN;
    currentLang = lang;
    root.setAttribute('lang', lang);
    document.title = dict.pageTitle || EN.pageTitle;

    textEls.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var value = dict[key] || EN[key];
      if (value) el.textContent = value;
    });
    ariaEls.forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      var value = dict[key] || EN[key];
      if (value) el.setAttribute('aria-label', value);
    });

    /* Keep the WhatsApp number from index.html, change only the message */
    waLinks.forEach(function (a) {
      var number = a.getAttribute('href').replace(/^https:\/\/wa\.me\/(\d+).*$/, '$1');
      a.setAttribute('href', 'https://wa.me/' + number + '?text=' + encodeURIComponent(WA_MSG[lang]));
    });

    langBtn.textContent = UI[lang].langBtn;
    langBtn.setAttribute('aria-label', UI[lang].langAria);
    langBtn.setAttribute('lang', lang === 'mr' ? 'en' : 'mr');
    updateThemeLabel();

    try { localStorage.setItem('ssa-lang', lang); } catch (e) {}
  }

  /* ---------- Theme ---------- */
  function isDark() {
    var t = root.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function updateThemeLabel() {
    themeBtn.setAttribute('aria-label', isDark() ? UI[currentLang].light : UI[currentLang].dark);
  }

  themeBtn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('ssa-theme', next); } catch (e) {}
    updateThemeLabel();
  });

  langBtn.addEventListener('click', function () {
    setLanguage(currentLang === 'en' ? 'mr' : 'en');
  });

  /* Start in the language the visitor chose last time */
  var saved = null;
  try { saved = localStorage.getItem('ssa-lang'); } catch (e) {}
  setLanguage(saved === 'mr' ? 'mr' : 'en');
})();
