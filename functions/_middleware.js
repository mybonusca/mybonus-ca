
// MyBonus cross-link pills: every HTML page gets one-line localized
// "Free calculators & tools" + "Bonuses & offers" buttons (same language),
// so tool pages link to offers and offer/detail pages link to tools.
const MB_LABELS = {"en": ["Free calculators & tools", "Bonuses & offers", "Free guides & checklists"], "am": ["ነጻ ካልኩሌተሮች", "ቦነሶች እና ቅናሾች", "ነጻ መመሪያዎች"], "ar": ["حاسبات مجانية", "مكافآت وعروض", "أدلة وقوائم مجانية"], "bn": ["ফ্রি ক্যালকুলেটর", "বোনাস ও অফার", "ফ্রি গাইড ও চেকলিস্ট"], "de": ["Kostenlose Rechner", "Boni & Angebote", "Kostenlose Ratgeber"], "el": ["Δωρεάν υπολογιστές", "Μπόνους & προσφορές", "Δωρεάν οδηγοί"], "es": ["Calculadoras gratis", "Bonos y ofertas", "Guías y listas gratis"], "fa": ["ماشین‌حساب رایگان", "پاداش و پیشنهادها", "راهنمای رایگان"], "fr": ["Calculateurs gratuits", "Bonus et offres", "Guides et listes gratuits"], "gu": ["મફત કેલ્ક્યુલેટર", "બોનસ અને ઓફર", "મફત માર્ગદર્શિકા"], "he": ["מחשבונים חינם", "בונוסים והצעות", "מדריכים חינם"], "hi": ["मुफ़्त कैलकुलेटर", "बोनस और ऑफ़र", "मुफ़्त गाइड व चेकलिस्ट"], "id": ["Kalkulator gratis", "Bonus & penawaran", "Panduan & daftar gratis"], "it": ["Calcolatori gratuiti", "Bonus e offerte", "Guide e checklist gratis"], "ja": ["無料計算ツール", "ボーナスと特典", "無料ガイドとチェックリスト"], "ko": ["무료 계산기 도구", "보너스 및 혜택", "무료 가이드·체크리스트"], "ml": ["സൗജന്യ കാൽക്കുലേറ്ററുകൾ", "ബോണസും ഓഫറുകളും", "സൗജന്യ ഗൈഡുകൾ"], "nl": ["Gratis rekenmachines", "Bonussen & aanbiedingen", "Gratis gidsen & checklists"], "pa": ["ਮੁਫ਼ਤ ਕੈਲਕੁਲੇਟਰ", "ਬੋਨਸ ਅਤੇ ਪੇਸ਼ਕਸ਼ਾਂ", "ਮੁਫ਼ਤ ਗਾਈਡਾਂ"], "pl": ["Darmowe kalkulatory", "Bonusy i oferty", "Darmowe poradniki"], "ps": ["وړیا کیلکولیټرونه", "بونسونه او وړاندیزونه", "وړیا لارښودونه"], "pt": ["Calculadoras grátis", "Bónus e ofertas", "Guias e listas grátis"], "ro": ["Calculatoare gratuite", "Bonusuri și oferte", "Ghiduri gratuite"], "ru": ["Бесплатные калькуляторы", "Бонусы и предложения", "Бесплатные гиды"], "so": ["Xisaabiyeyaal bilaash ah", "Gunnooyin iyo dalabyo", "Hagayaal bilaash ah"], "sr": ["Besplatni kalkulatori", "Bonusi i ponude", "Besplatni vodiči"], "hr": ["Besplatni kalkulatori", "Bonusi i ponude", "Besplatni vodiči"], "ta": ["இலவச கால்குலேட்டர்கள்", "போனஸ் மற்றும் சலுகைகள்", "இலவச வழிகாட்டிகள்"], "te": ["ఉచిత కాలిక్యులేటర్లు", "బోనస్‌లు & ఆఫర్‌లు", "ఉచిత గైడ్‌లు"], "th": ["เครื่องคำนวณฟรี", "โบนัสและข้อเสนอ", "คู่มือและเช็กลิสต์ฟรี"], "ti": ["ነጻ ካልኩሌተራት", "ቦነስን ቅናሽን", "ብነጻ መምርሒታት"], "tl": ["Libreng calculator", "Bonus at alok", "Libreng gabay at checklist"], "tr": ["Ücretsiz hesaplayıcılar", "Bonuslar ve teklifler", "Ücretsiz rehberler"], "uk": ["Безкоштовні калькулятори", "Бонуси та пропозиції", "Безкоштовні гіди"], "ur": ["مفت کیلکولیٹرز", "بونس اور پیشکشیں", "مفت گائیڈز"], "vi": ["Máy tính miễn phí", "Thưởng & ưu đãi", "Hướng dẫn & checklist miễn phí"], "zh-hans": ["免费计算器工具", "银行奖金优惠", "免费指南与清单"], "zh-hant": ["免費計算器工具", "銀行獎金優惠", "免費指南與清單"]};
// All 38 languages (31 original + ml/sr/hr/te/so/ps/ti added 2026-12-14).
// The new 7 only have core pages on mybonus.ca, so language menus on every
// site link them to https://mybonus.ca/<lang>/ (or the same core page).
const MB_LANG_NAMES = {"en":"English","am":"አማርኛ","ar":"العربية","bn":"বাংলা","de":"Deutsch","el":"Ελληνικά","es":"Español","fa":"فارسی","fr":"Français","gu":"ગુજરાતી","he":"עברית","hi":"हिन्दी","id":"Bahasa Indonesia","it":"Italiano","ja":"日本語","ko":"한국어","nl":"Nederlands","pa":"ਪੰਜਾਬੀ","pl":"Polski","pt":"Português","ro":"Română","ru":"Русский","ta":"தமிழ்","th":"ไทย","tl":"Tagalog","tr":"Türkçe","uk":"Українська","ur":"اردو","vi":"Tiếng Việt","zh-hans":"简体中文","zh-hant":"繁體中文","ml":"മലയാളം","sr":"Српски","hr":"Hrvatski","te":"తెలుగు","so":"Soomaali","ps":"پښتو","ti":"ትግርኛ"};
const MB_NEW_LANGS = ["ml","sr","hr","te","so","ps","ti"];
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "mybonus-ca.pages.dev") {
    url.protocol = "https:"; url.hostname = "mybonus.ca"; url.port = "";
    return Response.redirect(url.toString(), 301);
  }
  if (url.hostname === "tools.mybonus.ca") {
    const path = url.pathname === "/" ? "/tools/" :
      (url.pathname.startsWith("/tools/") || url.pathname === "/tools" ? url.pathname : "/tools" + url.pathname);
    return Response.redirect("https://mybonus.ca" + path + url.search, 301);
  }
  const res = await context.next();
  const ct = res.headers.get("content-type") || "";
  if (res.status !== 200 || !ct.includes("text/html")) return res;
  const seg = url.pathname.split("/").filter(Boolean)[0] || "";
  const lang = MB_LABELS[seg] ? seg : "en";
  const prefix = lang === "en" ? "" : "/" + lang;
  const [toolsLabel, offersLabel, guidesLabel] = MB_LABELS[lang];
  // Complete top category bar (2026-12-14 audit): every page, every site,
  // same-language links to ALL categories; Tools + Mock exams up front.
  const MB_NAV = {"en": ["Home", "Banks", "Investing", "Cashback", "Drivers", "Phone", "Tours", "Travel", "Guides", "Tools", "Mock exams", "Articles", "Offers"], "zh-hant": ["首頁", "銀行", "投資", "現金回贈", "司機", "手機方案", "包車", "旅遊", "指南", "工具", "模擬考試", "文章", "優惠"], "zh-hans": ["首页", "银行", "投资", "现金返还", "司机", "手机计划", "包车", "旅游", "指南", "工具", "模拟考试", "文章", "优惠"], "fr": ["Accueil", "Banques", "Investissement", "Remises", "Conducteurs", "Téléphone", "Excursions", "Voyages", "Guides", "Outils", "Examens blancs", "Articles", "Offres"], "es": ["Inicio", "Bancos", "Inversión", "Reembolsos", "Conductores", "Teléfono", "Tours", "Viajes", "Guías", "Herramientas", "Exámenes de práctica", "Artículos", "Ofertas"], "pa": ["ਘਰ", "ਬੈਂਕ", "ਨਿਵੇਸ਼", "ਕੈਸ਼ਬੈਕ", "ਡਰਾਈਵਰ", "ਫੋਨ", "ਟੂਰ", "ਯਾਤਰਾ", "ਗਾਈਡ", "ਟੂਲ", "ਮੌਕ ਪ੍ਰੀਖਿਆ", "ਲੇਖ", "ਪੇਸ਼ਕਸ਼ਾਂ"], "hi": ["होम", "बैंक", "निवेश", "कैशबैक", "ड्राइवर", "फ़ोन", "टूर", "यात्रा", "गाइड", "टूल", "मॉक परीक्षा", "लेख", "ऑफ़र"], "ar": ["الرئيسية", "البنوك", "الاستثمار", "استرداد نقدي", "السائقون", "الهاتف", "جولات", "السفر", "الأدلة", "الأدوات", "امتحانات تجريبية", "المقالات", "العروض"], "ur": ["ہوم", "بینک", "سرمایہ کاری", "کیش بیک", "ڈرائیور", "فون", "ٹور", "سفر", "رہنما", "ٹولز", "مشقی امتحان", "مضامین", "پیشکشیں"], "ta": ["முகப்பு", "வங்கிகள்", "முதலீடு", "கேஷ்பேக்", "ஓட்டுநர்கள்", "தொலைபேசி", "சுற்றுலா", "பயணம்", "வழிகாட்டிகள்", "கருவிகள்", "மாதிரித் தேர்வுகள்", "கட்டுரைகள்", "சலுகைகள்"], "gu": ["હોમ", "બેંક", "રોકાણ", "કેશબેક", "ડ્રાઇવર", "ફોન", "ટૂર", "મુસાફરી", "માર્ગદર્શિકા", "ટૂલ્સ", "મોક પરીક્ષા", "લેખો", "ઓફર"], "bn": ["হোম", "ব্যাংক", "বিনিয়োগ", "ক্যাশব্যাক", "চালক", "ফোন", "ট্যুর", "ভ্রমণ", "গাইড", "টুলস", "মক পরীক্ষা", "প্রবন্ধ", "অফার"], "uk": ["Головна", "Банки", "Інвестиції", "Кешбек", "Водії", "Телефон", "Тури", "Подорожі", "Гіди", "Інструменти", "Пробні іспити", "Статті", "Пропозиції"], "ru": ["Главная", "Банки", "Инвестиции", "Кешбэк", "Водители", "Телефон", "Туры", "Путешествия", "Гиды", "Инструменты", "Пробные экзамены", "Статьи", "Предложения"], "vi": ["Trang chủ", "Ngân hàng", "Đầu tư", "Hoàn tiền", "Tài xế", "Điện thoại", "Tour", "Du lịch", "Hướng dẫn", "Công cụ", "Thi thử", "Bài viết", "Ưu đãi"], "ko": ["홈", "은행", "투자", "캐시백", "운전자", "휴대폰", "투어", "여행", "가이드", "도구", "모의시험", "기사", "혜택"], "tl": ["Home", "Bangko", "Pamumuhunan", "Cashback", "Driver", "Telepono", "Tour", "Paglalakbay", "Gabay", "Tools", "Mock exam", "Artikulo", "Alok"], "fa": ["خانه", "بانک‌ها", "سرمایه‌گذاری", "بازگشت نقدی", "رانندگان", "تلفن", "تور", "سفر", "راهنماها", "ابزارها", "آزمون آزمایشی", "مقالات", "پیشنهادها"], "pt": ["Início", "Bancos", "Investimento", "Cashback", "Motoristas", "Telefone", "Passeios", "Viagens", "Guias", "Ferramentas", "Exames simulados", "Artigos", "Ofertas"], "it": ["Home", "Banche", "Investimenti", "Cashback", "Autisti", "Telefono", "Tour", "Viaggi", "Guide", "Strumenti", "Esami di prova", "Articoli", "Offerte"], "de": ["Start", "Banken", "Investieren", "Cashback", "Fahrer", "Handy", "Touren", "Reisen", "Ratgeber", "Tools", "Probeprüfungen", "Artikel", "Angebote"], "pl": ["Strona główna", "Banki", "Inwestowanie", "Cashback", "Kierowcy", "Telefon", "Wycieczki", "Podróże", "Poradniki", "Narzędzia", "Egzaminy próbne", "Artykuły", "Oferty"]};
  const nav = MB_NAV[lang] || MB_NAV.en;
  const sub = MB_NEW_LANGS.includes(lang) ? "" : prefix; // new-7: subdomains have no such language yet -> English category, main-site pages stay same-language
  const navItems = [
    ["🏠 " + nav[0], "https://mybonus.ca" + prefix + "/", ""],
    ["🧮 " + nav[9], "https://mybonus.ca" + prefix + "/tools/", "background:#ffffff;color:#7A0013 !important;-webkit-text-fill-color:#7A0013 !important;"],
    ["📝 " + nav[10], "https://mybonus.ca" + prefix + "/practice-tests/", "background:#FFD23F;color:#1A1A1A !important;-webkit-text-fill-color:#1A1A1A !important;"],
    ["🎁 " + nav[12], "https://mybonus.ca" + prefix + "/offers/", "background:#146B3A;"],
    ["🏦 " + nav[1], "https://banks.mybonus.ca" + sub + "/", ""],
    ["📈 " + nav[2], "https://mybonus.ca" + prefix + "/wealthsimple/", ""],
    ["💸 " + nav[3], "https://cashback.mybonus.ca" + sub + "/", ""],
    ["🚗 " + nav[4], "https://drivers.mybonus.ca" + sub + "/", ""],
    ["📱 " + nav[5], "https://phone.mybonus.ca" + sub + "/", ""],
    ["📚 " + nav[8], "https://mybonus.ca" + prefix + "/guides/", ""],
    ["🚐 " + nav[6], "https://tours.mybonus.ca" + sub + "/", ""],
    ["✈️ " + nav[7], "https://travel.mybonus.ca" + sub + "/", ""],
    ["🩹 Super Patch", "https://superpatch.mybonus.ca" + sub + "/", ""],
    ["Vape (19+)", "https://vape.mybonus.ca" + sub + "/", ""],
    ["📰 " + nav[11], "https://mybonus.ca/articles/", ""],
  ];
  const topNav = `<nav data-mb-topnav aria-label="MyBonus categories" style="position:sticky;top:0;z-index:9997;background:#7A0013;display:flex;gap:6px;align-items:center;overflow-x:auto;white-space:nowrap;padding:8px 10px;scrollbar-width:none;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">`
    + navItems.map(([t,h,s]) => `<a href="${h}" style="flex:0 0 auto;display:inline-block;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-size:15px;font-weight:800;line-height:1;padding:11px 14px;border-radius:999px;text-decoration:none !important;${s}">${t}</a>`).join("")
    + `</nav>`;
  // Homepage quick actions (main site homepages only): big first-screen buttons.
  const isHome = (url.hostname === "mybonus.ca" || url.hostname === "www.mybonus.ca") &&
    (url.pathname === "/" || (parts0 => parts0.length === 1 && !!MB_LABELS[parts0[0]])(url.pathname.split("/").filter(Boolean)));
  const quick = isHome ? `<div data-mb-quick style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:14px 10px;background:#FFF3D6;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">`
    + [
      ["🎁 " + nav[12], "https://mybonus.ca" + prefix + "/offers/", "#146B3A"],
      ["🧮 " + nav[9], "https://mybonus.ca" + prefix + "/tools/", "#7A0013"],
      ["📝 " + nav[10], "https://mybonus.ca" + prefix + "/practice-tests/", "#B3001B"],
      ["🏦 " + nav[1], "https://banks.mybonus.ca" + sub + "/", "#0B2A4A"],
      ["🚗 " + nav[4], "https://drivers.mybonus.ca" + sub + "/", "#0B2A4A"],
      ["📱 " + nav[5], "https://phone.mybonus.ca" + sub + "/", "#0B2A4A"],
      ["📚 " + nav[8], "https://mybonus.ca" + prefix + "/guides/", "#0B2A4A"],
    ].map(([t,h,bg]) => `<a href="${h}" style="flex:1 1 150px;max-width:260px;text-align:center;background:${bg};color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-size:17px;font-weight:800;line-height:1.2;padding:16px 12px;border-radius:14px;text-decoration:none !important;box-shadow:0 4px 12px rgba(0,0,0,.25)">${t} →</a>`).join("")
    + `</div>` : "";

  const pill = `<div data-mb-crosslink aria-label="MyBonus" style="position:fixed;left:10px;bottom:10px;z-index:9998;display:flex;flex-direction:column;gap:8px;align-items:flex-start;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">`
    + `<a href="https://mybonus.ca${prefix}/tools/" style="display:block;max-width:calc(100vw - 20px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#7A0013;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-size:14px;font-weight:700;line-height:1;padding:12px 16px;border-radius:999px;text-decoration:none !important;box-shadow:0 4px 14px rgba(0,0,0,.35)">🧮 ${toolsLabel} →</a>`
    + `<a href="https://mybonus.ca${prefix}/guides/" style="display:block;max-width:calc(100vw - 20px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#0B2A4A;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-size:14px;font-weight:700;line-height:1;padding:12px 16px;border-radius:999px;text-decoration:none !important;box-shadow:0 4px 14px rgba(0,0,0,.35)">📚 ${guidesLabel} →</a>`
    + `<a href="https://mybonus.ca${prefix}/offers/" style="display:block;max-width:calc(100vw - 20px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#146B3A;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-size:14px;font-weight:700;line-height:1;padding:12px 16px;border-radius:999px;text-decoration:none !important;box-shadow:0 4px 14px rgba(0,0,0,.35)">🎁 ${offersLabel} →</a></div>`;

  const examLabel = lang === "zh-hant" ? "📝 模擬考試：入籍・駕照・商業車・網約車司機" : lang === "zh-hans" ? "📝 模拟考试：入籍・驾照・商业车・网约车司机" : "📝 Mock exams: citizenship · licence · commercial · rideshare driver";
  const examBtn = (/\/(tools)(\/|$)/.test(url.pathname)) ? `<a data-mb-exam-btn href="https://mybonus.ca${prefix}/practice-tests/" style="position:fixed;right:10px;bottom:10px;z-index:9998;display:block;max-width:calc(100vw - 20px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#B3001B;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-size:16px;font-weight:800;line-height:1;padding:16px 20px;border-radius:999px;text-decoration:none !important;box-shadow:0 6px 18px rgba(0,0,0,.4);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">${examLabel} →</a>` : "";
  // Language menu: append the 7 new languages to any existing language
  // <select> or .langs link list; pages with neither (e.g. new-language
  // core pages, offers/compare) get a full 38-language selector in header.
  const parts = url.pathname.split("/").filter(Boolean);
  const isMain = url.hostname === "mybonus.ca" || url.hostname === "www.mybonus.ca";
  let rest = parts;
  if (MB_LABELS[rest[0]]) rest = rest.slice(1);
  const core = isMain && rest.length === 1 && ["offers","tools","wealthsimple"].includes(rest[0]) ? "/" + rest[0] + "/" : null;
  const section = isMain && rest.length === 1 && ["compare","newcomers","seasonal","guides","practice-tests","free-money-checklist"].includes(rest[0]) ? "/" + rest[0] + "/" : null;
  const langUrl = (code) => {
    if (core) return "https://mybonus.ca" + (code === "en" ? "" : "/" + code) + core;
    if (section) return "https://mybonus.ca" + (code === "en" ? "" : "/" + code) + section;
    return "https://mybonus.ca/" + (code === "en" ? "" : code + "/");
  };
  const newOptions = MB_NEW_LANGS.map((c) =>
    `<option value="${langUrl(c)}"${lang === c ? " selected" : ""}>${MB_LANG_NAMES[c]}</option>`).join("");
  const newLinks = MB_NEW_LANGS.map((c) =>
    ` <a href="${langUrl(c)}" hreflang="${c}">${MB_LANG_NAMES[c]}</a>`).join("");
  const fullSelector = `<label data-mb-langpick style="display:inline-flex;align-items:center;gap:6px;margin:8px;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif"><span aria-hidden="true">🌐</span> <select class="langpick" aria-label="Language" onchange="if(this.value)location.href=this.value" style="background:#ffffff;color:#1A1A1A;border:2px solid #7A0013;border-radius:8px;padding:7px 10px;font-size:15px;font-weight:700;max-width:70vw">`
    + Object.keys(MB_LANG_NAMES).map((c) =>
      `<option value="${langUrl(c)}"${lang === c ? " selected" : ""}>${MB_LANG_NAMES[c]}</option>`).join("")
    + `</select></label>`;
  let hasLangMenu = false;
  let headerDone = false;
  return new HTMLRewriter()
    .on("select", { element(el) {
      const cls = el.getAttribute("class") || "";
      const aria = el.getAttribute("aria-label") || "";
      if (cls.includes("langpick") || aria === "Language") {
        hasLangMenu = true;
        el.append(newOptions, { html: true });
      }
    } })
    .on(".langs", { element(el) {
      hasLangMenu = true;
      el.append(newLinks, { html: true });
    } })
    .on("header", { element(el) {
      if (headerDone) return;
      headerDone = true;
      el.onEndTag((end) => { if (!hasLangMenu) end.before(fullSelector, { html: true }); });
    } })
    .on("body", { element(el) { el.prepend('<style data-mb-contrast>body a.btn,body .btn,body button.calc,body button.act,body .btn2,body .actions a,body a[style*="color:#fff" i],body a[style*="color: #fff" i],body a[style*="background:#0B6B4F" i],body a[style*="background: #0B6B4F" i],body a[style*="background:#146B3A" i],body a[style*="background:#B3001B" i],body a[style*="background:#7A0013" i],body a[style*="background:#0B2A4A" i]{color:#ffffff !important;-webkit-text-fill-color:#ffffff !important}body a[style*="background:#fff" i],body a[style*="background: #fff" i],body a[style*="background:#ffffff" i]{color:#7A0013 !important;-webkit-text-fill-color:#7A0013 !important}body a[style*="background:#FFD23F" i]{color:#1A1A1A !important;-webkit-text-fill-color:#1A1A1A !important}</style>' + topNav + quick, { html: true }); el.append(pill + examBtn, { html: true }); } })
    .transform(res);
}
