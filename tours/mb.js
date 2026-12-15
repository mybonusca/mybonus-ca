
(function(){
var L={en:{search:"Search bonuses…",all:"All categories",fav:"♥ Favourites",days:"days left",resp:"RESP grant deadline Dec 31",calc:"Calculators",respT:"RESP grant (CESG) calculator",contrib:"Your contribution ($)",catch:"Unused years to catch up",grant:"Government grant",bankT:"Bank bonus comparison",dep:"Deposit you can make ($)",driverT:"Driver earnings estimator",trips:"Trips per week",pertrip:"Average pay per trip ($)",weeks:"Weeks",earn:"Estimated earnings",sub:"Get new bonuses by email",subB:"Subscribe",deal:"Submit a deal",dealB:"Submit deal",share:"Share",articles:"Guides & articles",subNote:"Get new bonus deals by email. No spam, unsubscribe anytime.",dealNote:"Deals are reviewed before publishing.",brand:"Brand",offer:"Offer",link:"Link",details:"Details"},
"zh-hant":{search:"搜尋優惠…",all:"全部類別",fav:"♥ 我的收藏",days:"日後截止",resp:"RESP 補助截止 12 月 31 日",calc:"計算器",respT:"RESP 政府補助計算器",contrib:"你的供款 ($)",catch:"可追回的未用年數",grant:"政府補助",bankT:"銀行獎金比較",dep:"你可存入的金額 ($)",driverT:"司機收入估算",trips:"每週趟數",pertrip:"每趟平均收入 ($)",weeks:"週數",earn:"估計收入",sub:"電郵訂閱新優惠",subB:"訂閱",deal:"投稿優惠",dealB:"提交優惠",share:"分享",articles:"攻略文章",subNote:"以電郵接收新優惠。絕不濫發，可隨時取消訂閱。",dealNote:"優惠經審核後才會刊登。",brand:"商家",offer:"優惠",link:"連結",details:"詳情"},
"zh-hans":{search:"搜寻优惠…",all:"全部类别",fav:"♥ 我的收藏",days:"天后截止",resp:"RESP 补助截止 12 月 31 日",calc:"计算器",respT:"RESP 政府补助计算器",contrib:"你的供款 ($)",catch:"可追回的未用年数",grant:"政府补助",bankT:"银行奖金比较",dep:"你可存入的金额 ($)",driverT:"司机收入估算",trips:"每周趟数",pertrip:"每趟平均收入 ($)",weeks:"周数",earn:"估计收入",sub:"邮件订阅新优惠",subB:"订阅",deal:"投稿优惠",dealB:"提交优惠",share:"分享",articles:"攻略文章",subNote:"以邮件接收新优惠。绝不滥发，可随时取消订阅。",dealNote:"优惠经审核后才会刊登。",brand:"商家",offer:"优惠",link:"链接",details:"详情"},
fr:{search:"Rechercher…",all:"Toutes catégories",fav:"♥ Favoris",days:"jours restants",resp:"Date limite REEE : 31 déc.",calc:"Calculateurs",respT:"Calculateur REEE (SCEE)",contrib:"Votre cotisation ($)",catch:"Années inutilisées",grant:"Subvention",bankT:"Comparaison des bonus bancaires",dep:"Dépôt possible ($)",driverT:"Estimation revenus chauffeur",trips:"Courses par semaine",pertrip:"Gain moyen par course ($)",weeks:"Semaines",earn:"Revenus estimés",sub:"Nouveaux bonus par courriel",subB:"S'abonner",deal:"Proposer une offre",dealB:"Envoyer",share:"Partager",articles:"Guides et articles",subNote:"Recevez les nouveaux bonus par courriel. Aucun pourriel, désabonnement en tout temps.",dealNote:"Les offres sont examinées avant publication."}};
var lang=(document.documentElement.lang||"en").toLowerCase();var t=L[lang]||L.en;
// auto language (root only, once)
try{if(location.pathname==="/"&&!sessionStorage.mbLang&&!/[?&]nolang/.test(location.search)){sessionStorage.mbLang=1;var nav=(navigator.language||"en").toLowerCase();var map={"zh-tw":"zh-hant","zh-hk":"zh-hant","zh-mo":"zh-hant","zh":"zh-hans","zh-cn":"zh-hans","fil":"tl"};var code=map[nav]||nav.split("-")[0];var avail=["am","ar","bn","de","el","es","fa","fr","gu","he","hi","id","it","ja","ko","nl","pa","pl","pt","ro","ru","ta","th","tl","tr","uk","ur","vi","zh-hans","zh-hant"];if(code!=="en"&&avail.indexOf(code)>-1)location.replace("/"+code+"/");}}catch(e){}
var cards=[].slice.call(document.querySelectorAll(".card"));
var favs=[];try{favs=JSON.parse(localStorage.mbFavs||"[]")}catch(e){}
// search+filter
if(cards.length){var grid=document.querySelector(".grid")||cards[0].parentNode;var tools=document.createElement("div");tools.className="mbtools";
var cats=[];cards.forEach(function(c){if(c.dataset.cat&&cats.indexOf(c.dataset.cat)<0)cats.push(c.dataset.cat)});
tools.innerHTML='<input type="search" id="mbq" placeholder="'+t.search+'" aria-label="'+t.search+'"><select id="mbcat"><option value="">'+t.all+'</option>'+cats.map(function(c){return '<option>'+c+'</option>'}).join("")+'</select><button class="mbfav" id="mbfavonly">'+t.fav+'</button>';
grid.parentNode.insertBefore(tools,grid);var favOnly=false;
function apply(){var q=document.getElementById("mbq").value.toLowerCase(),cat=document.getElementById("mbcat").value;
cards.forEach(function(c){var ok=(!q||c.textContent.toLowerCase().indexOf(q)>-1)&&(!cat||c.dataset.cat===cat)&&(!favOnly||favs.indexOf(c.id)>-1);c.style.display=ok?"":"none"});}
document.getElementById("mbq").oninput=apply;document.getElementById("mbcat").onchange=apply;
document.getElementById("mbfavonly").onclick=function(){favOnly=!favOnly;this.classList.toggle("on",favOnly);apply()};}
// countdown + fav + share per card
var expiry={"card-wealthsimple":"2026-12-31"};
cards.forEach(function(c){var ex=c.dataset.expiry||expiry[c.id];
if(ex){var d=Math.ceil((new Date(ex+"T23:59:59")-new Date())/864e5);if(d>=0){var b=document.createElement("span");b.className="mbbadge"+(d<=30?" urgent":"");b.textContent="⏳ "+t.resp+" · "+d+" "+t.days;c.insertBefore(b,c.firstChild);}}
var fb=document.createElement("button");fb.className="mbfav"+(favs.indexOf(c.id)>-1?" on":"");fb.textContent="♥";fb.setAttribute("aria-label",t.fav);
fb.onclick=function(){var i=favs.indexOf(c.id);if(i>-1)favs.splice(i,1);else favs.push(c.id);localStorage.mbFavs=JSON.stringify(favs);fb.classList.toggle("on",i<0)};
var sh=document.createElement("a");sh.className="mbshare";sh.target="_blank";sh.rel="noopener";sh.textContent="WhatsApp "+t.share;
sh.href="https://wa.me/?text="+encodeURIComponent((c.querySelector(".brandname")?c.querySelector(".brandname").textContent.trim():"MyBonus.ca")+" — "+location.href.split("#")[0]+"#"+c.id);
c.appendChild(fb);c.appendChild(sh);});
// calculators + forms section
var wrap=document.querySelector(".wrap")||document.body;var sec=document.createElement("section");sec.className="mbsec";
var host=location.hostname;var showResp=(host==="banks.mybonus.ca");var showBank=showResp;var showDriver=(host==="drivers.mybonus.ca");var calcHtml=(showResp||showDriver)?'<h2>'+t.calc+'</h2><div class="mbcalc">':'';
sec.innerHTML=calcHtml
+(showResp?'<div><h3>'+t.respT+'</h3><label>'+t.contrib+'</label><input id="mbrc" type="number" value="2500" min="0"><label>'+t.catch+'</label><input id="mbry" type="number" value="0" min="0" max="10"><div class="mbout" id="mbrout"></div><p class="mbnote">CESG 20%, max $500/yr, catch-up one extra year at a time. General information, not financial advice.</p></div>':'')
+(showBank?'<div><h3>'+t.bankT+'</h3><label>'+t.dep+'</label><input id="mbbd" type="number" value="250" min="0"><table class="mbt" id="mbbt"></table></div>':'')
+(showDriver?'<div><h3>'+t.driverT+'</h3><label>'+t.trips+'</label><input id="mbdt" type="number" value="40"><label>'+t.pertrip+'</label><input id="mbdp" type="number" value="18"><label>'+t.weeks+'</label><input id="mbdw" type="number" value="4"><div class="mbout" id="mbdout"></div><p class="mbnote">Estimate only, before expenses/tax. New Uber drivers: $300 after first 10 trips in 28 days (code arbfk9d).</p></div>':'')+((showResp||showDriver)?'</div>':'')
+'<h2>'+t.sub+'</h2><form class="mbform" action="https://73dd2a14.sibforms.com/serve/MUIFALqNK7x8_TqDv1R7iO54CSudBS4Wnz0twqTvUgIpFKVPcASFT0wNCRDntwfkuZpJ9eChywl9vCdPUjmtn0_dmkQfRXXJ7vlrQysnlebxtZ_IpMOpdhlOPP3rUkGLKZi6CjBZPywwhaDp9kLBc9MX5n4MJdC-I8XGkfP8CtPGA_VTWJjLV_nJcX_JUEnC7qmkNQ2SLoZ0Uvll7w==" method="post" target="_blank"><input type="email" name="EMAIL" required placeholder="you@example.com"><input type="hidden" name="locale" value="en"><input type="text" name="email_address_check" value="" style="display:none"><input type="hidden" name="html_type" value="simple"><button class="btn" type="submit">'+t.subB+'</button><span class="mbnote">'+t.subNote+'</span></form>'
+'<h2>'+t.deal+'</h2><form class="mbform" action="mailto:paylung@gmail.com?subject=MyBonus%20deal%20submission" method="post" enctype="text/plain"><input name="brand" required placeholder="'+(t.brand||"Brand")+'"><input name="offer" required placeholder="'+(t.offer||"Offer")+'"><input name="link" placeholder="'+(t.link||"Link")+'"><textarea name="details" placeholder="'+(t.details||"Details")+'"></textarea><button class="btn" type="submit">'+t.dealB+'</button><span class="mbnote">'+t.dealNote+'</span></form>'
+'<h2>'+t.articles+'</h2><p><a href="https://mybonus.ca/articles/">MyBonus.ca '+t.articles+' →</a></p>';
wrap.appendChild(sec);
function resp(){var c=+document.getElementById("mbrc").value||0,y=Math.min(+document.getElementById("mbry").value||0,1);var g=Math.min(c*0.2,500*(1+y));document.getElementById("mbrout").textContent=t.grant+": $"+g.toLocaleString();}
var banks=[["Simplii","$50",100],["Tangerine","$50",250],["EQ Bank","$50",100],["Wealthsimple","$25",100],["Neo Financial","$25 pts",0],["KOHO","3 mo free",20],["Wise","Fee-free transfer",0]];
function bank(){var d=+document.getElementById("mbbd").value||0;document.getElementById("mbbt").innerHTML=banks.map(function(b){return "<tr"+(d>=b[2]?"":' style="opacity:.45"')+"><td>"+b[0]+"</td><td>"+b[1]+"</td><td>$"+b[2]+"+</td></tr>"}).join("");}
function drv(){var v=(+document.getElementById("mbdt").value||0)*(+document.getElementById("mbdp").value||0)*(+document.getElementById("mbdw").value||0);document.getElementById("mbdout").textContent=t.earn+": $"+v.toLocaleString();}
if(showResp){["mbrc","mbry"].forEach(function(i){document.getElementById(i).oninput=resp});resp();}if(showBank){document.getElementById("mbbd").oninput=bank;bank();}
if(showDriver){["mbdt","mbdp","mbdw"].forEach(function(i){document.getElementById(i).oninput=drv});drv();}
})();
