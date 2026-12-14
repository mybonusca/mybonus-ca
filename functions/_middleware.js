
// MyBonus cross-link pills: every HTML page gets one-line localized
// "Free calculators & tools" + "Bonuses & offers" buttons (same language),
// so tool pages link to offers and offer/detail pages link to tools.
const MB_LABELS = {"en": ["Free calculators & tools", "Bonuses & offers"], "am": ["ነጻ ካልኩሌተሮች", "ቦነሶች እና ቅናሾች"], "ar": ["حاسبات مجانية", "مكافآت وعروض"], "bn": ["ফ্রি ক্যালকুলেটর", "বোনাস ও অফার"], "de": ["Kostenlose Rechner", "Boni & Angebote"], "el": ["Δωρεάν υπολογιστές", "Μπόνους & προσφορές"], "es": ["Calculadoras gratis", "Bonos y ofertas"], "fa": ["ماشین‌حساب رایگان", "پاداش و پیشنهادها"], "fr": ["Calculateurs gratuits", "Bonus et offres"], "gu": ["મફત કેલ્ક્યુલેટર", "બોનસ અને ઓફર"], "he": ["מחשבונים חינם", "בונוסים והצעות"], "hi": ["मुफ़्त कैलकुलेटर", "बोनस और ऑफ़र"], "id": ["Kalkulator gratis", "Bonus & penawaran"], "it": ["Calcolatori gratuiti", "Bonus e offerte"], "ja": ["無料計算ツール", "ボーナスと特典"], "ko": ["무료 계산기 도구", "보너스 및 혜택"], "ml": ["സൗജന്യ കാൽക്കുലേറ്ററുകൾ", "ബോണസും ഓഫറുകളും"], "nl": ["Gratis rekenmachines", "Bonussen & aanbiedingen"], "pa": ["ਮੁਫ਼ਤ ਕੈਲਕੁਲੇਟਰ", "ਬੋਨਸ ਅਤੇ ਪੇਸ਼ਕਸ਼ਾਂ"], "pl": ["Darmowe kalkulatory", "Bonusy i oferty"], "ps": ["وړیا کیلکولیټرونه", "بونسونه او وړاندیزونه"], "pt": ["Calculadoras grátis", "Bónus e ofertas"], "ro": ["Calculatoare gratuite", "Bonusuri și oferte"], "ru": ["Бесплатные калькуляторы", "Бонусы и предложения"], "so": ["Xisaabiyeyaal bilaash ah", "Gunnooyin iyo dalabyo"], "sr": ["Besplatni kalkulatori", "Bonusi i ponude"], "hr": ["Besplatni kalkulatori", "Bonusi i ponude"], "ta": ["இலவச கால்குலேட்டர்கள்", "போனஸ் மற்றும் சலுகைகள்"], "te": ["ఉచిత కాలిక్యులేటర్లు", "బోనస్‌లు & ఆఫర్‌లు"], "th": ["เครื่องคำนวณฟรี", "โบนัสและข้อเสนอ"], "ti": ["ነጻ ካልኩሌተራት", "ቦነስን ቅናሽን"], "tl": ["Libreng calculator", "Bonus at alok"], "tr": ["Ücretsiz hesaplayıcılar", "Bonuslar ve teklifler"], "uk": ["Безкоштовні калькулятори", "Бонуси та пропозиції"], "ur": ["مفت کیلکولیٹرز", "بونس اور پیشکشیں"], "vi": ["Máy tính miễn phí", "Thưởng & ưu đãi"], "zh-hans": ["免费计算器工具", "银行奖金优惠"], "zh-hant": ["免費計算器工具", "銀行獎金優惠"]};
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
  const [toolsLabel, offersLabel] = MB_LABELS[lang];
  const pill = `<div data-mb-crosslink aria-label="MyBonus" style="position:fixed;left:10px;bottom:10px;z-index:9998;display:flex;flex-direction:column;gap:8px;align-items:flex-start;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">`
    + `<a href="https://mybonus.ca${prefix}/tools/" style="display:block;max-width:calc(100vw - 20px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#7A0013;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-size:14px;font-weight:700;line-height:1;padding:12px 16px;border-radius:999px;text-decoration:none !important;box-shadow:0 4px 14px rgba(0,0,0,.35)">🧮 ${toolsLabel} →</a>`
    + `<a href="https://mybonus.ca${prefix}/offers/" style="display:block;max-width:calc(100vw - 20px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#146B3A;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-size:14px;font-weight:700;line-height:1;padding:12px 16px;border-radius:999px;text-decoration:none !important;box-shadow:0 4px 14px rgba(0,0,0,.35)">🎁 ${offersLabel} →</a></div>`;
  // Language menu: append the 7 new languages to any existing language
  // <select> or .langs link list; pages with neither (e.g. new-language
  // core pages, offers/compare) get a full 38-language selector in header.
  const parts = url.pathname.split("/").filter(Boolean);
  const isMain = url.hostname === "mybonus.ca" || url.hostname === "www.mybonus.ca";
  let rest = parts;
  if (MB_LABELS[rest[0]]) rest = rest.slice(1);
  const core = isMain && rest.length === 1 && ["offers","tools","wealthsimple"].includes(rest[0]) ? "/" + rest[0] + "/" : null;
  const section = isMain && rest.length === 1 && ["compare","newcomers","seasonal"].includes(rest[0]) ? "/" + rest[0] + "/" : null;
  const langUrl = (code) => {
    if (core) return "https://mybonus.ca" + (code === "en" ? "" : "/" + code) + core;
    if (section && !MB_NEW_LANGS.includes(code)) return "https://mybonus.ca" + (code === "en" ? "" : "/" + code) + section;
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
    .on("body", { element(el) { el.append(pill, { html: true }); } })
    .transform(res);
}
