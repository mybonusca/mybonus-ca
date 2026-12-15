
// MyBonus cross-link pills: every HTML page gets one-line localized
// "Free calculators & tools" + "Bonuses & offers" buttons (same language),
// so tool pages link to offers and offer/detail pages link to tools.
const MB_LABELS = {"en": ["Free calculators & tools", "Bonuses & offers", "Free guides & checklists"], "am": ["ነጻ ካልኩሌተሮች", "ቦነሶች እና ቅናሾች", "ነጻ መመሪያዎች"], "ar": ["حاسبات مجانية", "مكافآت وعروض", "أدلة وقوائم مجانية"], "bn": ["ফ্রি ক্যালকুলেটর", "বোনাস ও অফার", "ফ্রি গাইড ও চেকলিস্ট"], "de": ["Kostenlose Rechner", "Boni & Angebote", "Kostenlose Ratgeber"], "el": ["Δωρεάν υπολογιστές", "Μπόνους & προσφορές", "Δωρεάν οδηγοί"], "es": ["Calculadoras gratis", "Bonos y ofertas", "Guías y listas gratis"], "fa": ["ماشین‌حساب رایگان", "پاداش و پیشنهادها", "راهنمای رایگان"], "fr": ["Calculateurs gratuits", "Bonus et offres", "Guides et listes gratuits"], "gu": ["મફત કેલ્ક્યુલેટર", "બોનસ અને ઓફર", "મફત માર્ગદર્શિકા"], "he": ["מחשבונים חינם", "בונוסים והצעות", "מדריכים חינם"], "hi": ["मुफ़्त कैलकुलेटर", "बोनस और ऑफ़र", "मुफ़्त गाइड व चेकलिस्ट"], "id": ["Kalkulator gratis", "Bonus & penawaran", "Panduan & daftar gratis"], "it": ["Calcolatori gratuiti", "Bonus e offerte", "Guide e checklist gratis"], "ja": ["無料計算ツール", "ボーナスと特典", "無料ガイドとチェックリスト"], "ko": ["무료 계산기 도구", "보너스 및 혜택", "무료 가이드·체크리스트"], "ml": ["സൗജന്യ കാൽക്കുലേറ്ററുകൾ", "ബോണസും ഓഫറുകളും", "സൗജന്യ ഗൈഡുകൾ"], "nl": ["Gratis rekenmachines", "Bonussen & aanbiedingen", "Gratis gidsen & checklists"], "pa": ["ਮੁਫ਼ਤ ਕੈਲਕੁਲੇਟਰ", "ਬੋਨਸ ਅਤੇ ਪੇਸ਼ਕਸ਼ਾਂ", "ਮੁਫ਼ਤ ਗਾਈਡਾਂ"], "pl": ["Darmowe kalkulatory", "Bonusy i oferty", "Darmowe poradniki"], "ps": ["وړیا کیلکولیټرونه", "بونسونه او وړاندیزونه", "وړیا لارښودونه"], "pt": ["Calculadoras grátis", "Bónus e ofertas", "Guias e listas grátis"], "ro": ["Calculatoare gratuite", "Bonusuri și oferte", "Ghiduri gratuite"], "ru": ["Бесплатные калькуляторы", "Бонусы и предложения", "Бесплатные гиды"], "so": ["Xisaabiyeyaal bilaash ah", "Gunnooyin iyo dalabyo", "Hagayaal bilaash ah"], "sr": ["Besplatni kalkulatori", "Bonusi i ponude", "Besplatni vodiči"], "hr": ["Besplatni kalkulatori", "Bonusi i ponude", "Besplatni vodiči"], "ta": ["இலவச கால்குலேட்டர்கள்", "போனஸ் மற்றும் சலுகைகள்", "இலவச வழிகாட்டிகள்"], "te": ["ఉచిత కాలిక్యులేటర్లు", "బోనస్‌లు & ఆఫర్‌లు", "ఉచిత గైడ్‌లు"], "th": ["เครื่องคำนวณฟรี", "โบนัสและข้อเสนอ", "คู่มือและเช็กลิสต์ฟรี"], "ti": ["ነጻ ካልኩሌተራት", "ቦነስን ቅናሽን", "ብነጻ መምርሒታት"], "tl": ["Libreng calculator", "Bonus at alok", "Libreng gabay at checklist"], "tr": ["Ücretsiz hesaplayıcılar", "Bonuslar ve teklifler", "Ücretsiz rehberler"], "uk": ["Безкоштовні калькулятори", "Бонуси та пропозиції", "Безкоштовні гіди"], "ur": ["مفت کیلکولیٹرز", "بونس اور پیشکشیں", "مفت گائیڈز"], "vi": ["Máy tính miễn phí", "Thưởng & ưu đãi", "Hướng dẫn & checklist miễn phí"], "zh-hans": ["免费计算器工具", "银行奖金优惠", "免费指南与清单"], "zh-hant": ["免費計算器工具", "銀行獎金優惠", "免費指南與清單"]};
// All 38 languages (31 original + ml/sr/hr/te/so/ps/ti added 2026-12-14).
// The new 7 only have core pages on mybonus.ca, so language menus on every
// site link them to https://mybonus.ca/<lang>/ (or the same core page).
const MB_LANG_NAMES = {"en":"English","am":"አማርኛ","ar":"العربية","bn":"বাংলা","de":"Deutsch","el":"Ελληνικά","es":"Español","fa":"فارسی","fr":"Français","gu":"ગુજરાતી","he":"עברית","hi":"हिन्दी","id":"Bahasa Indonesia","it":"Italiano","ja":"日本語","ko":"한국어","nl":"Nederlands","pa":"ਪੰਜਾਬੀ","pl":"Polski","pt":"Português","ro":"Română","ru":"Русский","ta":"தமிழ்","th":"ไทย","tl":"Tagalog","tr":"Türkçe","uk":"Українська","ur":"اردو","vi":"Tiếng Việt","zh-hans":"简体中文","zh-hant":"繁體中文","ml":"മലയാളം","sr":"Српски","hr":"Hrvatski","te":"తెలుగు","so":"Soomaali","ps":"پښتو","ti":"ትግርኛ"};
const MB_NEW_LANGS = ["ml","sr","hr","te","so","ps","ti"];
// Audit fix 2026-12-14: soft-404, hreflang, language menu, schema, hub count,
// TFSA static table, tools search, official sources, professional cross-links, joinbar.
const MB_AUDIT_LANGS38 = ["en","am","ar","bn","de","el","es","fa","fr","gu","he","hi","id","it","ja","ko","ml","nl","pa","pl","ps","pt","ro","ru","so","sr","hr","ta","te","th","ti","tl","tr","uk","ur","vi","zh-hans","zh-hant"];
const MB_AUDIT_NEW7 = ["ml","sr","hr","te","so","ps","ti"];
const MB_AUDIT_PRO = ["real-estate-ontario","real-estate-bc","real-estate-alberta","real-estate-quebec","llqp-insurance","mortgage-agent-ontario","mortgage-broker-bc","csc-securities","pal-firearms-safety","rpal-restricted-firearms"];
function mbAudit(url, html) {
  const host = url.hostname.replace(/^www\./, "");
  const isMain = host === "mybonus.ca";
  const parts = url.pathname.split("/").filter(Boolean);
  let lang = "en", rest = parts;
  if (MB_AUDIT_LANGS38.includes(parts[0])) { lang = parts[0]; rest = parts.slice(1); }
  const restPath = "/" + (rest.length ? rest.join("/") + "/" : "");
  const langs = isMain ? MB_AUDIT_LANGS38 : MB_AUDIT_LANGS38.filter(c => !MB_AUDIT_NEW7.includes(c));
  const langHref = (code) => "https://" + host + (code === "en" ? "" : "/" + code) + restPath;
  // soft 404: canonical path mismatch (exempt meta-refresh stubs)
  const can = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (can && !/http-equiv="refresh"/i.test(html)) {
    try {
      const cp = new URL(can[1]).pathname.replace(/\/?$/, "/");
      const rp = url.pathname.replace(/\/?$/, "/");
      if (cp !== rp) return null;
    } catch (e) {}
  }
  // professional exam hreflang pointed at citizenship
  if (rest[0] === "practice-tests" && MB_AUDIT_PRO.includes(rest[1])) {
    html = html.replace(/(<link rel="alternate" hreflang="[^"]+" href="https:\/\/mybonus\.ca\/(?:[a-z-]+\/)?practice-tests\/)citizenship(\/">)/g, "$1" + rest[1] + "$2");
    if (!html.includes("data-mb-pro-links")) {
      const links = MB_AUDIT_PRO.filter(s => s !== rest[1]).map(s =>
        `<a class="btn btn2" href="https://mybonus.ca${lang === "en" ? "" : "/" + lang}/practice-tests/${s}/">${s.replace(/-/g, " ")} →</a>`).join("");
      html = html.replace("</main>", `<div data-mb-pro-links><h2>Professional licences</h2>${links}</div></main>`);
    }
  }
  // vape/travel: drop hreflang to non-existent new-7 pages
  if (host === "vape.mybonus.ca" || host === "travel.mybonus.ca") {
    html = html.replace(/<link rel="alternate" hreflang="(ml|sr|hr|te|so|ps|ti)"[^>]*>/g, "");
  }
  // missing hreflang set
  if (!/rel="alternate" hreflang=/.test(html) && !/http-equiv="refresh"/i.test(html)) {
    const single = rest[0] === "articles" || rest[0] === "links";
    const set = single ? ["en"] : langs;
    const tags = set.map(c => `<link rel="alternate" hreflang="${c}" href="${langHref(c)}">`).join("")
      + `<link rel="alternate" hreflang="x-default" href="${langHref("en")}">`;
    html = html.replace("</head>", tags + "</head>");
  } else if (!/hreflang="x-default"/.test(html)) {
    html = html.replace("</head>", `<link rel="alternate" hreflang="x-default" href="${langHref("en")}">` + "</head>");
  }
  // missing canonical (articles etc.)
  if (!can && !/http-equiv="refresh"/i.test(html)) {
    html = html.replace("</head>", `<link rel="canonical" href="https://${host}${url.pathname}">` + "</head>");
  }
  // language menu: rewrite option values to same page in that language
  const name2code = {};
  for (const [c, n] of Object.entries(MB_LANG_NAMES)) name2code[n] = c;
  html = html.replace(/<select[^>]*(?:langpick|aria-label="Language")[^>]*>[\s\S]*?<\/select>/g, (sel) =>
    sel.replace(/<option value="[^"]*"([^>]*)>([^<]+)/g, (m, attrs, label) => {
      const code = name2code[label.trim()];
      if (!code) return m;
      let href;
      if (!isMain && MB_AUDIT_NEW7.includes(code)) href = "https://mybonus.ca/" + code + "/";
      else href = langHref(code);
      const selAttr = code === lang ? " selected" : "";
      return `<option value="${href}"${selAttr}>${label}`;
    }));
  // hub stale bank total
  html = html.replace(/1487-question/g, "2552-question").replace(/1,487/g, "2,552");
  // tools official sources (were own-site)
  const official = {
    "bank-bonus-tracker": "https://www.canada.ca/en/financial-consumer-agency/services/banking/bank-accounts.html",
    "phone-plan-compare": "https://www.publicmobile.ca/en/get-help/articles/overview-of-plans",
    "cashback-compare": "https://www.rakuten.ca/",
    "driver-earnings-calculator": "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/taxi-ride-sharing-drivers.html"
  };
  if (rest[0] === "tools" && official[rest[1]]) {
    html = html.replace(/https:\/\/(mybonus\.ca\/offers\/|phone\.mybonus\.ca\/|cashback\.mybonus\.ca\/|drivers\.mybonus\.ca\/)/g, official[rest[1]]);
  }
  // TFSA crawlable static table
  if (rest[0] === "tools" && rest[1] === "tfsa-room-calculator" && !html.includes("data-mb-tfsa-table")) {
    const rows = [[2009,5000],[2010,5000],[2011,5000],[2012,5000],[2013,5500],[2014,5500],[2015,10000],[2016,5500],[2017,5500],[2018,5500],[2019,6000],[2020,6000],[2021,6000],[2022,6000],[2023,6500],[2024,7000],[2025,7000],[2026,7000],[2027,7500]];
    let cum = 0;
    const trs = rows.map(([y, v]) => { cum += v; return `<tr><td>${y}</td><td>$${v.toLocaleString("en-CA")}</td><td>$${cum.toLocaleString("en-CA")}</td></tr>`; }).join("");
    const tbl = `<div data-mb-tfsa-table><h2>TFSA dollar limits by year (CRA published)</h2><table><tr><th>Year</th><th>Annual limit</th><th>Cumulative</th></tr>${trs}</table><p>2027 limit $7,500 announced by CRA on December 1, 2026. Cumulative 2009–2026: $109,000; including 2027: $116,500. Source: <a href="https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/whats-new.html" rel="noopener" target="_blank">CRA</a>.</p></div>`;
    html = html.replace("</main>", tbl + "</main>");
  }
  // tools hub search + category filter
  if (rest[0] === "tools" && rest.length === 1 && !html.includes("data-mb-toolsearch")) {
    const box = `<div data-mb-toolsearch style="margin:16px 0"><input id="mb-tool-q" type="search" placeholder="Search tools…" style="width:100%;padding:14px;font-size:1.1rem;border:2px solid #9FB3C8;border-radius:10px"><div style="margin-top:10px">${["all","home","invest","bank","phone","driver","tax","money"].map(c => `<button type="button" class="opt" style="display:inline-block;width:auto" onclick="mbToolFilter('${c}')">${c}</button>`).join(" ")}</div></div>`
      + `<script>function mbToolFilter(c){document.querySelectorAll('main .card,main li').forEach(function(e){var a=e.querySelector('a');if(!a||!/\\/tools\\//.test(a.href))return;e.style.display=(c==='all'||e.textContent.toLowerCase().includes(c))?'':'none'})}document.addEventListener('DOMContentLoaded',function(){var i=document.getElementById('mb-tool-q');if(i)i.addEventListener('input',function(){var q=i.value.toLowerCase();document.querySelectorAll('main .card,main li').forEach(function(e){var a=e.querySelector('a');if(!a||!/\\/tools\\//.test(a.href))return;e.style.display=e.textContent.toLowerCase().includes(q)?'':'none'})})});</script>`;
    html = html.replace(/(<h1[^>]*>[\s\S]*?<\/h1>)/, "$1" + box);
  }
  // FAQPage schema for EN/zh pages missing it; WebPage schema for articles/links/zh-offers
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || "MyBonus.ca";
  if (!html.includes("FAQPage") && (lang === "en" || lang === "zh-hant") && !/http-equiv="refresh"/i.test(html)) {
    const zh = lang === "zh-hant";
    const qa = zh
      ? [["MyBonus.ca 收費嗎？", "不收費。指南免費，頁面含推薦／聯盟連結並已披露，資格與發放以服務商官方條款為準。"], ["優惠條款會變嗎？", "會。申請前請在服務商官方頁確認現行條款與到期日。"]]
      : [["Does MyBonus.ca charge anything?", "No. The guides are free. Pages contain referral/affiliate links, disclosed on-page, and the provider's official terms govern eligibility and payout."], ["Can offer terms change?", "Yes. Confirm the current terms and expiry date on the provider's official page before applying."]];
    const schema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": qa.map(([q, a]) => ({ "@type": "Question", "name": q, "acceptedAnswer": { "@type": "Answer", "text": a } })) };
    html = html.replace("</head>", `<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);
  }
  if (!html.includes('"WebPage"') && !html.includes('"@type": "WebPage"') && !/http-equiv="refresh"/i.test(html)) {
    const schema = { "@context": "https://schema.org", "@type": "WebPage", "name": title, "url": "https://" + host + url.pathname, "inLanguage": lang, "isPartOf": { "@type": "WebSite", "name": "MyBonus.ca", "url": "https://mybonus.ca/" } };
    html = html.replace("</head>", `<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);
  }
  // joinbar (channels) on sites missing it
  if (!html.includes("whatsapp.com/channel") && host !== "vape.mybonus.ca" && host !== "travel.mybonus.ca") {
    const bar = `<div data-mb-joinbar style="display:flex;gap:10px;flex-wrap:wrap;margin:18px 0"><a href="https://whatsapp.com/channel/0029VbERJ55CMY0NPFo7rQ3A" style="background:#146B3A;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;padding:12px 18px;border-radius:999px;font-weight:800;text-decoration:none">WhatsApp Channel</a><a href="https://t.me/MyBonusCA" style="background:#0B2A4A;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;padding:12px 18px;border-radius:999px;font-weight:800;text-decoration:none">Telegram</a></div>`;
    html = html.replace("</main>", bar + "</main>");
  }
  return html;
}

// SEO/GEO fix 2026-12-14: meta/OG/Twitter fill, Organization/WebSite/Breadcrumb
// schema, hreflang set completion, FAQ schema from visible Q&A, single H1.
function mbSeo(url, html) {
  if (/http-equiv="refresh"/i.test(html)) return html;
  const host = url.hostname.replace(/^www\./, "");
  const parts = url.pathname.split("/").filter(Boolean);
  let lang = "en", rest = parts;
  if (MB_AUDIT_LANGS38.includes(parts[0])) { lang = parts[0]; rest = parts.slice(1); }
  const restPath = "/" + (rest.length ? rest.join("/") + "/" : "");
  const esc = s => s.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
  const strip = s => s.replace(/<script[\s\S]*?<\/script>/gi," ").replace(/<style[\s\S]*?<\/style>/gi," ").replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/\s+/g," ").trim();
  const title = strip((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1]||"MyBonus.ca");
  let desc = (html.match(/<meta[^>]+name="description"[^>]*content="([^"]*)"/i)||html.match(/<meta[^>]+content="([^"]*)"[^>]*name="description"/i)||[])[1]||"";
  if (!desc) {
    const ps = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(m=>strip(m[1])).filter(t=>t.length>=50);
    desc = (ps[0]||title).slice(0,160);
    html = html.replace("</head>", `<meta name="description" content="${esc(desc)}"></head>`);
  }
  const canon = (html.match(/<link rel="canonical" href="([^"]+)"/)||[])[1] || ("https://"+host+url.pathname);
  const ogImg = "https://tours.mybonus.ca/assets/cover-1640x924.png";
  let add = "";
  const has = re => re.test(html);
  if (!has(/property="og:title"/)) add += `<meta property="og:title" content="${esc(title)}">`;
  if (!has(/property="og:description"/)) add += `<meta property="og:description" content="${esc(desc)}">`;
  if (!has(/property="og:url"/)) add += `<meta property="og:url" content="${esc(canon)}">`;
  if (!has(/property="og:type"/)) add += `<meta property="og:type" content="website">`;
  if (!has(/property="og:image"/)) add += `<meta property="og:image" content="${ogImg}">`;
  if (!has(/property="og:site_name"/)) add += `<meta property="og:site_name" content="MyBonus.ca">`;
  if (!has(/name="twitter:card"/)) add += `<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${ogImg}">`;
  // hreflang: complete an incomplete set (e.g. only new-7 present)
  const hreCount = (html.match(/rel="alternate" hreflang=/g)||[]).length;
  const single = rest[0]==="articles" || rest[0]==="links" || rest.join("/")==="wealthsimple";
  if (hreCount>=2 && hreCount<30 && !single) {
    const langs = host==="mybonus.ca" ? MB_AUDIT_LANGS38 : MB_AUDIT_LANGS38.filter(c=>!MB_AUDIT_NEW7.includes(c));
    const href = c => "https://"+host+(c==="en"?"":"/"+c)+restPath;
    html = html.replace(/<link rel="alternate" hreflang="[^"]+" href="[^"]*">/g,"");
    add += langs.map(c=>`<link rel="alternate" hreflang="${c}" href="${href(c)}">`).join("")
      + `<link rel="alternate" hreflang="x-default" href="${href("en")}">`;
  }
  // schema graph: Organization / WebSite / BreadcrumbList when missing
  const graph = [];
  if (!html.includes('"Organization"')) graph.push({"@type":"Organization","@id":"https://mybonus.ca/#organization","name":"MyBonus.ca","url":"https://mybonus.ca/","logo":ogImg,"sameAs":["https://www.facebook.com/mybonus.ca","https://www.instagram.com/mybonus.ca/","https://www.threads.com/@mybonus.ca","https://x.com/MyBonusCanada","https://www.tiktok.com/@mybonus.ca","https://www.youtube.com/@MyBonusCA","https://www.pinterest.com/mybonusca/","https://t.me/MyBonusCA"]});
  if (!html.includes('"WebSite"')) graph.push({"@type":"WebSite","@id":"https://"+host+"/#website","name":"MyBonus.ca","url":"https://"+host+"/","inLanguage":lang,"publisher":{"@id":"https://mybonus.ca/#organization"}});
  if (!html.includes('"BreadcrumbList"') && rest.length) {
    const items=[{"@type":"ListItem","position":1,"name":"MyBonus.ca","item":"https://"+host+(lang==="en"?"":"/"+lang)+"/"}];
    let acc = lang==="en"?"":"/"+lang;
    rest.forEach((seg,i)=>{ acc += "/"+seg; items.push({"@type":"ListItem","position":i+2,"name": i===rest.length-1?title:seg.replace(/-/g," "),"item":"https://"+host+acc+"/"}); });
    graph.push({"@type":"BreadcrumbList","itemListElement":items});
  }
  if (graph.length) add += `<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@graph":graph})}</script>`;
  // FAQ schema from visible <details> Q&A when missing
  if (!html.includes("FAQPage")) {
    const qa=[...html.matchAll(/<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi)]
      .map(m=>[strip(m[1]),strip(m[2])]).filter(([q,a])=>q.length>=8&&a.length>=20).slice(0,10);
    if (qa.length>=2) add += `<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":qa.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}}))})}</script>`;
  }
  if (add) html = html.replace("</head>", add+"</head>");
  // single H1: demote extras
  let seen=false;
  html = html.replace(/<h1([\s>])/gi,(m,c)=>{ if(!seen){seen=true;return m;} return "<h2"+c; });
  if (seen) { let n=0; html = html.replace(/<\/h1>/gi,()=> (++n===1?"</h1>":"</h2>")); }
  return html;
}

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
  const mbTransformed = new HTMLRewriter()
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
    .on("body", { element(el) { el.prepend('<style data-mb-contrast>body a.btn,body .btn,body button.calc,body button.act,body .btn2,body .actions a,body a[style*="color:#fff" i],body a[style*="color: #fff" i],body a[style*="background:#0B6B4F" i],body a[style*="background: #0B6B4F" i],body a[style*="background:#146B3A" i],body a[style*="background:#B3001B" i],body a[style*="background:#7A0013" i],body a[style*="background:#0B2A4A" i]{color:#ffffff !important;-webkit-text-fill-color:#ffffff !important}body a[style*="background:#fff" i],body a[style*="background: #fff" i],body a[style*="background:#ffffff" i]{color:#7A0013 !important;-webkit-text-fill-color:#7A0013 !important}body a[style*="background:#FFD23F" i]{color:#1A1A1A !important;-webkit-text-fill-color:#1A1A1A !important}body .city-guides a[style],body .city-guides a{color:#ffffff !important;-webkit-text-fill-color:#ffffff !important}body a.btn.primary,body a.btn.light,body .btn.primary,body .btn.light,body article a.btn.secondary,body .promo a.btn.secondary{color:#7A0013 !important;-webkit-text-fill-color:#7A0013 !important}body a.btn:has(>.ico):not(.main):not(.green),body a.btn:has(>.ico):not(.main):not(.green) span:not(.ico){color:#7A0013 !important;-webkit-text-fill-color:#7A0013 !important}body .codebox a[style]:not(.btn),body .codebox a:not(.btn){color:#0B2A4A !important;-webkit-text-fill-color:#0B2A4A !important}body .amt,body .num{color:#B3001B !important;-webkit-text-fill-color:#B3001B !important}body .meta{color:#8A5A00 !important;-webkit-text-fill-color:#8A5A00 !important}body .mark{background-image:linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.45)),linear-gradient(135deg,var(--a,#7A0013),var(--b,#0B2A4A)) !important;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important}body .brand-mark{color:#B3001B !important;-webkit-text-fill-color:#B3001B !important}body:has(a.btn>.ico) .grid a.btn{color:#7A0013 !important;-webkit-text-fill-color:#7A0013 !important}body .detail-guides-links{background:#7A0013 !important}body .detail-guides-links a{color:#ffffff !important;-webkit-text-fill-color:#ffffff !important}body footer a:not(.btn){color:#ffffff !important;-webkit-text-fill-color:#ffffff !important}body:has(a.btn>.ico) footer a:not(.btn){color:#7A0013 !important;-webkit-text-fill-color:#7A0013 !important}body .pp-all a[aria-current="page"]{color:#ffffff !important;-webkit-text-fill-color:#ffffff !important}</style>' + topNav + quick, { html: true }); el.append(pill + examBtn, { html: true }); } })
    .transform(res);
  let mbHtml = await mbTransformed.text();
  const mbAudited = mbAudit(url, mbHtml);
  if (mbAudited === null) {
    return new Response("<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"robots\" content=\"noindex\"><title>404 — Page not found | MyBonus.ca</title></head><body style=\"font-family:system-ui,sans-serif;max-width:640px;margin:60px auto;padding:20px\"><h1>404 — Page not found</h1><p>This page does not exist. <a href=\"https://mybonus.ca/\">Go to MyBonus.ca</a></p></body></html>", { status: 404, headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" } });
  }
  const mbHeaders = new Headers(mbTransformed.headers);
  mbHeaders.delete("content-length");
  if (/\/(search)\/$/.test(url.pathname)) mbHeaders.set("x-robots-tag", "noindex, follow");
  return new Response(mbSeo(url, mbAudited), { status: mbTransformed.status, headers: mbHeaders });
}
