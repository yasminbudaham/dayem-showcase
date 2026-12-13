/* Zabayen - Min Al Dhafra | زباين - من الظفرة
   Keeps Al Dhafra home and family businesses connected to their buyers all year.
   Buyers scan the QR card at the stall, save the business (with a free account), and order again later.
   One-page web app: works by double-clicking index.html, on GitHub Pages, and on phones.
   Data is saved in the browser (localStorage) of the device being used. The next step is a shared online database. */

/* ---------- storage ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return (store.mem || {})[k] || d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { store.mem = store.mem || {}; store.mem[k] = v; } }
};
/* which device: phone, tablet (iPad included) or desktop, so each screen fits */
const DEV = (() => { const touch = (window.matchMedia && matchMedia("(pointer:coarse)").matches) || navigator.maxTouchPoints > 1; const w = Math.min(screen.width, screen.height); return touch ? (w < 600 ? "phone" : "tablet") : "desktop"; })();
document.documentElement.classList.add("dev-" + DEV);
/* tapping the logo plays the opening screen again, then shows the home page */
function replayLoader() {
  if (window.__ld) { const d = document.createElement("div"); d.innerHTML = window.__ld; const l = d.firstElementChild; l.classList.remove("out"); document.body.appendChild(l);
    setTimeout(() => { l.classList.add("out"); setTimeout(() => l.remove(), 600); }, 1500); }
  if (location.hash && location.hash !== "#/") location.hash = "#/"; else render();
  return false;
}
const S = { lang: store.get("dy_lang", "en"), session: store.get("dy_session", null), tab: "orders", atab: "users", cat: "all", cart: {}, period: "month", view: "owner" };
let DB = store.get("dy_db4", null);
function save() { try { store.set("dy_db4", DB); } catch (e) { toast("⚠️", t("Storage is full. Use smaller photos.", "المساحة ممتلئة. استخدم صوراً أصغر.")); } }
/* small SHA-256 so passwords are never saved as plain text */
function sha256(s) {
  const K = [], H = []; let n = 2, c = 0;
  const isP = x => { for (let f = 2; f * f <= x; f++) if (x % f === 0) return false; return true; };
  const fr = x => ((x - Math.floor(x)) * 4294967296) | 0;
  while (c < 64) { if (isP(n)) { if (c < 8) H[c] = fr(Math.pow(n, 1 / 2)); K[c++] = fr(Math.pow(n, 1 / 3)); } n++; }
  const b = unescape(encodeURIComponent(s)), w = [], l = b.length * 8;
  for (let i = 0; i < b.length; i++) w[i >> 2] |= b.charCodeAt(i) << (24 - (i % 4) * 8);
  w[l >> 5] |= 0x80 << (24 - l % 32); w[(((l + 64) >> 9) << 4) + 15] = l;
  const r = (x, y) => (x >>> y) | (x << (32 - y));
  for (let j = 0; j < w.length; j += 16) {
    const W = Array.from({ length: 16 }, (_, k) => w[j + k] | 0); let [A, B, C, D, E, F, G, Hh] = H;
    for (let i = 0; i < 64; i++) {
      if (i >= 16) { const s0 = r(W[i - 15], 7) ^ r(W[i - 15], 18) ^ (W[i - 15] >>> 3), s1 = r(W[i - 2], 17) ^ r(W[i - 2], 19) ^ (W[i - 2] >>> 10); W[i] = (W[i - 16] + s0 + W[i - 7] + s1) | 0; }
      const t1 = (Hh + (r(E, 6) ^ r(E, 11) ^ r(E, 25)) + ((E & F) ^ (~E & G)) + K[i] + W[i]) | 0, t2 = ((r(A, 2) ^ r(A, 13) ^ r(A, 22)) + ((A & B) ^ (A & C) ^ (B & C))) | 0;
      Hh = G; G = F; F = E; E = (D + t1) | 0; D = C; C = B; B = A; A = (t1 + t2) | 0;
    }
    [A, B, C, D, E, F, G, Hh].forEach((v, i) => H[i] = (H[i] + v) | 0);
  }
  return H.map(v => ("00000000" + (v >>> 0).toString(16)).slice(-8)).join("");
}
const hashPw = (u, p) => sha256("dayem:" + u.toLowerCase() + ":" + p);

/* ---------- demo data ---------- */
const DAY = 86400e3, NOW = () => Date.now(), iso = ms => new Date(ms).toISOString();
function mkUser(a) {
  return { name: a.name, username: a.username, hash: hashPw(a.username, a.password), kind: a.kind, roles: a.roles || [a.kind], biz: a.biz || [], position: a.position || "",
    mobile: a.mobile || "", dob: a.dob || "", dobOk: !!a.dob, contact: a.contact || "whatsapp", status: "active", createdAt: iso(NOW() - 60 * DAY), demo: true };
}
function seed() {
  DB = { oseq: 1000, businesses: [], orders: [], users: [], saves: [], events: [], festivals: seedFestivals() };
  ZABAYEN.businesses.forEach(b => DB.businesses.push({ id: b.id, owner: b.owner, en: b.en, ar: b.ar, cat: b.cat, area: b.area, whatsapp: b.whatsapp, socials: (b.socials || []).slice(),
    address: b.address, addressAr: b.addressAr, map: b.map, storyEn: b.storyEn, storyAr: b.storyAr, approved: true, example: true, createdAt: iso(NOW() - 400 * DAY),
    bank: b.id === "umsaeed" ? { name: "Um Saeed Dates", iban: "AE07 0331 2345 6789 0123 456", bank: "Example Bank" } : null,
    loyalty: { every: 5, gift: { en: "a free gift box", ar: "علبة هدية مجانية" } },
    products: b.products.map((x, i) => ({ id: b.id + "-" + i, en: x[0], ar: x[1], price: x[2], icon: x[3], desc: "", photos: [], available: true,
      discount: x[4] ? { pct: x[4].pct, firstN: x[4].firstN || 0, used: x[4].firstN ? 3 : 0 } : null })) }));
  DB.users = ZABAYEN.demoAccounts.map(mkUser);
  // example customers and saves over the last year, so the reports have something to show
  const buyers = [["Fatima Al Mansoori", "0501111111", "fatima", "1994-12-20"], ["Hamad Al Mazrouei", "0502222222", "", ""], ["Noura Al Hameli", "0503333333", "", "1990-01-05"], ["Khalid Al Rumaithi", "0504444444", "", ""], ["Mariam Al Dhaheri", "0505555555", "", ""], ["Salama Al Qubaisi", "0506666666", "", "1988-12-28"], ["Ahmed Al Marar", "0507777777", "", ""]];
  let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  DB.businesses.forEach((b, bi) => {
    const n = [70, 54, 30, 41, 22, 18][bi] || 20;
    for (let i = 0; i < n; i++) DB.saves.push({ user: "buyer" + Math.floor(rnd() * 900), biz: b.id, at: iso(NOW() - Math.pow(rnd(), 1.6) * 360 * DAY) });
    const orders = [16, 12, 6, 9, 5, 4][bi] || 4;
    for (let i = 0; i < orders; i++) {
      const by = buyers[Math.floor(rnd() * (bi === 0 ? 4 : 7))], ago = Math.pow(rnd(), 1.3) * 330 + 0.2;
      const items = b.products.slice(0, 1 + Math.floor(rnd() * 2)).map(p => ({ id: p.id, q: 1 + Math.floor(rnd() * 2) }));
      const o = makeOrder(b, items, { name: by[0], mobile: by[1], username: by[2], method: rnd() > .45 ? "delivery" : "pickup", contactVia: "whatsapp", emirate: "Abu Dhabi (Al Dhafra)", area: "Madinat Zayed", address: "Villa 12, street 4", note: "" }, iso(NOW() - ago * DAY), true);
      const st = ago > 3 ? "done" : ["sent", "confirmed", "ready"][Math.floor(rnd() * 3)], seq = ["sent", "confirmed", "ready", "done"];
      for (let k = 1; k <= seq.indexOf(st); k++) { o.status = seq[k]; o.history.push({ status: seq[k], at: iso(new Date(o.createdAt).getTime() + k * 4 * 3600e3) }); }
    }
  });
  // a loyal registered buyer (Fatima): 5 orders at Um Saeed (loyalty gift due) and a birthday soon
  const um = DB.businesses.find(b => b.id === "umsaeed");
  [200, 140, 90, 45, 9].forEach(d => { const o = makeOrder(um, [{ id: um.products[0].id, q: 2 }], { name: "Fatima Al Mansoori", mobile: "0501111111", username: "fatima", method: "delivery", contactVia: "whatsapp", emirate: "Abu Dhabi (Al Dhafra)", area: "Madinat Zayed", address: "Villa 8, street 2" }, iso(NOW() - d * DAY), true);
    ["confirmed", "ready", "done"].forEach((s, k) => { o.status = s; o.history.push({ status: s, at: iso(new Date(o.createdAt).getTime() + (k + 1) * 4 * 3600e3) }); }); });
  DB.saves.push({ user: "fatima", biz: "umsaeed", at: iso(NOW() - 40 * DAY) }, { user: "fatima", biz: "luqaimat", at: iso(NOW() - 12 * DAY) });
  DB.events = ZABAYEN.events.map((e, i) => { const n = new Date(), s = e.day != null ? new Date(n.getFullYear(), n.getMonth(), n.getDate() + e.day + (e.day === 0 && n.getHours() >= e.hour ? 1 : 0), e.hour).getTime() : NOW() + e.start * 3600e3;
    return { id: "ev" + i, biz: e.biz, fest: e.fest || "", en: e.en, ar: e.ar, where: e.where, whereAr: e.whereAr, start: iso(s), end: iso(s + e.hours * 3600e3) }; });
  save();
}
function lineFor(p, q, b) { // price after discount for this order
  const d = p.discount; let off = 0;
  if (d && d.pct && (!d.firstN || d.used < d.firstN)) off = Math.round(p.price * d.pct) / 100;
  return { id: p.id, en: p.en, ar: p.ar, icon: p.icon, price: p.price, off, q };
}
function makeOrder(b, items, info, at, quiet) {
  const lines = items.filter(x => x.q > 0).map(x => lineFor(b.products.find(y => y.id === x.id), x.q, b));
  const sub = lines.reduce((a, x) => a + x.price * x.q, 0), disc = lines.reduce((a, x) => a + x.off * x.q, 0);
  const o = { code: "ZB-" + (++DB.oseq), biz: b.id, items: lines, subtotal: sub, discount: +disc.toFixed(2), total: +(sub - disc).toFixed(2),
    name: (info.name || "").slice(0, 60), mobile: (info.mobile || "").slice(0, 20), username: info.username || "", method: info.method || "pickup",
    contactVia: info.contactVia || "whatsapp", emirate: info.emirate || "", area: info.area || "", address: (info.address || "").slice(0, 200), locShare: info.locShare || "", note: (info.note || "").slice(0, 300),
    createdAt: at || iso(NOW()), status: "sent", history: [{ status: "sent", at: at || iso(NOW()) }] };
  if (!quiet) lines.forEach(l => { const p = b.products.find(y => y.id === l.id); if (l.off && p.discount && p.discount.firstN) p.discount.used++; });
  DB.orders.push(o); return o;
}

/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const t = (en, ar) => S.lang === "ar" ? ar : en;
const L = o => o ? (S.lang === "ar" ? (o.ar || o.en) : o.en) : "";
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const biz = id => DB.businesses.find(p => p.id === id);
const cat = id => ZABAYEN.categories[id] || ZABAYEN.categories.food;
const area = id => ZABAYEN.areas[id] || { en: id, ar: id };
const story = p => S.lang === "ar" ? (p.storyAr || p.storyEn) : (p.storyEn || p.storyAr);
const bname = p => S.lang === "ar" ? (p.ar || p.en) : (p.en || p.ar);
const aed = n => `${(+n).toFixed(n % 1 ? 2 : 0)} ${t("AED", "درهم")}`;
const stColor = s => ({ sent: "#2b6cb0", confirmed: "#6B3E26", ready: "#C8902E", done: "#3d8b3d" }[s]);
const stName = s => L(ZABAYEN.status.find(x => x.id === s));
const badge = s => `<span class="badge" style="background:${stColor(s)}">${esc(stName(s))}</span>`;
function when(d) {
  const m = Math.round((NOW() - new Date(d)) / 60000);
  if (m < 1) return t("just now", "الآن"); if (m < 60) return t(`${m} min ago`, `قبل ${m} دقيقة`);
  const h = Math.round(m / 60); if (h < 24) return t(`${h} h ago`, `قبل ${h} ساعة`);
  const dd = Math.round(h / 24); return t(`${dd} days ago`, `قبل ${dd} يوم`);
}
const fdate = d => new Date(d).toLocaleDateString(S.lang === "ar" ? "ar-AE" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
const ftime = d => new Date(d).toLocaleString(S.lang === "ar" ? "ar-AE" : "en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit" });
function toast(title, body) {
  const d = document.createElement("div"); d.className = "toast";
  d.innerHTML = `<img src="assets/app-icon-64.png" alt=""><div><b>${esc(title)}</b><span>${esc(body || "")}</span></div>`;
  $("toasts").prepend(d); setTimeout(() => d.remove(), 5000);
}
function modal(html) { $("layer").innerHTML = `<div class="modal" onclick="if(event.target===this)closeModal()"><div class="box">${html}</div></div>`; }
function closeModal() { $("layer").innerHTML = ""; }
function setLang(l) { S.lang = l; store.set("dy_lang", l); render(); }
function siteBase() { if (location.protocol === "file:") return "https://yasminbudaham.github.io/zabayen-showcase/"; return location.origin + location.pathname; }
const shopLink = id => siteBase().replace(/#.*$/, "") + "#/p/" + id;
function qrSVG(text) { try { const q = qrcode(0, "M"); q.addData(text); q.make(); return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); } catch (e) { return `<p class="note">QR</p>`; } }
function compress(file, max = 700) {
  return new Promise((res, rej) => { const img = new Image(); img.onload = () => { const s = Math.min(1, max / Math.max(img.width, img.height)); const c = document.createElement("canvas");
    c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", .72)); URL.revokeObjectURL(img.src); };
    img.onerror = rej; img.src = URL.createObjectURL(file); });
}
function me() { const u = S.session && DB.users.find(u => u.username === S.session.username); return u && u.status === "active" ? u : null; }
const role = () => S.session && me() ? S.session.role : null;
const isBuyer = () => role() === "buyer";
const myBiz = () => { const u = me(); if (!u) return null; const ids = u.biz || []; if (!ids.includes(S.bizSel)) S.bizSel = ids[0]; return biz(S.bizSel); };
const savedBy = u => DB.saves.filter(s => s.user === u).map(s => s.biz);
function toggleSave(id) {
  if (!isBuyer()) { S.loginKind = "buyer"; S.showRegister = true; location.hash = "#/login"; return toast("❤️", t("Create a free buyer account to save businesses.", "أنشئ حساب مشتري مجاني لحفظ المشاريع.")); }
  const u = me().username, i = DB.saves.findIndex(s => s.user === u && s.biz === id);
  if (i >= 0) DB.saves.splice(i, 1); else DB.saves.push({ user: u, biz: id, at: iso(NOW()) });
  save(); toast("❤️", i >= 0 ? t("Removed from My businesses", "أزيل من مشاريعي") : t("Saved in My businesses", "حُفظ في مشاريعي")); render();
}
function customers(bid) { // one row per buyer (by mobile)
  const m = {};
  DB.orders.filter(o => o.biz === bid).forEach(o => { const k = o.mobile || o.name; const c = m[k] = m[k] || { name: o.name, mobile: o.mobile, username: o.username, orders: 0, spent: 0, delivered: 0, last: o.createdAt, first: o.createdAt };
    c.orders++; c.spent += o.total; if (o.status === "done") c.delivered++; if (o.createdAt > c.last) c.last = o.createdAt; if (o.createdAt < c.first) c.first = o.createdAt; if (o.username) c.username = o.username; });
  return Object.values(m).map(c => { const u = c.username && DB.users.find(x => x.username === c.username); c.dob = u && u.dobOk ? u.dob : ""; c.registered = !!u; return c; }).sort((a, b) => b.orders - a.orders);
}
function daysToBirthday(dob) { if (!dob) return 999; const n = new Date(), d = new Date(dob); let b = new Date(n.getFullYear(), d.getMonth(), d.getDate()); if (b < new Date(n.toDateString())) b.setFullYear(n.getFullYear() + 1); return Math.round((b - new Date(n.toDateString())) / DAY); }

/* ---------- router and navigation ---------- */
function route() { const h = location.hash.replace(/^#\/?/, ""); const [path] = h.split("?"); const parts = path.split("/").filter(Boolean); return { page: parts[0] || "home", arg: parts[1] }; }
const ROLES = {
  buyer:   { ic: "🛍️", i: "bag", en: "Buyer", ar: "مشتري", d: ["Save your favourite businesses, order again in one tap and get birthday and loyalty gifts. Free.", "احفظ مشاريعك المفضلة واطلب مرة ثانية بضغطة، واحصل على هدايا الولاء وعيد الميلاد. مجاناً."] },
  owner:   { ic: "🧺", i: "store", en: "Business owner", ar: "صاحب مشروع", d: ["Your shop, orders, customers, reports and QR cards in one place.", "متجرك وطلباتك وزبائنك وتقاريرك وبطاقات QR في مكان واحد."] },
  manager: { ic: "🤝", i: "users", en: "Business manager", ar: "مدير حساب مشروع", d: ["Runs the account for a business owner (family member, staff or team). The owner or an admin approves you.", "يدير الحساب نيابة عن صاحب المشروع (فرد من العائلة أو موظف أو فريق). يوافق عليك صاحب المشروع أو المشرف."] },
  organiser: { ic: "🎪", i: "calendar", en: "Festival organiser", ar: "منظم مهرجان", d: ["Add your festival or market with dates, place and map, and accept home businesses that ask to join. An admin approves organisers.", "أضف مهرجانك أو سوقك بالتواريخ والمكان والخريطة، واقبل المشاريع المنزلية التي تطلب الانضمام. المشرف يوافق على المنظمين."] },
  admin:   { ic: "🎛️", i: "control", en: "Admin", ar: "مشرف", d: ["Zabayen team: approves businesses and gives access. Another admin approves new admins.", "فريق زباين: يوافق على المشاريع ويعطي الصلاحيات. مشرف آخر يوافق على المشرفين الجدد."] }
};
function nav(active) {
  const r = role();
  const items = !r ? [["home", "home", "Home", "الرئيسية"], ["festivals", "calendar", "Festivals", "المهرجانات"], ["order", "search", "Track order", "تتبع الطلب"], ["login", "login", "Sign in", "الدخول"]]
    : r === "buyer" ? [["home", "home", "Home", "الرئيسية"], ["festivals", "calendar", "Festivals", "المهرجانات"], ["saved", "heart", "My businesses", "مشاريعي"], ["myorders", "receipt", "My orders", "طلباتي"], ["profile", "user", "Profile", "حسابي"]]
    : r === "admin" ? [["admin", "control", "Control room", "غرفة التحكم"], ["festivals", "calendar", "Festivals", "المهرجانات"], ["home", "home", "Site", "الموقع"], ["profile", "user", "Profile", "حسابي"]]
    : r === "organiser" ? [["fest", "calendar", "My festivals", "مهرجاناتي"], ["festivals", "map", "All festivals", "كل المهرجانات"], ["home", "home", "Site", "الموقع"], ["profile", "user", "Profile", "حسابي"]]
    : [["biz", "store", "My business", "مشروعي"], ["customers", "users", "Customers", "الزبائن"], ["reports", "chart", "Reports", "التقارير"], ["festivals", "calendar", "Festivals", "المهرجانات"], ["profile", "user", "Profile", "حسابي"]];
  const link = ([k, i, en, ar]) => `<a href="#/${k === "home" ? "" : k}" class="${active === k ? "on" : ""}" ${active === k ? 'aria-current="page"' : ""}>${ic(i)}<span>${t(en, ar)}</span></a>`;
  $("navlinks").innerHTML = items.map(link).join("");
  $("tools").innerHTML = `<button class="langbtn" onclick="setLang('${S.lang === "ar" ? "en" : "ar"}')" aria-label="${S.lang === "ar" ? "English" : "العربية"}">${ic("globe")}<span lang="${S.lang === "ar" ? "en" : "ar"}">${S.lang === "ar" ? "English" : "عربي"}</span></button>` +
    (r ? `<button class="iconbtn" onclick="logout()" title="${t("Log out", "خروج")}" aria-label="${t("Log out", "خروج")}">${ic("logout")}</button>` : "");
  $("bnav").innerHTML = items.slice(0, 5).map(link).join("");
}
function render() {
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === "ar" ? "rtl" : "ltr";
  const r = route(); nav(r.page); document.body.dataset.page = r.page;
  $("main").innerHTML = (VIEWS[r.page] || VIEWS.home)(r); countUp();
  $("foot").innerHTML = `<div class="fline"><b>Zabayen | زباين</b><span aria-hidden="true">·</span><a href="#/privacy">${t("Privacy", "الخصوصية")}</a><span aria-hidden="true">·</span><a href="https://github.com/yasminbudaham/zabayen-showcase" target="_blank" rel="noopener">GitHub</a></div>
    <div class="fline small">${t("Tatweer Hackathon Edition 2 · Track 2: Community · Al Dhafra · Made by Yasmin Budaham", "هاكاثون تطوير، النسخة الثانية · المسار الثاني: المجتمع · الظفرة · إعداد ياسمين بودهام")}</div>`;
}
window.addEventListener("hashchange", () => { render(); window.scrollTo({ top: 0 }); document.body.classList.remove("scrolled"); });
window.addEventListener("scroll", () => document.body.classList.toggle("scrolled", scrollY > 40), { passive: true });
function setTopH() { const h = document.querySelector(".top"); if (h) document.documentElement.style.setProperty("--toph", h.offsetHeight + "px"); }
window.addEventListener("resize", setTopH); window.addEventListener("load", setTopH);
function countUp() {
  document.querySelectorAll("[data-count]").forEach(el => { const n = +el.dataset.count, t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / 900); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); });
}
/* social media: each business can add as many links as it has */
const SOCIAL = { instagram: ["Instagram", "انستغرام", "instagram"], tiktok: ["TikTok", "تيك توك", "tiktok"], snapchat: ["Snapchat", "سناب شات", "snapchat"], x: ["X", "إكس", "xsocial"], facebook: ["Facebook", "فيسبوك", "facebook"], youtube: ["YouTube", "يوتيوب", "youtube"], website: ["Website", "الموقع الإلكتروني", "globe"], other: ["Other link", "رابط آخر", "link"] };
const SOCIAL_BASE = { instagram: "https://instagram.com/", tiktok: "https://www.tiktok.com/@", snapchat: "https://www.snapchat.com/add/", x: "https://x.com/", facebook: "https://facebook.com/", youtube: "https://www.youtube.com/@" };
function socialUrl(type, v) { v = (v || "").trim(); if (!v) return ""; if (/^https?:\/\//i.test(v)) return v; if (/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(v) && !SOCIAL_BASE[type]) return "https://" + v; return (SOCIAL_BASE[type] || "https://") + v.replace(/^@/, ""); }
function socialLabel(x) { const u = x.url.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, ""); const h = u.split("/").filter(Boolean).pop() || u; return SOCIAL_BASE[x.type] ? "@" + h.replace(/^@/, "") : u; }
const socials = p => (p.socials || []).concat(p.instagram ? [{ type: "instagram", url: socialUrl("instagram", p.instagram) }] : []).filter(x => x.url);
window.addEventListener("storage", e => { if (e.key === "dy_db4") { DB = store.get("dy_db4", DB); render(); } });
const exampleNote = () => `<div class="examplenote">🧪 ${t("Example businesses for the prototype. Real Al Dhafra home businesses will be added soon.", "مشاريع تجريبية للنموذج الأولي. ستُضاف مشاريع منزلية حقيقية من الظفرة قريباً.")}</div>`;
function thumb(p, big) { return p.photos && p.photos.length ? `<img class="pimg${big ? " big" : ""}" src="${p.photos[0]}" alt="">` : `<span class="picon${big ? " big" : ""}">${p.icon}</span>`; }
function priceHTML(p) {
  const d = p.discount, left = d && d.firstN ? d.firstN - d.used : null;
  if (!d || !d.pct || left === 0) return `<b>${aed(p.price)}</b>`;
  const after = p.price - Math.round(p.price * d.pct) / 100;
  return `<s class="note">${aed(p.price)}</s> <b class="sale">${aed(after)}</b> <span class="disc">-${d.pct}%</span>${left != null ? `<div class="left">⏳ ${t(`Order now: only ${left} of ${d.firstN} discounts left`, `اطلب الآن: باقي ${left} من ${d.firstN} خصومات فقط`)}</div>` : ""}`;
}
function bizCard(p) {
  const sv = isBuyer() && savedBy(me().username).includes(p.id);
  return `<div class="place bizcard"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:34px">${cat(p.cat).icon}</span><div style="flex:1"><b>${esc(bname(p))}</b><span>${esc(L(cat(p.cat)))} · ${esc(L(area(p.area)))}</span></div>${p.example ? `<span class="extag">${t("example", "تجريبي")}</span>` : ""}</div>
    <div style="display:flex;gap:8px;margin-top:10px"><a class="btn sm" href="#/p/${p.id}">${t("Open shop", "افتح المتجر")}</a>${isBuyer() ? `<button class="btn sm ghost" onclick="toggleSave('${p.id}')">${ic("heart", sv ? "fill" : "")} ${sv ? t("Saved", "محفوظ") : t("Save", "حفظ")}</button>` : ""}</div></div>`;
}
function orderItem(o, actions, showBuyer) {
  const p = biz(o.biz);
  return `<div class="item"><div class="row" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>${cat(p.cat).icon} ${esc(bname(p))}</b><span style="margin-inline-start:auto">${badge(o.status)}</span></div>
    <div class="meta">${esc(o.code)} · ${when(o.createdAt)} · ${o.method === "delivery" ? "🚚 " + t("Delivery", "توصيل") : "🙋 " + t("Pickup", "استلام")}${showBuyer ? ` · ${ic("user")} ${esc(o.name)} · ${esc(o.mobile)} · ${esc({ whatsapp: "WhatsApp", call: t("Call", "اتصال"), sms: "SMS" }[o.contactVia] || "")}` : ""}</div>
    <div>${o.items.map(x => `${x.icon} ${esc(L(x))} × ${x.q}`).join(" · ")} · <b>${aed(o.total)}</b>${o.discount ? ` <span class="note">(${t("saved", "وفّر")} ${aed(o.discount)})</span>` : ""}</div>
    ${showBuyer && o.method === "delivery" && o.address ? `<div class="meta">${ic("pin")} ${esc(o.emirate)} · ${esc(o.area)} · ${esc(o.address)}</div>` : ""}${showBuyer && o.locShare ? `<div class="meta">🧭 ${esc(o.locShare)}</div>` : ""}${o.note ? `<div class="meta">📝 ${esc(o.note)}</div>` : ""}${actions || ""}</div>`;
}

/* ---------- views ---------- */
const VIEWS = {
  home() {
    const list = DB.businesses.filter(p => p.approved && (S.cat === "all" || p.cat === S.cat));
    const repeat = DB.businesses.reduce((a, b) => a + customers(b.id).filter(c => c.orders > 1).length, 0);
    const step = (n, i, en, ar, den, dar, go) => `<button class="step" onclick="${go}"><span class="sn">${n}</span><span class="sic">${ic(i)}</span><b>${t(en, ar)}</b><span class="sd">${t(den, dar)}</span><span class="sgo">${ic("arrow")}</span></button>`;
    const kpi = (n, i, en, ar, go) => `<button class="kpi click" onclick="${go}"><span class="kic">${ic(i)}</span><b data-count="${n}">${n}</b><span>${t(en, ar)}</span><small>${t("View", "عرض")} ${ic("arrow")}</small></button>`;
    return `<section class="hero"><div class="herotxt"><h1>${t("Met them at the festival? Keep them all year.", "عرفتهم في المهرجان؟ خلّهم معك طول السنة.")}</h1>
      <p>${t("Scan the Zabayen QR card at a home-business stall, open the shop, and order again any time after the festival ends. No app needed. Save your favourites with a free account.", "امسح بطاقة زباين في بسطة المشروع المنزلي، افتح المتجر، واطلب مرة ثانية متى ما تبي بعد نهاية المهرجان. بدون تطبيق. واحفظ مشاريعك المفضلة بحساب مجاني.")}</p>
      <div class="herobtns"><a class="btn green" href="#shops" onclick="document.getElementById('shops').scrollIntoView({behavior:'smooth'});return false">${ic("store")} ${t("Browse businesses", "تصفح المشاريع")}</a> <a class="btn ghost" href="#/festivals">${ic("calendar")} ${t("Festivals and markets", "المهرجانات والأسواق")}</a></div></div>
      <img src="assets/logo-full.png" alt="Zabayen - Min Al Dhafra | زباين - من الظفرة">
      <button class="scrollhint" onclick="document.getElementById('how').scrollIntoView({behavior:'smooth'})" aria-label="${t("See how it works", "شاهد كيف يعمل")}"><span>${t("How it works", "كيف يعمل")}</span>${ic("down")}</button></section>
    <h2 class="sect" id="how">${t("How it works", "كيف يعمل")}</h2>
    <div class="steps">
      ${step(1, "scan", "Scan", "امسح", "the QR card at the stall", "بطاقة QR في البسطة", "howScan()")}
      ${step(2, "heart", "Save", "احفظ", "the business in your free account", "المشروع في حسابك المجاني", "howSave()")}
      ${step(3, "repeat", "Order again", "اطلب مرة ثانية", "any time, all year", "أي وقت طول السنة", "howOrder()")}
      ${step(4, "truck", "Receive", "استلم", "pickup or delivery", "استلام أو توصيل", "howReceive()")}</div>
    <div class="kpis home">${kpi(DB.businesses.filter(p => p.approved).length, "store", "home businesses", "مشاريع منزلية", "document.getElementById('shops').scrollIntoView({behavior:'smooth'})")}${kpi(DB.saves.length, "heart", "times saved by buyers", "مرة حفظها المشترون", "topList('saves')")}${kpi(DB.orders.length, "bag", "orders", "طلبات", "topList('orders')")}${kpi(repeat, "repeat", "buyers who came back", "مشترين رجعوا يطلبون", "topList('repeat')")}</div>
    ${festHome()}
    ${role() ? "" : `<div class="joincard"><span class="jic">${ic("heart")}</span><div><b>${t("Keep your favourite home businesses in one place", "خلّ مشاريعك المنزلية المفضلة في مكان واحد")}</b><p>${t("Join Zabayen for free to save businesses, order again in one tap and get loyalty and birthday gifts. You can still order without an account.", "سجّل في زباين مجاناً لتحفظ المشاريع وتطلب مرة ثانية بضغطة وتحصل على هدايا الولاء وعيد الميلاد. ويمكنك الطلب بدون حساب.")}</p></div>
      <div class="jbtns"><a class="btn green sm" href="#/login" onclick="S.loginKind='buyer';S.showRegister=true">${t("Join free", "سجّل مجاناً")}</a><a class="btn ghost sm" href="#/login" onclick="S.loginKind='buyer';S.showRegister=false">${t("Sign in", "الدخول")}</a></div></div>`}
    <div class="card" id="shops"><h2>${ic("store")} ${t("Home businesses", "المشاريع المنزلية")}</h2>${exampleNote()}
      <div class="tabs">${[["all", "", "All", "الكل"]].concat(Object.entries(ZABAYEN.categories).map(([k, v]) => [k, v.icon, v.en, v.ar])).map(([k, i, en, ar]) => `<button class="tab ${S.cat === k ? "on" : ""}" onclick="S.cat='${k}';keepCart()">${i ? i + " " : ""}${t(en, ar)}</button>`).join("")}</div>
      <div class="places">${list.map(bizCard).join("") || `<p class="note">-</p>`}</div>
      ${role() ? "" : `<p class="note" style="text-align:center">${t("Have a home business?", "عندك مشروع منزلي؟")} <a href="#/login" onclick="S.loginKind='owner';S.showRegister=true">${t("Register it for free", "سجّله مجاناً")}</a></p>`}</div>`;
  },

  p(r) {
    const p = biz(r.arg); if (!p || (!p.approved && !(me() && (me().biz || []).includes(p.id)))) return `<div class="card"><p>${t("This shop is not available yet.", "هذا المتجر غير متاح بعد.")}</p></div>`;
    if (S.cartFor !== p.id) { S.cart = {}; S.cartFor = p.id; S.method = ""; }
    const u = me(), owns = u && (u.biz || []).includes(p.id) && ["owner", "manager"].includes(role());
    const asOwner = owns && S.view === "owner";
    const sv = isBuyer() && savedBy(u.username).includes(p.id);
    const lines = p.products.filter(x => x.available).map(x => lineFor(x, S.cart[x.id] || 0));
    const sub = lines.reduce((a, x) => a + x.price * x.q, 0), disc = lines.reduce((a, x) => a + x.off * x.q, 0);
    const mine = isBuyer() ? DB.orders.filter(o => o.biz === p.id && o.username === u.username).pop() : null;
    const top = `${owns ? `<div class="viewas">${t("See my shop as", "اعرض متجري كـ")}: <button class="${asOwner ? "" : "on"}" onclick="S.view='customer';render()">${ic("bag")} ${t("Customer", "زبون")}</button><button class="${asOwner ? "on" : ""}" onclick="S.view='owner';render()">${ic("store")} ${t("Owner", "صاحب المشروع")}</button></div>` : ""}
      ${asOwner ? `<div class="ownerstrip"><span>${ic("heart")} ${DB.saves.filter(s => s.biz === p.id).length} ${t("saves", "حفظ")}</span><span>${ic("receipt")} ${DB.orders.filter(o => o.biz === p.id).length} ${t("orders", "طلبات")}</span><span>${p.approved ? "✅ " + t("Visible to buyers", "ظاهر للمشترين") : "⏳ " + t("Waiting for approval", "بانتظار الموافقة")}</span><a class="btn sm" href="#/biz" onclick="S.tab='products'">${ic("edit")} ${t("Edit products", "تعديل المنتجات")}</a></div>` : ""}`;
    return `<div class="shop">${top}<div class="card shophead">${p.example ? exampleNote() : ""}
      <div style="display:flex;gap:12px;align-items:center"><span style="font-size:54px">${cat(p.cat).icon}</span><div style="flex:1;min-width:180px"><h2 style="margin:0">${esc(bname(p))}</h2><span class="note">${esc(L(cat(p.cat)))} · ${esc(L(area(p.area)))}</span></div></div>
      <p style="margin:8px 0">${esc(story(p))}</p>${findUsAt(p)}
      ${socials(p).length ? `<div class="soclinks">${socials(p).map(x => `<a class="soc" target="_blank" rel="noopener" href="${esc(x.url)}" title="${esc(t(SOCIAL[x.type][0], SOCIAL[x.type][1]))}">${ic(SOCIAL[x.type][2])}<span>${esc(socialLabel(x))}</span></a>`).join("")}</div>` : asOwner ? `<p class="note">${t("Add your Instagram, TikTok, Snapchat and other links in My business, Shop details.", "أضف حساباتك في انستغرام وتيك توك وسناب شات وغيرها من مشروعي، تفاصيل المتجر.")}</p>` : ""}
      <div class="links"><a class="btn sm ghost" target="_blank" rel="noopener" href="https://wa.me/${esc(p.whatsapp)}?text=${encodeURIComponent(t("Hello, I found you on Zabayen.", "مرحبا، شفتكم في زباين."))}">${ic("chat")} WhatsApp</a>
      ${isBuyer() ? `<button class="btn sm ${sv ? "sand" : "green"}" onclick="toggleSave('${p.id}')">${ic("heart", sv ? "fill" : "")} ${sv ? t("Saved in My businesses", "محفوظ في مشاريعي") : t("Save this business", "احفظ هذا المشروع")}</button>` : !role() ? `<a class="btn sm ghost" href="#/login" onclick="S.loginKind='buyer';S.showRegister=true">${ic("heart")} ${t("Sign up to save", "سجّل لتحفظ")}</a>` : ""}
      ${mine ? `<button class="btn sm" onclick="orderAgain('${mine.code}')">${ic("repeat")} ${t("Order the same as last time", "اطلب نفس المرة الماضية")}</button>` : ""}</div></div>
    <div class="shopgrid"><div class="card"><h2>${ic("bag")} ${t("Products", "المنتجات")}</h2>
      ${p.products.filter(x => x.available || asOwner).map(x => `<div class="prod">${thumb(x)}<div style="flex:1"><b>${esc(L(x))}</b>${x.desc ? `<div class="note">${esc(x.desc)}</div>` : ""}${x.photos.length > 1 ? `<div class="thumbs">${x.photos.slice(1).map(s => `<img src="${s}" alt="">`).join("")}</div>` : ""}<div>${priceHTML(x)}</div></div>
        ${asOwner ? `<span class="note">${x.available ? "✅" : "⛔"}</span>` : `<div class="qty"><button class="btn sm ghost" onclick="qty('${x.id}',-1)">−</button><b>${S.cart[x.id] || 0}</b><button class="btn sm" onclick="qty('${x.id}',1)">+</button></div>`}</div>`).join("")}</div>
      ${asOwner ? `<div class="card"><h2>${ic("store")} ${t("Owner view", "عرض صاحب المشروع")}</h2><p>${t("This is how your shop looks, with your numbers. Switch to Customer to try ordering.", "هكذا يظهر متجرك مع أرقامك. اختر زبون لتجربة الطلب.")}</p></div>` : `<div class="card"><h2>${ic("receipt")} ${t("Your order", "طلبك")}</h2>${orderForm(p, sub, disc)}</div>`}</div></div>`;
  },

  order(r) {
    const code = (r.arg || "").toUpperCase(); const o = code && DB.orders.find(x => x.code === code);
    const form = `<div class="card" style="max-width:560px;margin:0 auto"><h2>${ic("search")} ${t("Track an order", "تتبع طلب")}</h2><div style="display:flex;gap:8px"><input id="code" placeholder="ZB-1009" value="${esc(code)}"><button class="btn" onclick="location.hash='#/order/'+document.getElementById('code').value.trim().toUpperCase()">${t("Track", "تتبع")}</button></div>
      ${code && !o ? `<p class="note" style="color:#c0392b">${t("No order with this number.", "لا يوجد طلب بهذا الرقم.")}</p>` : ""}</div>`;
    if (!o) return form;
    const idx = ZABAYEN.status.findIndex(s => s.id === o.status), p = biz(o.biz), fresh = S.justOrdered === o.code; S.justOrdered = null;
    return (fresh ? "" : form) + `<div class="card" style="max-width:560px;margin:14px auto 0">${fresh ? `<div class="tick">${ic("check", "big")}</div><p style="text-align:center;margin:0"><b>${t("Thank you! Your order was sent to the business.", "شكراً! تم إرسال طلبك لصاحب المشروع.")}</b></p><div class="ref">${esc(o.code)}</div><p class="note" style="text-align:center">${isBuyer() ? t("It is saved in My orders.", "محفوظ في طلباتي.") : t("Keep this number to track your order.", "احتفظ بهذا الرقم لتتبع طلبك.")}</p>` : ""}
      <div style="display:flex;gap:8px;align-items:center"><b style="font-size:21px">${cat(p.cat).icon} ${esc(bname(p))}</b><span style="margin-inline-start:auto">${badge(o.status)}</span></div>
      <div class="note">${esc(o.code)} · ${when(o.createdAt)} · ${o.method === "delivery" ? "🚚 " + t("Delivery", "توصيل") : "🙋 " + t("Pickup", "استلام")}</div>
      <ul style="padding-inline-start:20px">${o.items.map(x => `<li>${x.icon} ${esc(L(x))} × ${x.q} = ${aed((x.price - x.off) * x.q)}</li>`).join("")}</ul>
      ${o.discount ? `<div class="note">${t("Before discount", "قبل الخصم")}: ${aed(o.subtotal)} · ${t("Discount", "الخصم")}: -${aed(o.discount)}</div>` : ""}<b>${t("Total", "المجموع")}: ${aed(o.total)}</b>
      ${o.method === "pickup" ? `<div class="pickbox">📍 <b>${t("Pick up from", "الاستلام من")}:</b> ${esc(S.lang === "ar" ? p.addressAr : p.address)} · <a target="_blank" rel="noopener" href="${esc(p.map)}">${t("Open in maps", "افتح في الخرائط")}</a></div>` : ""}
      <ul class="timeline">${ZABAYEN.status.map((s, i) => { const h = o.history.filter(x => x.status === s.id).pop(); return `<li class="${i < idx || (i === idx && s.id === "done") ? "done" : i === idx ? "now" : ""}"><b>${esc(L(s))}</b>${h ? `<small>${when(h.at)}</small>` : ""}</li>`; }).join("")}</ul>
      <button class="btn w" onclick="orderAgain('${o.code}')">${ic("repeat")} ${t("Order again", "اطلب مرة ثانية")}</button></div>`;
  },

  events() { return VIEWS.festivals(); },
  stallEvents() {
    const ev = DB.events.slice().sort((a, b) => a.start.localeCompare(b.start)), n = iso(NOW());
    const now = ev.filter(e => e.start <= n && e.end >= n), next = ev.filter(e => e.start > n);
    const card = e => { const p = biz(e.biz); return `<div class="item evitem"><div class="evtime">${e.start <= n ? `<span class="live">● ${t("LIVE", "مباشر")}</span>` : ftime(e.start)}</div><div style="flex:1"><b>${esc(t(e.en, e.ar))}</b><div class="meta">${cat(p.cat).icon} ${esc(bname(p))} · ${ic("pin")} ${esc(t(e.where, e.whereAr))}</div></div><a class="btn sm" href="#/p/${p.id}">${t("Open shop", "افتح المتجر")}</a></div>`; };
    return `<div class="card"><h2>${ic("calendar")} ${t("What's on at the stalls", "فعاليات البسطات")}</h2><p class="note">${t("Live demonstrations, fresh batches and workshops by home businesses. Business owners add them from their dashboard.", "عروض حية ودفعات طازجة وورش من المشاريع المنزلية. يضيفها أصحاب المشاريع من لوحة مشروعهم.")}</p>
      <h3>● ${t("Happening now", "يحدث الآن")}</h3>${now.map(card).join("") || `<p class="note">${t("Nothing live right now.", "لا شيء مباشر الآن.")}</p>`}
      <h3>⏭️ ${t("Up next", "التالي")}</h3>${next.map(card).join("") || `<p class="note">${t("No upcoming events.", "لا توجد فعاليات قادمة.")}</p>`}</div>`;
  },

  saved() {
    if (!isBuyer()) return VIEWS.login();
    const list = savedBy(me().username).map(biz).filter(Boolean);
    return `<div class="card"><h2>${ic("heart")} ${t("My businesses", "مشاريعي")}</h2><p class="note">${t("All your favourite home businesses in one place, instead of searching their social media accounts.", "كل مشاريعك المنزلية المفضلة في مكان واحد، بدل البحث في حساباتهم على مواقع التواصل.")}</p>
      ${list.length ? `<div class="places">${list.map(p => `${bizCard(p)}`).join("")}</div>` : `<p>${t("Nothing saved yet. Scan a Zabayen card at a stall, or press Save on a shop.", "لا يوجد شيء محفوظ بعد. امسح بطاقة زباين في البسطة أو اضغط حفظ في أي متجر.")}</p><a class="btn" href="#/">${t("Browse businesses", "تصفح المشاريع")}</a>`}</div>`;
  },

  myorders() {
    if (!isBuyer()) return VIEWS.login();
    const mine = DB.orders.filter(o => o.username === me().username).slice().reverse();
    return `<div class="card"><h2>${ic("receipt")} ${t("My orders", "طلباتي")}</h2>${mine.length ? mine.map(o => orderItem(o, `<div class="row" style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><a class="btn sm ghost" href="#/order/${o.code}">${ic("search")} ${t("Track", "تتبع")}</a><button class="btn sm" onclick="orderAgain('${o.code}')">${ic("repeat")} ${t("Order again", "اطلب مرة ثانية")}</button></div>`)).join("") : `<p class="note">${t("No orders yet.", "لا توجد طلبات بعد.")}</p>`}</div>`;
  },

  profile() {
    const u = me(); if (!u) return VIEWS.login(); const r = role();
    return `<div class="card" style="max-width:640px;margin:0 auto"><div style="display:flex;align-items:center;gap:12px"><span class="pfic">${ic(ROLES[r].i)}</span><div><h2 style="margin:0">${esc(u.name)}</h2><span class="note">@${esc(u.username)} · ${t(ROLES[r].en, ROLES[r].ar)}${u.position ? " · " + esc(u.position) : ""}</span></div></div>
      <div class="two"><div><label>${t("Full name", "الاسم الكامل")}</label><input id="pfName" value="${esc(u.name)}"></div><div><label>${t("Mobile", "الجوال")}</label><input id="pfMobile" inputmode="tel" value="${esc(u.mobile)}"></div>
      ${r === "buyer" ? `<div><label>${t("Birthday (optional)", "تاريخ الميلاد (اختياري)")}</label><input id="pfDob" type="date" value="${esc(u.dob)}"></div><div><label>${t("Contact me by", "تواصلوا معي عبر")}</label><select id="pfContact">${[["whatsapp", "WhatsApp", "واتساب"], ["call", "Phone call", "اتصال"], ["sms", "SMS", "رسالة نصية"]].map(([v, en, ar]) => `<option value="${v}" ${u.contact === v ? "selected" : ""}>${t(en, ar)}</option>`).join("")}</select></div>` : `<div><label>${t("Position", "المنصب")}</label><input id="pfPos" value="${esc(u.position)}"></div>`}</div>
      ${r === "buyer" ? `<label class="check"><input type="checkbox" id="pfDobOk" ${u.dobOk ? "checked" : ""}> ${t("Businesses I order from may see my birthday to send me a greeting or gift.", "يمكن للمشاريع التي أطلب منها رؤية تاريخ ميلادي لإرسال تهنئة أو هدية.")}</label>
        <button class="btn sm ghost" disabled title="${t("Coming when the shared database is live", "قريباً مع قاعدة البيانات المشتركة")}">G ${t("Link my Google account (coming soon)", "ربط حساب Google (قريباً)")}</button>` : ""}
      <button class="btn w" style="margin-top:12px" onclick="saveProfile()">${ic("check")} ${t("Save", "حفظ")}</button>
      <div class="row" style="margin-top:10px"><a class="btn ghost sm" href="#/privacy">${ic("lock")} ${t("Privacy", "الخصوصية")}</a>${r === "buyer" ? `<button class="btn ghost sm" style="color:#b23b2e" onclick="deleteMyData()">${ic("trash")} ${t("Delete my account and data", "حذف حسابي وبياناتي")}</button>` : `<span class="note">${t("To close a business or team account, contact the Zabayen team.", "لإغلاق حساب مشروع أو حساب فريق، تواصل مع فريق زباين.")}</span>`}</div></div>`;
  }
};

/* ---------- home: step and number pop-ups ---------- */
function howScan() {
  const p = DB.businesses.find(b => b.approved) || DB.businesses[0];
  modal(`<div class="how"><span class="hic">${ic("scan", "big")}</span><h2>${t("1. Scan the card at the stall", "1. امسح البطاقة في البسطة")}</h2>
    <p>${t("Every business has its own Zabayen QR card on the table, the bag or the box. Point your phone camera at it and the shop opens. No app needed.", "لكل مشروع بطاقة زباين خاصة على الطاولة أو الكيس أو العلبة. وجّه كاميرا الجوال إليها فيفتح المتجر. بدون تطبيق.")}</p>
    <div class="minisign"><b>${esc(bname(p))}</b><div class="qr">${qrSVG(shopLink(p.id))}</div><small>${t("Try it: scan this with your phone", "جرّب: امسح هذا الرمز بجوالك")}</small></div>
    <div class="row"><a class="btn green" href="#/p/${p.id}" onclick="closeModal()">${ic("store")} ${t("Open this shop", "افتح هذا المتجر")}</a></div></div>`);
}
function howSave() {
  if (isBuyer()) { location.hash = "#/saved"; return; }
  modal(`<div class="how"><span class="hic">${ic("heart", "big")}</span><h2>${t("2. Save the business", "2. احفظ المشروع")}</h2>
    <p>${t("Press Save on any shop. All your saved businesses stay in My businesses, so you never have to search social media for them again.", "اضغط حفظ في أي متجر. تبقى كل مشاريعك المحفوظة في مشاريعي، فلا تحتاج للبحث عنها في مواقع التواصل مرة ثانية.")}</p>
    <div class="row"><a class="btn green" href="#/login" onclick="S.loginKind='buyer';S.showRegister=true;closeModal()">${t("Create my free account", "أنشئ حسابي المجاني")}</a><button class="btn ghost" onclick="closeModal()">${t("Close", "إغلاق")}</button></div></div>`);
}
function howOrder() {
  if (isBuyer()) { location.hash = "#/myorders"; return; }
  closeModal(); document.getElementById("shops").scrollIntoView({ behavior: "smooth" });
}
function howReceive() {
  const row = (i, en, ar) => `<li><span>${ic(i)}</span>${t(en, ar)}</li>`;
  modal(`<div class="how"><span class="hic">${ic("truck", "big")}</span><h2>${t("4. Receive your order", "4. استلم طلبك")}</h2>
    <ul class="howlist">${row("truck", "Delivery: write your emirate, area and address, and choose how the business contacts you.", "توصيل: اكتب الإمارة والمنطقة والعنوان، واختر كيف يتواصل معك صاحب المشروع.")}${row("pin", "Pickup: the business sends its location the way you like, in Google Maps, Apple Maps or WhatsApp.", "استلام: يرسل صاحب المشروع موقعه بالطريقة التي تفضلها، في خرائط Google أو Apple أو واتساب.")}${row("search", "Follow every step with your order number: sent, confirmed, ready, delivered.", "تابع كل خطوة برقم طلبك: أُرسل، تم التأكيد، جاهز، تم التسليم.")}</ul>
    <div class="row"><a class="btn" href="#/order" onclick="closeModal()">${ic("search")} ${t("Track an order", "تتبع طلب")}</a></div></div>`);
}
function topList(kind) {
  const B = DB.businesses.filter(b => b.approved);
  const val = b => kind === "saves" ? DB.saves.filter(s => s.biz === b.id).length : kind === "orders" ? DB.orders.filter(o => o.biz === b.id).length : customers(b.id).filter(c => c.orders > 1).length;
  const rows = B.map(b => [b, val(b)]).sort((a, b) => b[1] - a[1]), max = Math.max(1, ...rows.map(r => r[1]));
  const title = { saves: t("Most saved businesses", "أكثر المشاريع حفظاً"), orders: t("Most ordered businesses", "أكثر المشاريع طلباً"), repeat: t("Businesses buyers come back to", "مشاريع يرجع لها المشترون") }[kind];
  modal(`<div class="how"><h2>${title}</h2><p class="note">${t("Example businesses for the prototype.", "مشاريع تجريبية للنموذج الأولي.")}</p>
    ${rows.map(([b, v]) => `<a class="lrow" href="#/p/${b.id}" onclick="closeModal()"><span class="lic">${cat(b.cat).icon}</span><div><b>${esc(bname(b))}</b><span class="bar"><i style="width:${v / max * 100}%"></i></span></div><span class="pill">${v}</span></a>`).join("")}
    <div class="row"><button class="btn ghost" onclick="closeModal()">${t("Close", "إغلاق")}</button></div></div>`);
}
/* ---------- ordering ---------- */
function orderForm(p, sub, disc) {
  const u = isBuyer() ? me() : null, m = S.method || "";
  const who = u ? `<div class="whobox">${ic("bag")} ${t("Ordering as", "تطلب باسم")} <b>${esc(u.name)}</b> · ${esc(u.mobile)} <a href="#/profile">${t("change", "تغيير")}</a></div>`
    : `<div class="two"><div><label>${t("Your name", "اسمك")}</label><input id="oName" autocomplete="name"></div><div><label>${t("Mobile", "الجوال")}</label><input id="oMobile" inputmode="tel" placeholder="05x xxx xxxx"></div></div>
      <p class="note" style="margin:4px 0 0">${ic("lock")} ${t("Your name, mobile and address go only to this business, to prepare and deliver your order.", "اسمك ورقمك وعنوانك تذهب لهذا المشروع فقط لتجهيز طلبك وتوصيله.")}</p>
      <div class="orrow"><button class="btn sm ghost" disabled>G ${t("Continue with Google (coming soon)", "المتابعة بحساب Google (قريباً)")}</button><a class="note" href="#/login" onclick="S.loginKind='buyer'">${t("Have an account? Sign in", "عندك حساب؟ ادخل")}</a></div>`;
  const deliv = m === "delivery" ? `<div class="two"><div><label>${t("How should the business contact you?", "كيف يتواصل معك صاحب المشروع؟")}</label><select id="oVia">${[["whatsapp", "WhatsApp", "واتساب"], ["call", "Phone call", "اتصال"], ["sms", "SMS", "رسالة نصية"]].map(([v, en, ar]) => `<option value="${v}" ${u && u.contact === v ? "selected" : ""}>${t(en, ar)}</option>`).join("")}</select></div>
      <div><label>${t("Emirate", "الإمارة")}</label><select id="oEm">${ZABAYEN.emirates.map(e => `<option value="${esc(e[0])}">${esc(t(e[0], e[1]))}</option>`).join("")}</select></div></div>
      <label>${t("Area and full address (required)", "المنطقة والعنوان الكامل (إلزامي)")}</label><input id="oArea" placeholder="${t("Area, e.g. Madinat Zayed", "المنطقة، مثال: مدينة زايد")}"><textarea id="oAddr" rows="2" placeholder="${t("Villa or building, street, landmark", "الفيلا أو البناية، الشارع، علامة مميزة")}"></textarea>`
    : m === "pickup" ? `<div class="pickbox">📍 <b>${t("Pick up from", "الاستلام من")}:</b> ${esc(S.lang === "ar" ? p.addressAr : p.address)}</div>
      <label>${t("How do you want our location?", "كيف تبي نرسل لك موقعنا؟")}</label><select id="oLoc">${[["Open it in Google Maps now", "افتحه في خرائط Google الآن"], ["Open it in Apple Maps", "افتحه في خرائط Apple"], ["Send the location to my WhatsApp", "أرسلوا الموقع لواتسابي"], ["Call me with directions", "اتصلوا فيني ودلّوني"]].map(([en, ar]) => `<option value="${en}">${t(en, ar)}</option>`).join("")}</select>
      <a class="note" target="_blank" rel="noopener" href="${esc(p.map)}">${ic("map")} ${t("See it on the map", "شوفه على الخريطة")}</a>` : "";
  return `${who}<label>${t("How do you want it?", "كيف تبي تستلم؟")}</label><div class="methods"><button class="${m === "delivery" ? "on" : ""}" onclick="S.method='delivery';keepCart()">${ic("truck")} ${t("Delivery", "توصيل")}</button><button class="${m === "pickup" ? "on" : ""}" onclick="S.method='pickup';keepCart()">${ic("user")} ${t("I will pick it up", "باستلمه بنفسي")}</button></div>
    ${deliv}<label>${t("Note (optional)", "ملاحظة (اختياري)")}</label><input id="oNote">
    <div class="totals">${disc ? `<div>${t("Total before discount", "المجموع قبل الخصم")}: <s>${aed(sub)}</s></div><div class="sale">${t("Discount", "الخصم")}: -${aed(disc)}</div>` : ""}<div class="tot">${t("Total", "المجموع")}: ${aed(sub - disc)}</div></div>
    <button class="btn big green" onclick="placeOrder('${p.id}')">${t("Send order", "إرسال الطلب")}</button>`;
}
function keepCart() { const y = scrollY; render(); scrollTo(0, y); }
function qty(id, d) { S.cart[id] = Math.max(0, (S.cart[id] || 0) + d); keepCart(); }
function placeOrder(bid) {
  const p = biz(bid), u = isBuyer() ? me() : null, v = id => (($(id) || {}).value || "").trim();
  const items = Object.entries(S.cart).filter(([, q]) => q > 0).map(([id, q]) => ({ id, q }));
  if (!items.length) return toast("🛍️", t("Add at least one product with +.", "أضف منتجاً واحداً على الأقل بزر +."));
  const name = u ? u.name : v("oName"), mobile = u ? u.mobile : v("oMobile");
  if (!name || !mobile) return toast("👤", t("Write your name and mobile.", "اكتب اسمك وجوالك."));
  if (!S.method) return toast("🚚", t("Choose delivery or pickup.", "اختر توصيل أو استلام."));
  if (S.method === "delivery" && (!v("oArea") || !v("oAddr"))) return toast("📍", t("Delivery needs the area and full address.", "التوصيل يحتاج المنطقة والعنوان الكامل."));
  const o = makeOrder(p, items, { name, mobile, username: u ? u.username : "", method: S.method, contactVia: v("oVia") || (u && u.contact) || "whatsapp", emirate: v("oEm"), area: v("oArea"), address: v("oAddr"), locShare: v("oLoc"), note: v("oNote") });
  save(); S.cart = {}; S.justOrdered = o.code;
  if (S.method === "pickup" && v("oLoc").startsWith("Open it in Google")) window.open(p.map, "_blank");
  if (S.method === "pickup" && v("oLoc").startsWith("Open it in Apple")) window.open("https://maps.apple.com/?q=" + encodeURIComponent(p.address), "_blank");
  location.hash = "#/order/" + o.code;
}
function orderAgain(code) { const o = DB.orders.find(x => x.code === code); S.cartFor = o.biz; S.cart = {}; o.items.forEach(x => S.cart[x.id] = x.q); S.method = o.method; S.view = "customer"; location.hash = "#/p/" + o.biz; toast("🔁", t("Your last order is in the basket.", "طلبك السابق في السلة.")); }
function deleteMyData() {
  const u = me(); if (!u || role() !== "buyer") return;
  if (!confirm(t("Delete your account and your details? Your saved businesses are removed, and your past orders keep only the items and totals, without your name, mobile or address. This cannot be undone.", "حذف حسابك وبياناتك؟ تُحذف مشاريعك المحفوظة، وتبقى طلباتك السابقة بالمنتجات والمبالغ فقط بدون اسمك أو رقمك أو عنوانك. لا يمكن التراجع."))) return;
  DB.saves = DB.saves.filter(s => s.user !== u.username);
  DB.orders.forEach(o => { if (o.username === u.username) Object.assign(o, { username: "", name: t("Deleted buyer", "مشتري محذوف"), mobile: "", area: "", address: "", note: "" }); });
  DB.users = DB.users.filter(x => x.username !== u.username); save();
  logout(); toast("🗑️", t("Your account and details were deleted.", "تم حذف حسابك وبياناتك."));
}
function saveProfile() {
  const u = me(), v = id => (($(id) || {}).value || "").trim();
  u.name = v("pfName") || u.name; u.mobile = v("pfMobile"); if ($("pfDob")) { u.dob = v("pfDob"); u.dobOk = $("pfDobOk").checked; u.contact = v("pfContact"); } if ($("pfPos")) u.position = v("pfPos");
  save(); toast("✔", t("Saved.", "تم الحفظ.")); render();
}

/* ---------- business owner and manager ---------- */
function bars(data, color, fmt) {
  const max = Math.max(1, ...data.map(d => d[1])), w = 640, h = 190, bw = w / data.length;
  return `<svg class="chart" viewBox="0 -18 ${w} ${h + 52}" role="img">${data.map(([l, v], i) => { const bh = v / max * h; return `<rect x="${i * bw + 4}" y="${h - bh}" width="${bw - 8}" height="${bh}" rx="4" fill="${color}"><title>${esc(l)}: ${v}</title></rect>${v ? `<text x="${i * bw + bw / 2}" y="${h - bh - 4}" text-anchor="middle" class="cv">${fmt ? fmt(v) : v}</text>` : ""}<text x="${i * bw + bw / 2}" y="${h + 18}" text-anchor="middle" class="cl">${esc(l)}</text>`; }).join("")}</svg>`;
}
function series(list, field, period, valFn) {
  const n = new Date(), out = [];
  const N = { day: 14, week: 12, month: 12, year: 3 }[period];
  for (let i = N - 1; i >= 0; i--) {
    let a, b, lab;
    if (period === "day") { a = new Date(n.getFullYear(), n.getMonth(), n.getDate() - i); b = new Date(a.getTime() + DAY); lab = a.getDate() + "/" + (a.getMonth() + 1); }
    else if (period === "week") { b = new Date(n.getTime() - i * 7 * DAY); a = new Date(b.getTime() - 7 * DAY); lab = t("w", "أ") + (N - i); }
    else if (period === "month") { a = new Date(n.getFullYear(), n.getMonth() - i, 1); b = new Date(n.getFullYear(), n.getMonth() - i + 1, 1); lab = a.toLocaleDateString(S.lang === "ar" ? "ar-AE" : "en-GB", { month: "short" }); }
    else { a = new Date(n.getFullYear() - i, 0, 1); b = new Date(n.getFullYear() - i + 1, 0, 1); lab = String(a.getFullYear()); }
    const inr = list.filter(x => { const d = new Date(x[field]); return d >= a && d < b; });
    out.push([lab, valFn ? valFn(inr) : inr.length]);
  }
  return out;
}
VIEWS.biz = function () {
  const u = me(); if (!u || !["owner", "manager"].includes(role())) return VIEWS.login();
  const p = myBiz(); if (!p) return `<div class="card"><p>${t("No business linked to this account yet.", "لا يوجد مشروع مرتبط بهذا الحساب بعد.")}</p></div>`;
  const O = DB.orders.filter(o => o.biz === p.id), done = O.filter(o => o.status === "done"), cs = customers(p.id), tab = S.tab;
  const switcher = (u.biz || []).length > 1 ? `<select style="width:auto" onchange="S.bizSel=this.value;render()">${u.biz.map(id => `<option value="${id}" ${id === p.id ? "selected" : ""}>${esc(bname(biz(id)))}</option>`).join("")}</select>` : "";
  const kpi = (v, en, ar, go) => `<button class="kpi click" onclick="${go}"><b>${v}</b>${t(en, ar)}<small>${t("open", "افتح")} ›</small></button>`;
  const tabs = [["orders", "receipt", "Orders", "الطلبات"], ["products", "bag", "Products", "المنتجات"], ["shop", "edit", "Shop details", "تفاصيل المتجر"], ["qr", "qr", "My QR cards", "بطاقاتي QR"], ["events", "calendar", "My events", "فعالياتي"]].concat(role() === "owner" ? [["team", "users", "Who can manage", "من يدير الحساب"]] : []);
  let body = "";
  if (tab === "orders") { const open = O.filter(o => o.status !== "done").reverse(); body = open.length ? open.map(o => orderItem(o, `<div class="row" style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">${o.status === "sent" ? `<button class="btn sm" onclick="advance('${o.code}','confirmed')">${ic("check")} ${t("Confirm", "تأكيد")}</button>` : ""}${o.status === "confirmed" ? `<button class="btn sm sand" onclick="advance('${o.code}','ready')">${ic("bag")} ${t("Ready / on the way", "جاهز / في الطريق")}</button>` : ""}${o.status === "ready" ? `<button class="btn sm green" onclick="advance('${o.code}','done')">${ic("check")} ${t("Delivered", "تم التسليم")}</button>` : ""}<a class="btn sm ghost" target="_blank" href="https://wa.me/971${esc(o.mobile.replace(/^0/, ""))}">${ic("chat")} ${t("Message buyer", "راسل المشتري")}</a></div>`, true)).join("") : `<p class="note">${t("No open orders. 👍", "لا توجد طلبات مفتوحة. 👍")}</p>`; }
  if (tab === "products") body = p.products.map(x => `<div class="prod">${thumb(x)}<div style="flex:1"><b>${esc(L(x))}</b> <span class="note">${x.photos.length}/5 ${t("photos", "صور")}</span><div>${priceHTML(x)}</div></div><button class="btn sm ghost" onclick="toggleProduct('${x.id}')">${x.available ? "✅ " + t("Available", "متوفر") : "⛔ " + t("Hidden", "مخفي")}</button></div>`).join("") + productForm();
  if (tab === "qr") body = qrCards(p);
  if (tab === "shop") body = shopForm(p);
  if (tab === "events") body = DB.events.filter(e => e.biz === p.id).map(e => `<div class="item">🎪 <b>${esc(t(e.en, e.ar))}</b><div class="meta">${ftime(e.start)} · ${ic("pin")} ${esc(t(e.where, e.whereAr))}</div></div>`).join("") + `<div class="card sub"><h3>${ic("plus")} ${t("Add an event", "أضف فعالية")}</h3><div class="two"><div><label>${t("What is happening?", "ماذا يحدث؟")}</label><input id="evT" placeholder="${t("e.g. Fresh luqaimat made live", "مثال: لقيمات طازجة مباشرة")}"></div><div><label>${t("At which festival?", "في أي مهرجان؟")}</label><select id="evF"><option value="">${t("Not at a festival", "ليس في مهرجان")}</option>${DB.festivals.filter(f => festState(f) !== "ended" && f.apps.some(a => a.biz === p.id && a.status === "accepted")).map(f => `<option value="${f.id}">${esc(t(f.en, f.ar))}</option>`).join("")}</select></div><div><label>${t("Where?", "أين؟")}</label><input id="evW" placeholder="${t("e.g. Liwa Village souq, row B", "مثال: سوق قرية ليوا، الصف ب")}"></div><div><label>${t("Starts", "يبدأ")}</label><input id="evS" type="datetime-local"></div><div><label>${t("Hours", "المدة بالساعات")}</label><input id="evH" type="number" value="2" min="0.5" step="0.5"></div></div><button class="btn" style="margin-top:10px" onclick="addEvent()">${t("Add event", "إضافة")}</button></div>`;
  if (tab === "team") body = teamTab(p);
  return `${p.example ? exampleNote() : ""}<div class="card bizhead"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span style="font-size:42px">${cat(p.cat).icon}</span><div style="flex:1;min-width:180px"><h2 style="margin:0">${esc(bname(p))}</h2><span class="note">${role() === "manager" ? "🤝 " + t("You manage this account", "أنت تدير هذا الحساب") + (u.position ? " · " + esc(u.position) : "") : "🧺 " + t("Your business", "مشروعك")} · ${p.approved ? "✅ " + t("visible to buyers", "ظاهر للمشترين") : "⏳ " + t("waiting for approval", "بانتظار الموافقة")}</span></div>${switcher}<a class="btn sm ghost" href="#/p/${p.id}" onclick="S.view='owner'">${ic("store")} ${t("See my shop", "شوف متجري")}</a></div></div>
    <div class="kpis">${kpi(DB.saves.filter(s => s.biz === p.id).length, "buyers saved you", "مشتري حفظك", "S.rtab='saves';location.hash='#/reports'")}${kpi(O.length, "orders", "طلبات", "S.tab='orders';render()")}${kpi(cs.filter(c => c.orders > 1).length, "buyers came back", "رجعوا يطلبون", "S.ctab='repeat';location.hash='#/customers'")}${kpi(aed(done.reduce((a, o) => a + o.total, 0)), "delivered sales", "مبيعات مسلّمة", "S.rtab='sales';location.hash='#/reports'")}</div>
    <div class="tabs">${tabs.map(([k, i, en, ar]) => `<button class="tab ${tab === k ? "on" : ""}" onclick="S.tab='${k}';render()">${ic(i)} ${t(en, ar)}</button>`).join("")}</div><div class="card">${body}</div>`;
};
function productForm() {
  return `<div class="card sub"><h3>${ic("plus")} ${t("Add a product", "أضف منتجاً")}</h3><div class="two"><div><label>${t("Name", "الاسم")}</label><input id="npEn"></div><div><label>${t("Name in Arabic (optional)", "الاسم بالعربي (اختياري)")}</label><input id="npAr" dir="rtl"></div>
    <div><label>${t("Price (AED)", "السعر (درهم)")}</label><input id="npPrice" type="number" min="1"></div><div><label>📷 ${t("Photos (up to 5)", "الصور (حتى 5)")}</label><input id="npPh" type="file" accept="image/*" multiple onchange="pickPhotos(this)"><div id="npPrev" class="thumbs"></div></div></div>
    <label>${t("Description (optional)", "الوصف (اختياري)")}</label><input id="npDesc">
    <label>${t("Is there a discount?", "هل يوجد خصم؟")}</label><div class="two"><div><select id="npDisc" onchange="document.getElementById('npDiscBox').style.display=this.value==='no'?'none':'grid'"><option value="no">${t("No discount", "لا يوجد خصم")}</option><option value="all">${t("Yes, % off for everyone", "نعم، نسبة خصم للجميع")}</option><option value="first">${t("Yes, % off for the first buyers only", "نعم، خصم لأول المشترين فقط")}</option></select></div>
    <div id="npDiscBox" class="two" style="display:none;gap:0 10px"><div><label style="margin-top:0">%</label><input id="npPct" type="number" min="1" max="90" value="10"></div><div><label style="margin-top:0">${t("First how many buyers?", "لأول كم مشتري؟")}</label><input id="npN" type="number" min="1" value="10"></div></div></div>
    <button class="btn" style="margin-top:10px" onclick="addProduct()">${t("Add product", "إضافة المنتج")}</button></div>`;
}
/* social media links editor (join form and Shop details) */
function socEditor(list) {
  return `<label>${t("Social media and website (optional, add as many as you have)", "حسابات التواصل والموقع (اختياري، أضف كل حساباتك)")}</label><div id="socrows" class="socrows">${list.map(socRow).join("")}</div>
    <button type="button" class="btn sm ghost" onclick="addSocRow()">${ic("plus")} ${t("Add another link", "أضف رابطاً آخر")}</button>`;
}
function socRow(x) {
  return `<div class="socrow"><select class="soct">${Object.entries(SOCIAL).map(([k, v]) => `<option value="${k}" ${x.type === k ? "selected" : ""}>${t(v[0], v[1])}</option>`).join("")}</select><input class="socu" value="${esc(x.url ? (SOCIAL_BASE[x.type] ? socialLabel(x) : x.url) : "")}" placeholder="${t("@name or full link", "@الاسم أو الرابط كاملاً")}" autocapitalize="none" dir="ltr"><button type="button" class="iconbtn" onclick="this.parentNode.remove()" aria-label="${t("Remove", "حذف")}">${ic("close")}</button></div>`;
}
function addSocRow() { const d = document.createElement("div"); d.innerHTML = socRow({ type: "tiktok", url: "" }); $("socrows").appendChild(d.firstElementChild); }
function readSoc() { return [...document.querySelectorAll("#socrows .socrow")].map(r => { const type = r.querySelector(".soct").value; return { type, url: socialUrl(type, r.querySelector(".socu").value) }; }).filter(x => x.url).slice(0, 12); }
function shopForm(p) {
  const list = socials(p).length ? socials(p) : [{ type: "instagram", url: "" }];
  return `<div class="two"><div><label>${t("WhatsApp number", "رقم الواتساب")}</label><input id="sdWa" inputmode="tel" value="${esc(p.whatsapp.replace(/^971/, "0"))}"></div><div><label>${t("Shop address or pickup point", "عنوان المتجر أو نقطة الاستلام")}</label><input id="sdAddr" value="${esc(p.address)}"></div></div>
    <label>${t("About your business", "عن مشروعك")}</label><textarea id="sdStory" rows="2">${esc(story(p))}</textarea>
    ${socEditor(list)}
    <button class="btn" style="margin-top:12px" onclick="saveShop()">${t("Save shop details", "حفظ تفاصيل المتجر")}</button>`;
}
function saveShop() {
  const p = myBiz(), v = id => (($(id) || {}).value || "").trim();
  if (v("sdWa")) p.whatsapp = "971" + v("sdWa").replace(/\D/g, "").replace(/^971/, "").replace(/^0/, "");
  if (v("sdAddr")) { if (p.address !== v("sdAddr")) { p.address = v("sdAddr"); p.addressAr = v("sdAddr"); p.map = "https://maps.google.com/?q=" + encodeURIComponent(v("sdAddr")); } }
  if (S.lang === "ar") p.storyAr = v("sdStory"); else p.storyEn = v("sdStory");
  p.socials = readSoc(); delete p.instagram;
  save(); toast("✔", t("Shop details saved. Buyers see your links on your shop.", "تم حفظ تفاصيل المتجر. يرى المشترون روابطك في متجرك.")); render();
}
let NP = [];
async function pickPhotos(inp) { NP = []; for (const f of [...inp.files].slice(0, 5)) { try { NP.push(await compress(f)); } catch (e) {} } $("npPrev").innerHTML = NP.map(s => `<img src="${s}" alt="">`).join(""); if (inp.files.length > 5) toast("📷", t("Only the first 5 photos were kept.", "تم حفظ أول 5 صور فقط.")); }
function addProduct() {
  const p = myBiz(), v = id => (($(id) || {}).value || "").trim(), price = +v("npPrice");
  if (!v("npEn") || !price) return toast("🛍️", t("Write the name and price.", "اكتب الاسم والسعر."));
  const d = v("npDisc"); const discount = d === "no" ? null : { pct: Math.min(90, +v("npPct") || 10), firstN: d === "first" ? Math.max(1, +v("npN") || 10) : 0, used: 0 };
  p.products.push({ id: p.id + "-" + Date.now(), en: v("npEn"), ar: v("npAr") || v("npEn"), price, icon: cat(p.cat).icon, desc: v("npDesc"), photos: NP, available: true, discount });
  NP = []; save(); toast("✔", t("Product added to your shop.", "تمت إضافة المنتج لمتجرك.")); render();
}
function toggleProduct(id) { const x = myBiz().products.find(y => y.id === id); x.available = !x.available; save(); render(); }
function advance(code, st) { const o = DB.orders.find(x => x.code === code); o.status = st; o.history.push({ status: st, at: iso(NOW()) }); save(); toast("✔", t("The buyer can see the new status.", "المشتري يرى الحالة الجديدة.")); render(); }
function addEvent() { const v = id => (($(id) || {}).value || "").trim(); if (!v("evT") || !v("evS")) return toast("🎪", t("Write what and when.", "اكتب ماذا ومتى."));
  const s = new Date(v("evS")); DB.events.push({ id: "ev" + Date.now(), biz: myBiz().id, fest: v("evF"), en: v("evT"), ar: v("evT"), where: v("evW"), whereAr: v("evW"), start: iso(s), end: iso(s.getTime() + (+v("evH") || 1) * 3600e3) }); save(); toast("🎪", t("Event added. Buyers see it on the festival page.", "أضيفت الفعالية وتظهر للمشترين في صفحة المهرجان.")); render(); }
function qrCards(p) {
  const pay = p.bank && p.bank.iban;
  const card = (title, sub, text, foot) => `<div class="sign qrcard"><img class="logo" src="assets/logo-full.png" alt="Zabayen"><h3>${esc(bname(p))}</h3><p><b>${title}</b><br>${sub}</p><div class="qr">${qrSVG(text)}</div><small>${foot}</small></div>`;
  return `<p class="note noprint">${t("Your QR cards were made automatically when your business joined. Show them on your phone at the event, or print them for the table, bags and boxes.", "بطاقات QR الخاصة بك أُنشئت تلقائياً عند تسجيل مشروعك. اعرضها من جوالك في الفعالية أو اطبعها للطاولة والأكياس والعلب.")}</p>
    <div class="signs">${card(t("Scan to save us and order again", "امسح لتحفظنا وتطلب مرة ثانية"), t("No app needed", "بدون تطبيق"), shopLink(p.id), "zabayen · " + esc(p.id))}${pay ? card(t("Pay by bank transfer", "الدفع بالتحويل البنكي"), esc(p.bank.bank + " · " + p.bank.name), `Pay to: ${p.bank.name}\nIBAN: ${p.bank.iban}\nBank: ${p.bank.bank}`, esc(p.bank.iban)) : ""}</div>
    ${pay ? "" : `<div class="card sub noprint"><h3>${ic("receipt")} ${t("Add a payment QR card (optional)", "أضف بطاقة QR للدفع (اختياري)")}</h3><div class="two"><div><label>${t("Account name", "اسم الحساب")}</label><input id="bkN"></div><div><label>${t("Bank", "البنك")}</label><input id="bkB"></div></div><label>IBAN</label><input id="bkI" placeholder="AE.."><button class="btn" style="margin-top:10px" onclick="addBank()">${t("Make my payment card", "أنشئ بطاقة الدفع")}</button></div>`}
    <button class="btn green noprint" style="margin-top:10px" onclick="window.print()">${ic("print")} ${t("Print my cards", "اطبع بطاقاتي")}</button>`;
}
function addBank() { const v = id => (($(id) || {}).value || "").trim(); if (!v("bkI")) return toast("💳", t("Write the IBAN.", "اكتب رقم الآيبان.")); myBiz().bank = { name: v("bkN"), bank: v("bkB"), iban: v("bkI") }; save(); render(); }
function teamTab(p) {
  const mgrs = DB.users.filter(x => (x.biz || []).includes(p.id) && x.kind === "manager");
  return `<p class="note">${t("People who can run this business account for you, for example a family member or a team. You stay the owner.", "أشخاص يمكنهم إدارة حساب مشروعك نيابة عنك، مثل فرد من العائلة أو فريق. وتبقى أنت صاحب المشروع.")}</p>
    ${mgrs.map(x => `<div class="item" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">🤝 <b>${esc(x.name)}</b> <span class="note">@${esc(x.username)} · ${esc(x.position)} · ${x.status === "pending" ? "⏳ " + t("asked for access", "طلب الصلاحية") : x.status === "active" ? "✅ " + t("has access", "لديه صلاحية") : "⛔ " + t("stopped", "موقوف")}</span><span style="margin-inline-start:auto"></span>${x.status !== "active" ? `<button class="btn sm green" onclick="setStatus('${x.username}','active')">${ic("check")} ${t("Give access", "أعطه الصلاحية")}</button>` : `<button class="btn sm ghost" onclick="setStatus('${x.username}','disabled')">${t("Remove access", "إزالة الصلاحية")}</button>`}</div>`).join("") || `<p class="note">${t("Nobody else manages this account yet.", "لا أحد غيرك يدير هذا الحساب بعد.")}</p>`}
    ${addAccessForm("manager", p.id)}`;
}
function addAccessForm(kind, bid) {
  return `<div class="card sub"><h3>${ic("plus")} ${kind === "admin" ? t("Add an admin", "إضافة مشرف") : t("Give someone access to manage", "أعطِ شخصاً صلاحية الإدارة")}</h3><div class="two"><div><label>${t("Full name", "الاسم الكامل")}</label><input id="acN"></div><div><label>${t("Username", "اسم المستخدم")}</label><input id="acU" autocapitalize="none"></div>
    <div><label>${t("Temporary password", "كلمة مرور مؤقتة")}</label><input id="acP" value="Zabayen@${Math.floor(1000 + Math.random() * 9000)}"></div><div><label>${kind === "admin" ? t("Position", "المنصب") : t("Relation or position", "الصلة أو المنصب")}</label><input id="acR" placeholder="${kind === "admin" ? t("e.g. Business support", "مثال: دعم المشاريع") : t("e.g. Daughter of the owner, or Zabayen team", "مثال: ابنة صاحبة المشروع، أو فريق زباين")}"></div>
    ${kind === "manager" && !bid ? `<div><label>${t("Business", "المشروع")}</label><select id="acB">${DB.businesses.map(b => `<option value="${b.id}">${esc(bname(b))}</option>`).join("")}</select></div>` : ""}</div>
    <button class="btn" style="margin-top:10px" onclick="addAccess('${kind}','${bid || ""}')">${t("Create access", "إنشاء الصلاحية")}</button></div>`;
}
function addAccess(kind, bid) {
  const v = id => (($(id) || {}).value || "").trim(), un = v("acU").toLowerCase();
  if (!v("acN") || !/^[a-z0-9._-]{3,20}$/.test(un) || v("acP").length < 6) return toast("⚠️", t("Name, a username (3 to 20 letters) and a password of 6+ characters.", "الاسم واسم مستخدم (3 إلى 20 حرفاً) وكلمة مرور 6 أحرف أو أكثر."));
  if (DB.users.some(x => x.username === un)) return toast("⚠️", t("This username is taken.", "اسم المستخدم مستخدم."));
  DB.users.push({ name: v("acN"), username: un, hash: hashPw(un, v("acP")), kind, roles: [kind], biz: kind === "manager" ? [bid || v("acB")] : [], position: v("acR"), mobile: "", status: "active", createdAt: iso(NOW()), by: me().username });
  save(); modal(`<div class="welcome"><div class="wic">🔑</div><h2>${t("Access created", "تم إنشاء الصلاحية")}</h2><p>${t("Share these details privately:", "شارك هذه البيانات بشكل خاص:")}<br><b>${esc(un)}</b> / <b>${esc(v("acP"))}</b></p><button class="btn w" onclick="closeModal();render()">${t("OK", "حسناً")}</button></div>`);
}
function setStatus(un, st) { const u = DB.users.find(x => x.username === un); if (un === me().username) return toast("⚠️", t("You can't change your own access.", "لا يمكنك تغيير صلاحيتك.")); u.status = st; save(); render(); }

VIEWS.customers = function () {
  const u = me(); if (!u || !["owner", "manager"].includes(role())) return VIEWS.login();
  const p = myBiz(), cs = customers(p.id), f = S.ctab || "all", list = f === "repeat" ? cs.filter(c => c.orders > 1) : f === "birthday" ? cs.filter(c => daysToBirthday(c.dob) <= 30) : f === "loyal" ? cs.filter(c => c.orders >= p.loyalty.every) : cs;
  const gift = L(p.loyalty.gift);
  return `<div class="card"><h2>${ic("users")} ${t("Customers", "الزبائن")} · ${esc(bname(p))}</h2><p class="note">${t(`Loyalty: every ${p.loyalty.every} orders = ${gift}. Birthdays show only for registered buyers who agreed to share them.`, `الولاء: كل ${p.loyalty.every} طلبات = ${gift}. تظهر أعياد الميلاد فقط للمشترين المسجلين الذين وافقوا على مشاركتها.`)}</p>
    <div class="tabs">${[["all", "All", "الكل"], ["repeat", "Came back", "رجعوا يطلبون"], ["loyal", "Loyalty gift due", "يستحقون هدية الولاء"], ["birthday", "Birthday within 30 days", "عيد ميلاد خلال 30 يوم"]].map(([k, en, ar]) => `<button class="tab ${f === k ? "on" : ""}" onclick="S.ctab='${k}';render()">${t(en, ar)}</button>`).join("")}</div>
    <div class="scroll"><table class="t"><tr><th>${t("Customer", "الزبون")}</th><th>${t("Orders", "الطلبات")}</th><th>${t("Spent", "المبلغ")}</th><th>${t("Last order", "آخر طلب")}</th><th>🎂</th><th>${t("Loyalty", "الولاء")}</th><th></th></tr>
    ${list.map(c => { const bd = daysToBirthday(c.dob), lp = c.orders % p.loyalty.every, due = c.orders >= p.loyalty.every && lp === 0;
      return `<tr><td><b>${esc(c.name)}</b>${c.registered ? " <span class='extag'>" + t("account", "حساب") + "</span>" : ""}<br><small class="note">${esc(c.mobile)}</small></td><td>${c.orders}</td><td>${aed(c.spent)}</td><td>${fdate(c.last)}</td><td>${c.dob ? (bd <= 30 ? `<b class="sale">${t(`in ${bd} days`, `بعد ${bd} يوم`)}</b>` : fdate(c.dob).replace(/ \d{4}$/, "")) : "-"}</td>
      <td><div class="lbar"><span style="width:${(due ? 1 : lp / p.loyalty.every) * 100}%"></span></div><small>${due ? "🎁 " + t("gift due", "تستحق هدية") : `${lp}/${p.loyalty.every}`}</small></td>
      <td><a class="btn sm ghost" target="_blank" href="https://wa.me/971${esc(c.mobile.replace(/^0/, ""))}?text=${encodeURIComponent(bd <= 30 ? t(`Happy birthday from ${bname(p)}! 🎂 A small gift is waiting for you with your next order.`, `كل عام وأنت بخير من ${bname(p)}! 🎂 هدية صغيرة بانتظارك مع طلبك القادم.`) : due ? t(`Thank you for ${c.orders} orders! 🎁 Your next order comes with ${gift}.`, `شكراً على ${c.orders} طلبات! 🎁 طلبك القادم معه ${gift}.`) : t("Hello from " + bname(p), "مرحبا من " + bname(p)))}">${bd <= 30 ? "🎂" : due ? "🎁" : "💬"} ${t("Message", "راسل")}</a></td></tr>`; }).join("") || `<tr><td colspan="7" class="note">-</td></tr>`}</table></div></div>`;
};
VIEWS.reports = function () {
  const u = me(); if (!u || !["owner", "manager"].includes(role())) return VIEWS.login();
  const p = myBiz(), O = DB.orders.filter(o => o.biz === p.id), done = O.filter(o => o.status === "done"), SV = DB.saves.filter(s => s.biz === p.id), per = S.period, rt = S.rtab || "saves";
  const top = {}; done.forEach(o => o.items.forEach(x => { top[L(x)] = (top[L(x)] || 0) + (x.price - x.off) * x.q; }));
  const months = series(done, "createdAt", "month", l => Math.round(l.reduce((a, o) => a + o.total, 0)));
  const per2 = `<div class="tabs">${[["day", "Day", "يومي"], ["week", "Week", "أسبوعي"], ["month", "Month", "شهري"], ["year", "Year", "سنوي"]].map(([k, en, ar]) => `<button class="tab ${per === k ? "on" : ""}" onclick="S.period='${k}';render()">${t(en, ar)}</button>`).join("")}</div>`;
  return `<div class="card"><h2>${ic("chart")} ${t("Reports", "التقارير")} · ${esc(bname(p))}</h2><div class="tabs">${[["saves", "heart", "Who saved you", "من حفظك"], ["orders", "receipt", "Orders", "الطلبات"], ["sales", "chart", "Delivered sales", "المبيعات المسلّمة"]].map(([k, i, en, ar]) => `<button class="tab ${rt === k ? "on" : ""}" onclick="S.rtab='${k}';render()">${ic(i)} ${t(en, ar)}</button>`).join("")}</div></div>
  ${rt === "saves" ? `<div class="card"><h3>${ic("heart")} ${t("Buyers who saved your shop", "المشترون الذين حفظوا متجرك")}: ${SV.length}</h3>${per2}${bars(series(SV, "at", per), "#C8902E")}<p class="note">${t(`${SV.filter(s => NOW() - new Date(s.at) < 30 * DAY).length} new saves in the last 30 days.`, `${SV.filter(s => NOW() - new Date(s.at) < 30 * DAY).length} حفظ جديد في آخر 30 يوماً.`)}</p></div>` : ""}
  ${rt === "orders" ? `<div class="card"><h3>${ic("receipt")} ${t("Orders", "الطلبات")}: ${O.length} · ${t("delivered", "مسلّمة")} ${done.length} · ${ic("truck")} ${O.filter(o => o.method === "delivery").length} · ${ic("user")} ${O.filter(o => o.method === "pickup").length}</h3>${per2}${bars(series(O, "createdAt", per), "#6B3E26")}</div>` : ""}
  ${rt === "sales" ? `<div class="card"><h3>${ic("chart")} ${t("Delivered sales", "المبيعات المسلّمة")}: ${aed(done.reduce((a, o) => a + o.total, 0))}</h3><div class="kpis"><div class="kpi"><b>${done.length}</b>${t("delivered orders", "طلبات مسلّمة")}</div><div class="kpi"><b>${aed(done.length ? done.reduce((a, o) => a + o.total, 0) / done.length : 0)}</b>${t("average order", "متوسط الطلب")}</div><div class="kpi"><b>${aed(done.reduce((a, o) => a + o.discount, 0))}</b>${t("discounts given", "خصومات مقدمة")}</div><div class="kpi"><b>${customers(p.id).filter(c => c.orders > 1).length}</b>${t("repeat buyers", "مشترون متكررون")}</div></div>
    <h4>${t("Sales by month (AED)", "المبيعات حسب الشهر (درهم)")}</h4>${bars(months, "#3d8b3d")}
    <h4>${t("Top products", "أكثر المنتجات مبيعاً")}</h4>${Object.entries(top).sort((a, b) => b[1] - a[1]).map(([n, v]) => `<div class="hb"><span>${esc(n)}</span><i style="width:${v / Math.max(...Object.values(top)) * 100}%"></i><b>${aed(v)}</b></div>`).join("")}
    <button class="btn ghost" style="margin-top:12px" onclick="salesCSV()">${ic("down")} ${t("Download full report (Excel CSV)", "تحميل التقرير كاملاً (CSV لإكسل)")}</button></div>` : ""}`;
};
function salesCSV() {
  const p = myBiz(), q = v => '"' + String(v).replace(/"/g, '""') + '"';
  const rows = [["Order", "Date", "Status", "Customer", "Mobile", "Method", "Items", "Before discount", "Discount", "Total"]].concat(DB.orders.filter(o => o.biz === p.id).map(o => [o.code, new Date(o.createdAt).toLocaleString(), stName(o.status), o.name, o.mobile, o.method, o.items.map(x => x.en + " x" + x.q).join("; "), o.subtotal, o.discount, o.total]));
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + rows.map(r => r.map(q).join(",")).join("\r\n")], { type: "text/csv" })); a.download = `zabayen-${p.id}-report.csv`; a.click();
}

/* ---------- admin control room ---------- */
VIEWS.admin = function () {
  const u = me(); if (!u || role() !== "admin") return VIEWS.login();
  const admins = DB.users.filter(x => x.kind === "admin" && x.status === "active"), tab = S.atab, pend = DB.users.filter(x => x.status === "pending").length + DB.businesses.filter(b => !b.approved).length;
  const typeName = x => t(ROLES[x.kind].en, ROLES[x.kind].ar);
  let body = "";
  if (tab === "users") { const f = S.ufilter || "all", list = DB.users.filter(x => f === "all" || x.kind === f || (f === "pending" && x.status === "pending"));
    body = `<div class="tabs">${[["all", "All", "الكل"], ["pending", "Waiting", "بانتظار"], ["buyer", "Buyers", "المشترون"], ["owner", "Owners", "أصحاب المشاريع"], ["manager", "Managers", "المدراء"], ["organiser", "Organisers", "المنظمون"], ["admin", "Admins", "المشرفون"]].map(([k, en, ar]) => `<button class="tab ${f === k ? "on" : ""}" onclick="S.ufilter='${k}';render()">${t(en, ar)}</button>`).join("")}</div>
    <div class="scroll"><table class="t"><tr><th>${t("Name", "الاسم")}</th><th>${t("Type", "النوع")}</th><th>${t("Business / position", "المشروع / المنصب")}</th><th>${t("Status", "الحالة")}</th><th></th></tr>
    ${list.map(x => `<tr><td><b>${esc(x.name)}</b><br><small class="note">@${esc(x.username)}${x.mobile ? " · " + esc(x.mobile) : ""}</small></td><td>${typeName(x)}</td><td>${(x.biz || []).map(id => esc(bname(biz(id)))).join(", ")}${x.position ? `<br><small class="note">${esc(x.position)}</small>` : ""}</td><td>${{ active: "✅ " + t("Active", "فعّال"), pending: "⏳ " + t("Waiting", "بانتظار"), disabled: "⛔ " + t("Stopped", "موقوف") }[x.status]}</td>
      <td>${x.username === u.username ? `<span class="note">${t("you", "أنت")}</span>` : x.status === "active" ? `<button class="btn sm ghost" onclick="setStatus('${x.username}','disabled')">${t("Stop access", "إيقاف")}</button>` : `<button class="btn sm green" onclick="setStatus('${x.username}','active')">${ic("check")} ${x.status === "pending" ? t("Approve", "موافقة") : t("Turn on", "تفعيل")}</button>`}${x.username !== u.username && !x.demo ? ` <button class="btn sm ghost" onclick="removeUser('${x.username}')">🗑️</button>` : ""}</td></tr>`).join("")}</table></div>
    ${addAccessForm("manager", "")}${addAccessForm("admin", "")}`; }
  if (tab === "biz") body = DB.businesses.map(b => { const o = DB.users.find(x => x.username === b.owner), mg = DB.users.filter(x => x.kind === "manager" && (x.biz || []).includes(b.id));
    return `<div class="item" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span style="font-size:30px">${cat(b.cat).icon}</span><div style="flex:1"><b>${esc(bname(b))}</b>${b.example ? ` <span class="extag">${t("example", "تجريبي")}</span>` : ""}<div class="meta">${ic("store")} ${esc(o ? o.name : b.owner)}${mg.length ? " · 🤝 " + mg.map(m => esc(m.name)).join(", ") : ""} · ${b.products.length} ${t("products", "منتجات")} · ${DB.orders.filter(x => x.biz === b.id).length} ${t("orders", "طلبات")} · ${ic("heart")} ${DB.saves.filter(s => s.biz === b.id).length}</div></div>
      ${b.approved ? `<span class="badge" style="background:#3d8b3d">${t("Live", "ظاهر")}</span>` : `<button class="btn sm green" onclick="approve('${b.id}')">${ic("check")} ${t("Approve (licence checked)", "موافقة (تم التحقق من الرخصة)")}</button>`}<a class="btn sm ghost" href="#/p/${b.id}">👁️</a></div>`; }).join("");
  if (tab === "fests") body = DB.festivals.map(f => festRow(f, true)).join("");
  if (tab === "orders") body = DB.orders.slice(-25).reverse().map(o => orderItem(o, "", true)).join("");
  return `<div class="adminbar">${ic("control")} ${t("Logged in as", "مسجّل باسم")} <b>${esc(u.name)}</b>${u.position ? " · " + esc(u.position) : ""}<span class="others">${t("Admins", "المشرفون")}: ${admins.map(a => `<span class="achip ${a.username === u.username ? "me" : ""}">${esc(a.name.split(" ")[0])}</span>`).join("")}</span> <button class="btn ghost sm" onclick="if(confirm(t('Reset demo data?','إعادة ضبط البيانات التجريبية؟'))){Promise.resolve(seed()).then(()=>{logout();});}">${ic("repeat")} ${t("Reset demo data", "إعادة ضبط البيانات")}</button></div>
    <div class="kpis"><div class="kpi"><b>${DB.businesses.length}</b>${t("businesses", "مشاريع")}</div><div class="kpi"><b>${DB.users.length}</b>${t("accounts", "حسابات")}</div><div class="kpi bad"><b>${pend}</b>${t("waiting for approval", "بانتظار الموافقة")}</div><div class="kpi"><b>${DB.orders.length}</b>${t("orders", "طلبات")}</div></div>
    <div class="tabs">${[["users", "users", "People and access", "الأشخاص والصلاحيات"], ["biz", "store", "Businesses", "المشاريع"], ["fests", "calendar", "Festivals", "المهرجانات"], ["orders", "receipt", "Orders", "الطلبات"]].map(([k, i, en, ar]) => `<button class="tab ${tab === k ? "on" : ""}" onclick="S.atab='${k}';render()">${ic(i)} ${t(en, ar)}</button>`).join("")}</div><div class="card">${body}</div>`;
};
function approve(id) { biz(id).approved = true; save(); toast("✔", t("Business approved and visible to buyers.", "تمت الموافقة على المشروع وأصبح ظاهراً.")); render(); }
function removeUser(un) { if (!confirm(t("Remove this account?", "حذف هذا الحساب؟"))) return; DB.users = DB.users.filter(x => x.username !== un); save(); render(); }

/* ---------- sign in / join ---------- */
VIEWS.login = function () {
  const reg = !!S.showRegister, k = S.loginKind || "buyer", R = reg ? ROLES[k] : { i: "user", en: "Welcome back", ar: "أهلاً بعودتك", d: ["Buyers, business owners, managers, festival organisers and admins all sign in here.", "المشترون وأصحاب المشاريع والمدراء ومنظمو المهرجانات والمشرفون يدخلون من هنا."] };
  if (reg && k === "owner") return VIEWS.joinbiz();
  const sel = `<label>${t("I am a", "أنا")}</label><select id="rKind" onchange="S.loginKind=this.value;render()">${Object.entries(ROLES).map(([v, x]) => `<option value="${v}" ${v === k ? "selected" : ""}>${t(x.en, x.ar)}</option>`).join("")}</select>`;
  const extra = !reg ? "" : k === "buyer" ? `<div><label>${t("Mobile", "الجوال")}</label><input id="rMobile" inputmode="tel" placeholder="05x xxx xxxx"></div><div><label>${t("Birthday (optional)", "تاريخ الميلاد (اختياري)")}</label><input id="rDob" type="date"></div><p class="note" style="grid-column:1/-1;margin:0">${ic("lock")} ${t("Your mobile goes only to businesses you order from. Your birthday is shown only if you agree in your profile. You can delete your account any time.", "رقمك يذهب فقط للمشاريع التي تطلب منها. تاريخ ميلادك لا يظهر إلا بموافقتك في ملفك. يمكنك حذف حسابك في أي وقت.")}</p>`
    : k === "manager" ? `<div><label>${t("Which business?", "أي مشروع؟")}</label><select id="rBiz">${DB.businesses.map(b => `<option value="${b.id}">${esc(bname(b))}</option>`).join("")}</select></div><div><label>${t("Your relation or position", "صلتك أو منصبك")}</label><input id="rPos" placeholder="${t("e.g. Son of the owner", "مثال: ابن صاحبة المشروع")}"></div>`
    : k === "organiser" ? `<div><label>${t("Festival or organisation name", "اسم المهرجان أو الجهة")}</label><input id="rPos" placeholder="${t("e.g. Liwa events team", "مثال: فريق فعاليات ليوا")}"></div>`
    : `<div><label>${t("Position in the Zabayen team", "منصبك في فريق زباين")}</label><input id="rPos" placeholder="${t("e.g. Business support", "مثال: دعم المشاريع")}"></div>`;
  return `<div class="auth"><div class="authside"><div class="bigic">${ic(R.i)}</div><h2>${t(R.en, R.ar)}</h2><p>${esc(t(...R.d))}</p></div>
    <div class="authform"><div class="authtabs"><button class="${reg ? "" : "on"}" onclick="S.showRegister=false;render()">${t("Sign in", "الدخول")}</button><button class="${reg ? "on" : ""}" onclick="S.showRegister=true;render()">${t("Join", "تسجيل جديد")}</button></div>
    ${reg ? sel : `<p class="note" style="margin:4px 0 0">${t("Sign in with your username and password. We open the right page for your account.", "ادخل باسم المستخدم وكلمة المرور، ونفتح لك الصفحة المناسبة لحسابك.")}</p>`}<div class="two">${reg ? `<div><label>${t("Full name", "الاسم الكامل")}</label><input id="rName" autocomplete="name"></div>` : ""}<div><label>${t("Username", "اسم المستخدم")}</label><input id="lUser" autocomplete="username" autocapitalize="none"></div>
    <div><label>${t("Password", "كلمة المرور")}</label><input id="lPass" type="password" autocomplete="${reg ? "new-password" : "current-password"}" onkeydown="if(event.key==='Enter')${reg ? "doRegister()" : "doLogin()"}"></div>${extra}</div>
    ${reg && k === "buyer" ? `<label class="check"><input type="checkbox" id="rDobOk"> ${t("Businesses I order from may see my birthday to send a greeting or gift.", "يمكن للمشاريع التي أطلب منها رؤية تاريخ ميلادي لإرسال تهنئة أو هدية.")}</label>` : ""}
    <button class="btn w ${k === "buyer" ? "green" : ""}" style="margin-top:12px" onclick="${reg ? "doRegister()" : "doLogin()"}">${reg ? (k === "buyer" ? t("Create my free account", "أنشئ حسابي المجاني") : t("Send request for approval", "إرسال الطلب للموافقة")) : t("Sign in", "دخول")}</button>
    ${k === "buyer" ? `<div class="orrow"><button class="btn sm ghost" disabled>G ${t("Continue with Google (coming soon)", "المتابعة بحساب Google (قريباً)")}</button><span class="note">${t("You can order without an account.", "يمكنك الطلب بدون حساب.")}</span></div>` : ""}</div></div>`;
};
VIEWS.joinbiz = function () {
  return `<div class="joinbiz"><div class="jside"><div class="bigic">${ic("store")}</div><h2>${t("Register your home business", "سجّل مشروعك المنزلي")}</h2>
    <ol class="jsteps"><li><span>${ic("store")}</span>${t("Tell us about your business", "عرّفنا بمشروعك")}</li><li><span>${ic("qr")}</span>${t("Your QR card is made straight away", "بطاقة QR جاهزة فوراً")}</li><li><span>${ic("check")}</span>${t("We check your licence and turn your shop on", "نتحقق من رخصتك ونفعّل متجرك")}</li><li><span>${ic("bag")}</span>${t("Add products with photos and discounts", "أضف منتجاتك بالصور والخصومات")}</li></ol>
    <p class="note" style="color:#fff">${t("Free during the pilot. Selling online in Abu Dhabi needs a Tajer licence.", "مجاني خلال التجربة. البيع عبر الإنترنت في أبوظبي يحتاج رخصة تاجر.")}</p></div>
    <div class="jform"><div class="authtabs"><button onclick="S.showRegister=false;render()">${t("Sign in", "الدخول")}</button><button class="on">${t("Join as business owner", "تسجيل صاحب مشروع")}</button></div>
    <div class="three"><div><label>${t("Business name", "اسم المشروع")}</label><input id="bName"></div><div><label>${t("Category", "الفئة")}</label><select id="bCat">${Object.entries(ZABAYEN.categories).map(([k, v]) => `<option value="${k}">${v.icon} ${t(v.en, v.ar)}</option>`).join("")}</select></div><div><label>${t("Area", "المنطقة")}</label><select id="bArea">${Object.entries(ZABAYEN.areas).map(([k, v]) => `<option value="${k}">${t(v.en, v.ar)}</option>`).join("")}</select></div>
    <div><label>${t("Your name", "اسمك")}</label><input id="rName"></div><div><label>${t("WhatsApp number", "رقم الواتساب")}</label><input id="bWa" inputmode="tel" placeholder="05x xxx xxxx"></div><div><label>${t("Shop address or pickup point", "عنوان المتجر أو نقطة الاستلام")}</label><input id="bAddr"></div>
    <div><label>${t("Username", "اسم المستخدم")}</label><input id="lUser" autocapitalize="none"></div><div><label>${t("Password", "كلمة المرور")}</label><input id="lPass" type="password"></div></div>
    <label>${t("One line about your business", "سطر عن مشروعك")}</label><input id="bStory" placeholder="${t("e.g. Fresh luqaimat made at home for gatherings", "مثال: لقيمات طازجة من البيت للعزايم")}">
    ${socEditor(S.socDraft || [{ type: "instagram", url: "" }])}
    <button class="btn w" style="margin-top:12px" onclick="doRegisterBiz()">${ic("store")} ${t("Register my business", "سجّل مشروعي")}</button></div></div>`;
};
function doLogin() {
  const un = $("lUser").value.trim().toLowerCase(), pw = $("lPass").value, u = DB.users.find(x => x.username === un);
  if (!u || u.hash !== hashPw(un, pw)) return toast(t("Sign in", "الدخول"), t("Wrong username or password.", "اسم المستخدم أو كلمة المرور غير صحيحة."));
  if (u.status === "pending") return toast("⏳", t("Your account is waiting for approval.", "حسابك بانتظار الموافقة."));
  if (u.status === "disabled") return toast("⛔", t("This account was stopped.", "تم إيقاف هذا الحساب."));
  const rs = (u.roles || []).filter(r => ROLES[r]);
  if (!rs.length) return toast("⚠️", t("This account has no access yet. Ask an admin.", "هذا الحساب ما له صلاحية بعد. تواصل مع المشرف."));
  if (rs.length > 1) return chooseRole(u, rs);
  startAs(un, rs[0]);
}
function regBase() {
  const name = $("rName").value.trim(), un = $("lUser").value.trim().toLowerCase(), pw = $("lPass").value;
  if (!name || !un || !pw) { toast(t("Almost there", "باقي خطوة"), t("Fill in name, username and password.", "اكتب الاسم واسم المستخدم وكلمة المرور.")); return null; }
  if (!/^[a-z0-9._-]{3,20}$/.test(un)) { toast(t("Username", "اسم المستخدم"), t("Use 3 to 20 English letters or numbers.", "استخدم من 3 إلى 20 حرفاً إنجليزياً أو رقماً.")); return null; }
  if (pw.length < 6) { toast(t("Password", "كلمة المرور"), t("At least 6 characters.", "6 أحرف على الأقل.")); return null; }
  if (DB.users.some(x => x.username === un)) { toast(t("Username", "اسم المستخدم"), t("This username is taken.", "اسم المستخدم مستخدم من قبل.")); return null; }
  return { name: name.slice(0, 60), username: un, hash: hashPw(un, pw), createdAt: iso(NOW()), mobile: "", position: "", biz: [], dob: "", dobOk: false, contact: "whatsapp" };
}
function doRegister() {
  const k = S.loginKind || "buyer", b = regBase(); if (!b) return; const v = id => (($(id) || {}).value || "").trim();
  if (k === "buyer") { DB.users.push(Object.assign(b, { kind: "buyer", roles: ["buyer"], mobile: v("rMobile"), dob: v("rDob"), dobOk: !!($("rDobOk") || {}).checked, status: "active" })); save(); S.showRegister = false; return startAs(b.username, "buyer"); }
  DB.users.push(Object.assign(b, { kind: k, roles: [k], biz: k === "manager" ? [v("rBiz")] : [], position: v("rPos"), status: "pending" })); save(); S.showRegister = false;
  modal(`<div class="welcome"><div class="wic">📨</div><h2>${t("Request sent", "تم إرسال الطلب")}</h2><p>${k === "manager" ? t("The business owner or a Zabayen admin will give you access. Then sign in with the same username.", "سيعطيك صاحب المشروع أو مشرف زباين الصلاحية، ثم ادخل بنفس اسم المستخدم.") : t("Another admin will approve you. Then sign in with the same username.", "سيوافق عليك مشرف آخر، ثم ادخل بنفس اسم المستخدم.")}</p><button class="btn w" onclick="closeModal();render()">${t("OK", "حسناً")}</button></div>`);
}
function doRegisterBiz() {
  const b = regBase(); if (!b) return; const v = id => (($(id) || {}).value || "").trim();
  if (!v("bName") || !v("bWa")) return toast("🧺", t("Write the business name and WhatsApp number.", "اكتب اسم المشروع ورقم الواتساب."));
  const id = (v("bName").toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 14) || "biz") + Math.floor(Math.random() * 90 + 10);
  DB.businesses.push({ id, owner: b.username, en: v("bName"), ar: v("bName"), cat: v("bCat"), area: v("bArea"), whatsapp: "971" + v("bWa").replace(/\D/g, "").replace(/^0/, ""), socials: readSoc(), address: v("bAddr"), addressAr: v("bAddr"), map: "https://maps.google.com/?q=" + encodeURIComponent(v("bAddr") || L(area(v("bArea")))),
    storyEn: v("bStory"), storyAr: v("bStory"), approved: false, example: false, createdAt: iso(NOW()), bank: null, loyalty: { every: 5, gift: { en: "a free gift", ar: "هدية مجانية" } }, products: [] });
  DB.users.push(Object.assign(b, { kind: "owner", roles: ["owner"], biz: [id], mobile: v("bWa"), status: "active" })); save(); S.showRegister = false; S.tab = "qr";
  startAs(b.username, "owner");
}
function chooseRole(u, rs) {
  modal(`<h2>${t(`Welcome, ${esc(u.name)}`, `أهلاً ${esc(u.name)}`)}</h2><p>${t("Continue as:", "تابع بصفتك:")}</p>
    ${rs.map(r => `<button class="type" style="width:100%;margin-bottom:10px" onclick="startAs('${u.username}','${r}')"><span class="ric">${ic(ROLES[r].i)}</span><b>${t(ROLES[r].en, ROLES[r].ar)}</b></button>`).join("")}`);
}
function greet() { const h = new Date().getHours(); return h < 12 ? t("Good morning", "صباح الخير") : t("Good evening", "مساء الخير"); }
function startAs(un, r) {
  S.session = { username: un, role: r }; store.set("dy_session", S.session); closeModal(); S.view = "owner"; S.tab = r === "owner" && S.tab === "qr" ? "qr" : "orders"; S.atab = "users";
  location.hash = { admin: "#/admin", owner: "#/biz", manager: "#/biz", buyer: "#/saved", organiser: "#/fest" }[r]; render();
  welcome(r);
}
function welcome(r) {
  const u = me(), first = esc(u.name.split(" ")[0]), p = ["owner", "manager"].includes(r) ? myBiz() : null;
  const body = {
    buyer: () => [t(`${greet()}, ${first}!`, `${greet()} يا ${first}!`), t(`You saved ${savedBy(u.username).length} businesses. They are all in My businesses, with your past orders ready to repeat.`, `حفظت ${savedBy(u.username).length} مشاريع، وكلها في مشاريعي مع طلباتك السابقة جاهزة للتكرار.`), `<button class="btn green" onclick="closeModal()">${ic("heart")} ${t("My businesses", "مشاريعي")}</button>`],
    owner: () => { const o = DB.orders.filter(x => x.biz === p.id && x.status !== "done").length; return [t(`${greet()}, ${first}`, `${greet()} يا ${first}`), p.approved ? t(`${o} open orders and ${DB.saves.filter(s => s.biz === p.id && NOW() - new Date(s.at) < 7 * DAY).length} new saves this week for ${bname(p)}.`, `${o} طلبات مفتوحة و${DB.saves.filter(s => s.biz === p.id && NOW() - new Date(s.at) < 7 * DAY).length} حفظ جديد هذا الأسبوع لـ${bname(p)}.`) : t("Your QR card is ready. We will check your licence and turn your shop on soon.", "بطاقة QR جاهزة. سنتحقق من رخصتك ونفعّل متجرك قريباً."), `<button class="btn" onclick="closeModal()">${ic("store")} ${t("Open my business", "افتح مشروعي")}</button>`]; },
    manager: () => [t(`${greet()}, ${first}`, `${greet()} يا ${first}`), t(`You are managing ${bname(p)}${u.position ? " as " + u.position : ""}.`, `أنت تدير ${bname(p)}${u.position ? " بصفتك " + u.position : ""}.`), `<button class="btn" onclick="closeModal()">${ic("users")} ${t("Start", "ابدأ")}</button>`],
    organiser: () => { const mine = DB.festivals.filter(f => f.organiser === u.username), w = mine.reduce((a, f) => a + f.apps.filter(x => x.status === "pending").length, 0);
      return [t(`${greet()}, ${first}`, `${greet()} يا ${first}`), t(`You have ${mine.length} festivals and ${w} businesses waiting for your answer.`, `عندك ${mine.length} مهرجانات و${w} مشاريع بانتظار ردك.`), `<button class="btn" onclick="closeModal()">${ic("calendar")} ${t("My festivals", "مهرجاناتي")}</button>`]; },
    admin: () => [t(`${greet()}, ${first}`, `${greet()} يا ${first}`), t(`${DB.users.filter(x => x.status === "pending").length} people and ${DB.businesses.filter(b => !b.approved).length} businesses wait for approval.`, `${DB.users.filter(x => x.status === "pending").length} أشخاص و${DB.businesses.filter(b => !b.approved).length} مشاريع بانتظار الموافقة.`), `<button class="btn" onclick="closeModal()">${ic("control")} ${t("Open the control room", "افتح غرفة التحكم")}</button>`]
  }[r]();
  modal(`<div class="welcome"><div class="wic">${ic(ROLES[r].i, "big")}</div><div class="note">${t(ROLES[r].en, ROLES[r].ar)}${u.position ? " · " + esc(u.position) : ""}</div><h2>${body[0]}</h2><p>${body[1]}</p><div class="row" style="justify-content:center">${body[2]}</div></div>`);
}
function logout() { closeModal(); S.session = null; store.set("dy_session", null); location.hash = "#/"; render(); }

/* ---------- festivals and markets ---------- */
/* festival organisers add festivals (dates, place, map); business owners ask to join; the organiser accepts; buyers and visitors see where businesses will be */
const dayStart = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
function seedFestivals() {
  return ZABAYEN.festivals.map(f => { const s = dayStart(NOW() + f.startDay * DAY), e = new Date(s.getTime() + (f.days - 1) * DAY);
    const apps = f.joined.map(b => ({ biz: b, status: "accepted", at: iso(s.getTime() - 20 * DAY), needs: "stall", note: "" }))
      .concat(f.waiting.map(b => ({ biz: b, status: "pending", at: iso(NOW() - 2 * DAY), needs: "table", note: "" })));
    return { id: f.id, en: f.en, ar: f.ar, place: f.place, placeAr: f.placeAr, emirate: f.emirate, map: f.map, start: iso(s), end: iso(e), hours: f.hours, hoursAr: f.hoursAr,
      stalls: f.stalls, fee: f.fee, feeAr: f.feeAr, about: f.about, aboutAr: f.aboutAr, regOpen: f.startDay > -10 && f.startDay + f.days > 0, regLink: "", organiser: "organiser", example: true, apps }; });
}
/* older saved data: add festivals, the organiser account, and link the stall events */
function upgradeData() {
  let ch = false;
  if (!DB.festivals) { DB.festivals = seedFestivals(); ch = true; }
  const n0 = DB.users.length; DB.users = DB.users.filter(u => !(u.demo && u.username === "judge")); if (DB.users.length !== n0) ch = true;
  ZABAYEN.demoAccounts.filter(a => !DB.users.some(u => u.username === a.username)).forEach(a => { DB.users.push(mkUser(a)); ch = true; });
  (DB.events || []).forEach(e => { if (e.fest === undefined) { e.fest = /Liwa Village/.test(e.where || "") ? "wintersouq" : ""; ch = true; } });
  if (ch) save();
}
const fest = id => DB.festivals.find(f => f.id === id);
const festState = f => { const n = NOW(); return n < new Date(f.start).getTime() ? "soon" : n > new Date(f.end).getTime() + DAY - 1 ? "ended" : "on"; };
const festDays = f => Math.round((new Date(f.end) - new Date(f.start)) / DAY) + 1;
const festBiz = f => f.apps.filter(a => a.status === "accepted").map(a => biz(a.biz)).filter(b => b && b.approved);
function festChip(f) {
  const st = festState(f), n = NOW();
  if (st === "on") { const left = Math.ceil((new Date(f.end).getTime() + DAY - n) / DAY); return `<span class="fchip on">● ${t("On now", "قائم الآن")} · ${left === 1 ? t("last day", "آخر يوم") : t(`${left} days left`, `باقي ${left} أيام`)}</span>`; }
  if (st === "soon") { const d = Math.ceil((new Date(f.start).getTime() - n) / DAY); return `<span class="fchip soon">${ic("calendar")} ${d <= 1 ? t("Starts tomorrow", "يبدأ غداً") : t(`Starts in ${d} days`, `يبدأ بعد ${d} أيام`)}</span>`; }
  return `<span class="fchip ended">${t("Ended", "انتهى")}</span>`;
}
const fRange = f => `${fdate(f.start)} - ${fdate(f.end)} · ${festDays(f)} ${festDays(f) === 1 ? t("day", "يوم") : t("days", "أيام")}`;
function festCard(f) {
  const bs = festBiz(f);
  return `<a class="fcard ${festState(f)}" href="#/f/${f.id}"><div class="fctop">${festChip(f)}${f.example ? `<span class="extag">${t("example", "تجريبي")}</span>` : ""}</div>
    <b class="fname">${esc(t(f.en, f.ar))}</b><span class="fmeta">${ic("calendar")} ${fRange(f)}</span><span class="fmeta">${ic("pin")} ${esc(t(f.place, f.placeAr))}</span>
    <span class="fbiz"><span class="ficons">${bs.slice(0, 5).map(b => `<i title="${esc(bname(b))}">${cat(b.cat).icon}</i>`).join("")}</span>${bs.length} ${bs.length === 1 ? t("home business", "مشروع منزلي") : t("home businesses", "مشاريع منزلية")}</span></a>`;
}
const festSorted = () => DB.festivals.slice().sort((a, b) => ({ on: 0, soon: 1, ended: 2 }[festState(a)] - { on: 0, soon: 1, ended: 2 }[festState(b)]) || (festState(a) === "ended" ? b.start.localeCompare(a.start) : a.start.localeCompare(b.start)));
/* home page: where to find home businesses this season */
function festHome() {
  const list = festSorted().filter(f => festState(f) !== "ended").slice(0, 3), r = role();
  return `<section class="festhome"><div class="fhhead"><div><span class="fhkick">${ic("calendar")} ${t("Festivals and markets", "المهرجانات والأسواق")}</span><h2>${t("Where to meet them this season", "وين تلقاهم هالموسم")}</h2>
    <p>${t("Visiting the UAE or living here? See which festivals are on, where, for how many days, and which home businesses will be there.", "زائر للإمارات أو ساكن فيها؟ شوف أي المهرجانات قائمة، ووين، وكم يوم، وأي المشاريع المنزلية موجودة فيها.")}</p></div>
    <a class="btn ghost sm" href="#/festivals">${t("All festivals", "كل المهرجانات")} ${ic("arrow")}</a></div>
    <div class="fgrid">${list.map(festCard).join("") || `<p class="note">${t("No festivals coming up yet.", "لا توجد مهرجانات قادمة بعد.")}</p>`}</div>
    ${["owner", "manager"].includes(r) ? `<p class="note fhcta">${ic("store")} ${t("Have a stall? Open a festival and tap Join this festival.", "عندك بسطة؟ افتح المهرجان واضغط انضم للمهرجان.")}</p>` : !r ? `<p class="note fhcta">${ic("calendar")} ${t("Organising a festival or market?", "تنظم مهرجاناً أو سوقاً؟")} <a href="#/login" onclick="S.loginKind='organiser';S.showRegister=true">${t("Add it free", "أضفه مجاناً")}</a></p>` : ""}</section>`;
}
/* on a business page: the festivals it is at */
function findUsAt(p) {
  const fs = DB.festivals.filter(f => festState(f) !== "ended" && f.apps.some(a => a.biz === p.id && a.status === "accepted"));
  return fs.length ? `<div class="findus">${ic("pin")} <b>${t("Find us at", "تلقانا في")}:</b> ${fs.map(f => `<a href="#/f/${f.id}">${esc(t(f.en, f.ar))} <small>(${festState(f) === "on" ? t("on now", "قائم الآن") : fdate(f.start)})</small></a>`).join(" ")}</div>` : "";
}
VIEWS.festivals = function () {
  const fl = S.ffilter || "all", fb = S.fbiz || "";
  let list = festSorted().filter(f => fl === "all" || festState(f) === fl);
  if (fb) list = list.filter(f => f.apps.some(a => a.biz === fb && a.status === "accepted"));
  const ev = DB.events.filter(e => !e.fest && e.end >= iso(NOW()));
  return `<div class="card fpage"><h1>${ic("calendar")} ${t("Festivals and markets", "المهرجانات والأسواق")}</h1>
    <p class="note">${t("Dates, places, opening hours and the home businesses at each one. Tap a festival for the map and the full list.", "التواريخ والأماكن وأوقات الدوام والمشاريع المنزلية في كل مهرجان. اضغط على المهرجان للخريطة والقائمة الكاملة.")}</p>
    <div class="ffilters"><div class="tabs">${[["all", "All", "الكل"], ["on", "On now", "قائم الآن"], ["soon", "Coming soon", "قريباً"], ["ended", "Ended", "انتهى"]].map(([k, en, ar]) => `<button class="tab ${fl === k ? "on" : ""}" onclick="S.ffilter='${k}';render()">${t(en, ar)}</button>`).join("")}</div>
    <label class="fbizsel">${ic("search")} <select onchange="S.fbiz=this.value;render()"><option value="">${t("Looking for a business? Choose it", "تدور مشروع معيّن؟ اختره")}</option>${DB.businesses.filter(b => b.approved).map(b => `<option value="${b.id}" ${fb === b.id ? "selected" : ""}>${cat(b.cat).icon} ${esc(bname(b))}</option>`).join("")}</select></label></div>
    ${fb ? `<p class="note">${t(`Festivals with ${bname(biz(fb))}:`, `المهرجانات التي فيها ${bname(biz(fb))}:`)} ${list.length} · <a href="#/festivals" onclick="S.fbiz='';">${t("Show all", "عرض الكل")}</a></p>` : ""}
    <div class="fgrid">${list.map(festCard).join("") || `<p class="note">${t("Nothing here.", "لا شيء هنا.")}</p>`}</div>
    ${role() === "organiser" ? "" : !role() ? `<p class="note" style="margin-top:12px">${ic("calendar")} ${t("Organising a festival or market?", "تنظم مهرجاناً أو سوقاً؟")} <a href="#/login" onclick="S.loginKind='organiser';S.showRegister=true">${t("Add it free as a festival organiser", "أضفه مجاناً كمنظم مهرجان")}</a></p>` : ""}</div>
    ${ev.length ? `<div class="card"><h2>${ic("sparkle")} ${t("Other stall events", "فعاليات أخرى في البسطات")}</h2>${ev.map(evItem).join("")}</div>` : ""}`;
};
const evItem = e => { const p = biz(e.biz), n = iso(NOW()); return p ? `<div class="item evitem"><div class="evtime">${e.start <= n ? `<span class="live">● ${t("LIVE", "مباشر")}</span>` : ftime(e.start)}</div><div style="flex:1"><b>${esc(t(e.en, e.ar))}</b><div class="meta">${cat(p.cat).icon} ${esc(bname(p))} · ${ic("pin")} ${esc(t(e.where, e.whereAr))}</div></div><a class="btn sm" href="#/p/${p.id}">${t("Open shop", "افتح المتجر")}</a></div>` : ""; };
VIEWS.f = function (r) {
  const f = fest(r.arg); if (!f) return `<div class="card"><p>${t("This festival was not found.", "لم يتم العثور على المهرجان.")}</p><a class="btn" href="#/festivals">${t("All festivals", "كل المهرجانات")}</a></div>`;
  const bs = festBiz(f), st = festState(f), ev = DB.events.filter(e => e.fest === f.id && e.end >= iso(NOW())), r0 = role(), u = me();
  let join = "";
  if (["owner", "manager"].includes(r0)) { const p = myBiz(), ap = p && f.apps.find(a => a.biz === p.id);
    join = !p ? "" : ap ? `<div class="joinstate ${ap.status}">${{ accepted: "✅ " + t("Your business is in this festival.", "مشروعك مشارك في هذا المهرجان."), pending: "⏳ " + t("Your request was sent. The organiser will answer soon.", "تم إرسال طلبك. سيرد المنظم قريباً."), declined: "⛔ " + t("The organiser could not accept your request this time.", "لم يتمكن المنظم من قبول طلبك هذه المرة.") }[ap.status]}</div>`
      : st === "ended" ? "" : !p.approved ? `<p class="note">${t("Your shop must be approved before joining festivals.", "يجب الموافقة على متجرك قبل الانضمام للمهرجانات.")}</p>`
      : f.regOpen ? `<button class="btn green w" onclick="joinFest('${f.id}')">${ic("plus")} ${t("Join this festival", "انضم للمهرجان")}</button>` : `<p class="note">${t("Registration is closed.", "التسجيل مغلق.")}</p>`; }
  else if (!r0 && st !== "ended" && f.regOpen) join = `<p class="note">${ic("store")} ${t("Have a home business?", "عندك مشروع منزلي؟")} <a href="#/login" onclick="S.loginKind='owner';S.showRegister=true">${t("Register it, then join this festival", "سجّله ثم انضم للمهرجان")}</a></p>`;
  const mine = r0 === "organiser" && u && f.organiser === u.username;
  return `<div class="fhero"><div class="fhtop">${festChip(f)}${f.example ? `<span class="extag">${t("example", "تجريبي")}</span>` : ""}</div><h1>${esc(t(f.en, f.ar))}</h1>
    <div class="ffacts"><div>${ic("calendar")}<span><b>${fdate(f.start)} - ${fdate(f.end)}</b><small>${festDays(f)} ${t("days", "أيام")}</small></span></div>
    <div>${ic("bell")}<span><b>${esc(t(f.hours, f.hoursAr))}</b><small>${t("Opening hours", "أوقات الدوام")}</small></span></div>
    <div>${ic("pin")}<span><b>${esc(t(f.place, f.placeAr))}</b><small>${esc(t(...ZABAYEN.emirates[f.emirate || 0]))}</small></span></div>
    <div>${ic("store")}<span><b>${bs.length} / ${f.stalls}</b><small>${t("home businesses / stalls", "مشاريع منزلية / بسطات")}</small></span></div></div>
    <div class="row fbtns"><a class="btn" target="_blank" rel="noopener" href="${esc(f.map)}">${ic("directions")} ${t("Directions", "الاتجاهات")}</a>${st !== "ended" ? `<button class="btn ghost" onclick="icsFest('${f.id}')">${ic("calendar")} ${t("Add to calendar", "أضف للتقويم")}</button>` : ""}<a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(t(f.en, f.ar) + " · " + fdate(f.start) + " - " + fdate(f.end) + " · " + siteBase().replace(/#.*$/, "") + "#/f/" + f.id)}">${ic("chat")} ${t("Share", "مشاركة")}</a>${mine ? `<a class="btn ghost" href="#/fest" onclick="S.fsel='${f.id}'">${ic("edit")} ${t("Manage", "إدارة")}</a>` : ""}</div></div>
    <div class="shopgrid"><div><div class="card"><h2>${ic("sparkle")} ${t("About", "عن المهرجان")}</h2><p>${esc(t(f.about, f.aboutAr))}</p><p class="note">${esc(t(f.fee, f.feeAr))}</p>${join}</div>
      ${ev.length ? `<div class="card"><h2>${ic("bell")} ${t("Happening at the stalls", "يحدث في البسطات")}</h2>${ev.map(evItem).join("")}</div>` : ""}</div>
    <div class="card"><h2>${ic("store")} ${t("Home businesses at this festival", "المشاريع المنزلية في المهرجان")}</h2>
      ${st === "ended" && bs.length ? `<p class="note">${t("This festival has ended, but you can still order from them all year.", "انتهى المهرجان، لكن تقدر تطلب منهم طول السنة.")}</p>` : ""}
      <div class="places">${bs.map(bizCard).join("") || `<p class="note">${t("No businesses confirmed yet.", "لم يتم تأكيد مشاريع بعد.")}</p>`}</div></div></div>`;
};
function joinFest(id) {
  const f = fest(id), p = myBiz();
  modal(`<h2>${ic("calendar")} ${t("Join", "الانضمام إلى")} ${esc(t(f.en, f.ar))}</h2><p class="note">${fdate(f.start)} - ${fdate(f.end)} · ${esc(t(f.place, f.placeAr))}</p>
    <label>${t("Business", "المشروع")}</label><input value="${esc(bname(p))}" disabled>
    <label>${t("What will you sell?", "ماذا ستبيع؟")}</label><textarea id="jfWhat">${esc(p.products.filter(x => x.available).map(x => L(x)).join(", "))}</textarea>
    <label>${t("What do you need?", "ماذا تحتاج؟")}</label><select id="jfNeeds"><option value="table">${t("A table only", "طاولة فقط")}</option><option value="stall">${t("A small stall", "بسطة صغيرة")}</option><option value="power">${t("A stall with electricity (food or lights)", "بسطة مع كهرباء (أكل أو إضاءة)")}</option></select>
    <label>${t("Days you can attend", "الأيام التي تقدر تحضرها")}</label><select id="jfDays"><option value="all">${t("All days", "كل الأيام")}</option><option value="weekends">${t("Weekends only", "نهاية الأسبوع فقط")}</option><option value="some">${t("Some days (write in the note)", "بعض الأيام (اكتبها في الملاحظة)")}</option></select>
    <label>${t("Note to the organiser (optional)", "ملاحظة للمنظم (اختياري)")}</label><input id="jfNote">
    <label class="check"><input type="checkbox" id="jfOk"> ${t("I will follow the festival rules and keep my stall clean.", "ألتزم بقوانين المهرجان وأحافظ على نظافة بسطتي.")}</label>
    ${f.regLink ? `<p class="note">${t("The organiser also has their own form:", "عند المنظم نموذج خاص أيضاً:")} <a target="_blank" rel="noopener" href="${esc(f.regLink)}">${t("open it", "افتحه")}</a></p>` : ""}
    <button class="btn green w" style="margin-top:10px" onclick="doJoinFest('${id}')">${t("Send my request", "أرسل طلبي")}</button>`);
}
function doJoinFest(id) {
  if (!$("jfOk").checked) return toast("⚠️", t("Please agree to the festival rules.", "يرجى الموافقة على قوانين المهرجان."));
  const f = fest(id), p = myBiz();
  f.apps.push({ biz: p.id, status: "pending", at: iso(NOW()), needs: $("jfNeeds").value, days: $("jfDays").value, what: $("jfWhat").value.trim().slice(0, 300), note: $("jfNote").value.trim().slice(0, 200) });
  save(); closeModal(); toast("📨", t("Request sent to the organiser.", "تم إرسال الطلب للمنظم.")); render();
}
function icsFest(id) {
  const f = fest(id), d = x => new Date(x).toISOString().slice(0, 10).replace(/-/g, ""), end = d(new Date(f.end).getTime() + DAY);
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Zabayen//Festivals//EN", "BEGIN:VEVENT", "UID:" + f.id + "@zabayen", "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z",
    "DTSTART;VALUE=DATE:" + d(f.start), "DTEND;VALUE=DATE:" + end, "SUMMARY:" + f.en, "LOCATION:" + f.place, "DESCRIPTION:" + f.hours + ". " + f.about, "URL:" + f.map, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = f.id + ".ics"; a.click();
}
/* festival organiser dashboard */
function festRow(f, admin) {
  const c = k => f.apps.filter(a => a.status === k).length, o = DB.users.find(x => x.username === f.organiser);
  return `<div class="item" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:200px"><b>${esc(t(f.en, f.ar))}</b> ${festChip(f)}<div class="meta">${fRange(f)} · ${ic("pin")} ${esc(t(f.place, f.placeAr))}${admin && o ? " · 🎪 " + esc(o.name) : ""}</div>
    <div class="meta">✅ ${c("accepted")} ${t("joined", "مشارك")} · ⏳ ${c("pending")} ${t("waiting", "بانتظار")} · ${f.regOpen ? t("Registration open", "التسجيل مفتوح") : t("Registration closed", "التسجيل مغلق")}</div></div>
    <a class="btn sm ghost" href="#/f/${f.id}">👁️</a>${admin ? "" : `<button class="btn sm" onclick="S.fsel='${f.id}';render()">${ic("users")} ${t("Requests", "الطلبات")}</button>`}</div>`;
}
VIEWS.fest = function () {
  const u = me(); if (!u || role() !== "organiser") return VIEWS.login();
  const mine = DB.festivals.filter(f => f.organiser === u.username), sel = mine.find(f => f.id === S.fsel);
  const needs = { table: t("Table only", "طاولة فقط"), stall: t("Small stall", "بسطة صغيرة"), power: t("Stall with electricity", "بسطة مع كهرباء") };
  const reqs = sel ? `<div class="card"><h2>${ic("users")} ${t("Requests for", "طلبات")} ${esc(t(sel.en, sel.ar))}</h2>
    <label class="check"><input type="checkbox" ${sel.regOpen ? "checked" : ""} onchange="fest('${sel.id}').regOpen=this.checked;save();render()"> ${t("Registration open for home businesses", "التسجيل مفتوح للمشاريع المنزلية")}</label>
    ${sel.apps.slice().reverse().map(a => { const b = biz(a.biz); return b ? `<div class="item" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span style="font-size:28px">${cat(b.cat).icon}</span><div style="flex:1;min-width:180px"><b>${esc(bname(b))}</b><div class="meta">${esc(L(cat(b.cat)))} · ${needs[a.needs] || ""}${a.days ? " · " + ({ all: t("All days", "كل الأيام"), weekends: t("Weekends", "نهاية الأسبوع"), some: t("Some days", "بعض الأيام") }[a.days]) : ""} · ${when(a.at)}</div>${a.what ? `<div class="meta">🛍️ ${esc(a.what)}</div>` : ""}${a.note ? `<div class="meta">💬 ${esc(a.note)}</div>` : ""}</div>
      ${a.status === "pending" ? `<button class="btn sm green" onclick="festDecide('${sel.id}','${a.biz}','accepted')">${ic("check")} ${t("Accept", "قبول")}</button><button class="btn sm ghost" onclick="festDecide('${sel.id}','${a.biz}','declined')">${t("Decline", "اعتذار")}</button>`
        : `<span class="badge" style="background:${a.status === "accepted" ? "#3d8b3d" : "#8a8a8a"}">${a.status === "accepted" ? t("Joined", "مشارك") : t("Declined", "معتذر")}</span>`}
      <a class="btn sm ghost" target="_blank" rel="noopener" href="https://wa.me/${esc(b.whatsapp)}">${ic("chat")}</a></div>` : ""; }).join("") || `<p class="note">${t("No requests yet.", "لا توجد طلبات بعد.")}</p>`}</div>` : "";
  const em = ZABAYEN.emirates.map((x, i) => `<option value="${i}">${esc(t(x[0], x[1]))}</option>`).join("");
  return `<div class="adminbar">${ic("calendar")} ${t("Festival organiser", "منظم مهرجان")}: <b>${esc(u.name)}</b>${u.position ? " · " + esc(u.position) : ""}</div>
    <div class="kpis"><div class="kpi"><b>${mine.length}</b>${t("festivals", "مهرجانات")}</div><div class="kpi bad"><b>${mine.reduce((a, f) => a + f.apps.filter(x => x.status === "pending").length, 0)}</b>${t("waiting for your answer", "بانتظار ردك")}</div><div class="kpi"><b>${mine.reduce((a, f) => a + f.apps.filter(x => x.status === "accepted").length, 0)}</b>${t("businesses joined", "مشاريع مشاركة")}</div></div>
    <div class="card"><h2>${ic("calendar")} ${t("My festivals", "مهرجاناتي")}</h2>${mine.map(f => festRow(f)).join("") || `<p class="note">${t("No festivals yet. Add your first one below.", "لا توجد مهرجانات بعد. أضف أول مهرجان بالأسفل.")}</p>`}</div>${reqs}
    <div class="card sub"><h2>${ic("plus")} ${t("Add a festival or market", "أضف مهرجاناً أو سوقاً")}</h2><div class="two">
      <div><label>${t("Name in English", "الاسم بالإنجليزية")}</label><input id="fEn"></div><div><label>${t("Name in Arabic", "الاسم بالعربية")}</label><input id="fAr" dir="rtl"></div>
      <div><label>${t("Place", "المكان")}</label><input id="fPlace" placeholder="${t("e.g. Mirfa corniche", "مثال: كورنيش المرفأ")}"></div><div><label>${t("Emirate", "الإمارة")}</label><select id="fEm">${em}</select></div>
      <div><label>${t("Starts", "يبدأ")}</label><input id="fS" type="date"></div><div><label>${t("Ends", "ينتهي")}</label><input id="fE" type="date"></div>
      <div><label>${t("Opening hours", "أوقات الدوام")}</label><input id="fH" placeholder="${t("e.g. 4 pm - 11 pm daily", "مثال: يومياً ٤ عصراً - ١١ مساءً")}"></div><div><label>${t("Number of stalls", "عدد البسطات")}</label><input id="fN" type="number" value="30"></div>
      <div><label>${t("Google Maps link", "رابط خرائط Google")}</label><input id="fMap" placeholder="https://maps.google.com/..."></div><div><label>${t("Your own registration form (optional)", "نموذج التسجيل الخاص بك (اختياري)")}</label><input id="fReg" placeholder="https://"></div></div>
      <label>${t("About the festival", "عن المهرجان")}</label><textarea id="fAbout"></textarea>
      <button class="btn w" style="margin-top:10px" onclick="addFest()">${ic("plus")} ${t("Add festival", "أضف المهرجان")}</button></div>`;
};
function festDecide(id, b, st) { const a = fest(id).apps.find(x => x.biz === b); a.status = st; a.decidedAt = iso(NOW()); save(); toast(st === "accepted" ? "✅" : "✔", st === "accepted" ? t("Accepted. The business now shows on the festival page.", "تم القبول. يظهر المشروع الآن في صفحة المهرجان.") : t("Request declined.", "تم الاعتذار عن الطلب.")); render(); }
function addFest() {
  const v = id => (($(id) || {}).value || "").trim();
  if (!v("fEn") || !v("fS") || !v("fE") || !v("fPlace")) return toast("🎪", t("Write the name, place and dates.", "اكتب الاسم والمكان والتواريخ."));
  if (v("fE") < v("fS")) return toast("📅", t("The end date is before the start date.", "تاريخ النهاية قبل تاريخ البداية."));
  const link = x => /^https:\/\//.test(x) ? x : "";
  const f = { id: v("fEn").toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 16) + Math.floor(Math.random() * 90 + 10), en: v("fEn"), ar: v("fAr") || v("fEn"), place: v("fPlace"), placeAr: v("fPlace"), emirate: +v("fEm") || 0,
    map: link(v("fMap")) || "https://maps.google.com/?q=" + encodeURIComponent(v("fPlace")), start: iso(new Date(v("fS") + "T00:00").getTime()), end: iso(new Date(v("fE") + "T00:00").getTime()), hours: v("fH"), hoursAr: v("fH"),
    stalls: +v("fN") || 30, fee: "", feeAr: "", about: v("fAbout").slice(0, 500), aboutAr: v("fAbout").slice(0, 500), regOpen: true, regLink: link(v("fReg")), organiser: me().username, example: false, apps: [] };
  DB.festivals.push(f); S.fsel = f.id; save(); toast("🎪", t("Festival added. Visitors and businesses can see it now.", "تمت إضافة المهرجان ويظهر الآن للزوار والمشاريع.")); render();
}

if (!DB) seed();
upgradeData();
if (S.session && !me()) { S.session = null; store.set("dy_session", null); }
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
/* privacy, inside the app (the full version stays in docs/PRIVACY.md) */
VIEWS.privacy = function () {
  const row = (i, en, ar, den, dar) => `<div class="prow"><span class="tic2">${ic(i)}</span><div><b>${t(en, ar)}</b><p>${t(den, dar)}</p></div></div>`;
  return `<div class="card privacy"><h1>${ic("lock")} ${t("Privacy", "الخصوصية")}</h1><p class="note">${t("Last updated 13 Dec 2026. Zabayen is a prototype for Tatweer Hackathon Edition 2.", "آخر تحديث ١٣ ديسمبر ٢٠٢٦. زباين نموذج أولي لهاكاثون تطوير، النسخة الثانية.")}</p>
    <h2>${t("In short", "باختصار")}</h2>
    ${row("user", "No account needed to order", "لا يلزم حساب للطلب", "Buyers can browse and order without an account.", "تقدر تتصفح وتطلب بدون حساب.")}
    ${row("phone", "Saved on your device only", "محفوظ على جهازك فقط", "Today everything stays in this browser. Nothing is sent to a server yet.", "حالياً كل شيء يبقى في هذا المتصفح. لا يُرسل شيء لأي خادم بعد.")}
    ${row("lock", "Only the business you order from", "فقط المشروع اللي تطلب منه", "Your name, mobile and address go only to that business.", "اسمك ورقمك وعنوانك تروح فقط للمشروع اللي طلبت منه.")}
    <h2>${t("What Zabayen keeps and why", "ما يحفظه زباين ولماذا")}</h2>
    ${row("user", "Name and mobile", "الاسم والجوال", "So the business can confirm and prepare your order. That business and Zabayen admins only.", "حتى يؤكد المشروع طلبك ويجهزه. يراها المشروع ومشرفو زباين فقط.")}
    ${row("truck", "Delivery address", "عنوان التوصيل", "Only for delivery orders, to reach you.", "لطلبات التوصيل فقط، للوصول إليك.")}
    ${row("heart", "Saved businesses and birthday", "المشاريع المحفوظة وتاريخ الميلاد", "Businesses see only how many people saved them. Your birthday is shared only if you tick yes.", "المشاريع ترى فقط عدد من حفظها. تاريخ ميلادك لا يظهر إلا إذا وافقت.")}
    ${row("store", "Business details", "بيانات المشروع", "Licence and bank details are seen only by the owner and Zabayen admins.", "رقم الرخصة والبيانات البنكية يراها المالك ومشرفو زباين فقط.")}
    ${row("close", "Delete any time", "احذف في أي وقت", "Buyers: Profile, then Delete my account and data. Past orders keep only items and totals.", "المشترين: الملف الشخصي، ثم حذف حسابي وبياناتي. الطلبات السابقة تبقى بالمنتجات والمبالغ فقط.")}
    <p>${t("Zabayen does not use advertising cookies, and does not sell or share data.", "زباين لا يستخدم ملفات تعريف إعلانية، ولا يبيع البيانات أو يشاركها.")}</p>
    <p class="note">${t("A plain-language summary for a prototype, not legal advice.", "ملخص مبسط لنموذج أولي، وليس استشارة قانونية.")} <a href="https://github.com/yasminbudaham/zabayen-showcase/blob/main/docs/PRIVACY.md" target="_blank" rel="noopener">${t("Full version", "النسخة الكاملة")}</a></p>
    <div class="row"><a class="btn ghost" href="#/">${t("Back to home", "رجوع للرئيسية")}</a></div></div>`;
};

render();
