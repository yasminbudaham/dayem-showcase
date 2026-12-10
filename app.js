/* Dayem - Min Al Dhafra | دايم - من الظفرة
   Keeps Al Dhafra home and family businesses connected to their buyers all year.
   Buyers scan the QR card at the stall, save the producer, and order again later.
   One-page web app: works by double-clicking index.html, on GitHub Pages, and on phones.
   Data is saved in the browser (localStorage) of the device being used. */

/* ---------- storage ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return (store.mem || {})[k] || d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { store.mem = store.mem || {}; store.mem[k] = v; } }
};
const S = { lang: store.get("dy_lang", "en"), session: store.get("dy_session", null), tab: "orders", atab: "producers", cat: "all", cart: {} };
let DB = store.get("dy_db", null);
function save() { store.set("dy_db", DB); }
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
function seed() {
  DB = { oseq: 1000, producers: [], orders: [], users: [] };
  DAYEM.producers.forEach(p => DB.producers.push({ id: p.id, owner: p.owner, en: p.en, ar: p.ar, cat: p.cat, area: p.area, whatsapp: p.whatsapp,
    storyEn: p.storyEn, storyAr: p.storyAr, approved: true, saves: 20 + Math.floor(Math.random() * 40), createdAt: new Date(Date.now() - 40 * 86400e3).toISOString(),
    products: p.products.map((x, i) => ({ id: p.id + "-" + i, en: x[0], ar: x[1], price: x[2], icon: x[3], available: true })) }));
  DB.users = DAYEM.demoAccounts.map(a => ({ name: a.name, username: a.username, hash: hashPw(a.username, a.password), roles: a.roles, producer: a.producer || null, createdAt: new Date().toISOString(), demo: true }));
  // demo orders: some buyers come back after the festival
  const demo = [["umsaeed", "Fatima", "0501111111", [[0, 2]], 34, "done"], ["umsaeed", "Fatima", "0501111111", [[0, 1], [2, 1]], 12, "done"], ["umsaeed", "Fatima", "0501111111", [[3, 1]], 1, "confirmed"],
    ["luqaimat", "Hamad", "0502222222", [[0, 1]], 20, "done"], ["luqaimat", "Hamad", "0502222222", [[0, 2], [2, 1]], 3, "ready"],
    ["bintsadu", "Noura", "0503333333", [[1, 1]], 25, "done"], ["nahal", "Khalid", "0504444444", [[0, 1]], 8, "done"], ["oudmirfa", "Mariam", "0505555555", [[2, 1]], 0.2, "sent"]];
  demo.forEach(([pid, name, phone, items, daysAgo, st]) => {
    const p = DB.producers.find(x => x.id === pid);
    const o = makeOrder(p, items.map(([i, q]) => ({ id: p.products[i].id, q })), { name, phone, method: "pickup", note: "" }, new Date(Date.now() - daysAgo * 86400e3).toISOString());
    const order = ["sent", "confirmed", "ready", "done"];
    for (let i = 1; i <= order.indexOf(st); i++) { o.status = order[i]; o.history.push({ status: order[i], at: new Date(new Date(o.createdAt).getTime() + i * 3 * 3600e3).toISOString() }); }
  });
  save();
}
function makeOrder(p, items, b, at) {
  const lines = items.filter(x => x.q > 0).map(x => { const pr = p.products.find(y => y.id === x.id); return { id: pr.id, en: pr.en, ar: pr.ar, icon: pr.icon, price: pr.price, q: x.q }; });
  const o = { code: "DY-" + (++DB.oseq), producer: p.id, items: lines, total: lines.reduce((a, x) => a + x.price * x.q, 0),
    name: (b.name || "").slice(0, 60), phone: (b.phone || "").slice(0, 20), method: b.method || "pickup", note: (b.note || "").slice(0, 300),
    createdAt: at || new Date().toISOString(), status: "sent", history: [{ status: "sent", at: at || new Date().toISOString() }] };
  DB.orders.push(o); save(); return o;
}

/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const t = (en, ar) => S.lang === "ar" ? ar : en;
const L = o => o ? (S.lang === "ar" ? o.ar : o.en) : "";
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const prod = id => DB.producers.find(p => p.id === id);
const cat = id => DAYEM.categories[id] || DAYEM.categories.food;
const area = id => DAYEM.areas[id] || { en: id, ar: id };
const story = p => S.lang === "ar" ? (p.storyAr || p.storyEn) : (p.storyEn || p.storyAr);
const pname = p => S.lang === "ar" ? (p.ar || p.en) : (p.en || p.ar);
const aed = n => `${n} ${t("AED", "درهم")}`;
const stColor = s => ({ sent: "#2b6cb0", confirmed: "#6B3E26", ready: "#C8902E", done: "#3d8b3d" }[s]);
const stName = s => L(DAYEM.status.find(x => x.id === s));
const badge = s => `<span class="badge" style="background:${stColor(s)}">${esc(stName(s))}</span>`;
function when(iso) {
  const m = Math.round((Date.now() - new Date(iso)) / 60000);
  if (m < 1) return t("just now", "الآن"); if (m < 60) return t(`${m} min ago`, `قبل ${m} دقيقة`);
  const h = Math.round(m / 60); if (h < 24) return t(`${h} h ago`, `قبل ${h} ساعة`);
  const d = Math.round(h / 24); return t(`${d} days ago`, `قبل ${d} يوم`);
}
function toast(title, body) {
  const d = document.createElement("div"); d.className = "toast";
  d.innerHTML = `<img src="assets/app-icon-64.png" alt=""><div><b>${esc(title)}</b><span>${esc(body || "")}</span></div>`;
  $("toasts").prepend(d); setTimeout(() => d.remove(), 5000);
}
function modal(html) { $("layer").innerHTML = `<div class="modal" onclick="if(event.target===this)closeModal()"><div class="box">${html}</div></div>`; }
function closeModal() { $("layer").innerHTML = ""; }
function setLang(l) { S.lang = l; store.set("dy_lang", l); render(); }
function siteBase() {
  const saved = store.get("dy_base", ""); if (saved) return saved;
  if (location.protocol === "file:") return "https://yasminbudaham.github.io/dayem-showcase/";
  return location.origin + location.pathname;
}
const producerLink = id => siteBase().replace(/#.*$/, "") + "#/p/" + id;
const saved = () => store.get("dy_saved", []);
function toggleSave(id) {
  const s = saved(), p = prod(id); const i = s.indexOf(id);
  if (i >= 0) { s.splice(i, 1); p.saves = Math.max(0, p.saves - 1); toast("💔", t("Removed from My producers", "تمت الإزالة من منتجيني")); }
  else { s.push(id); p.saves++; toast("❤️", t(`${pname(p)} saved. Order again any time from My producers.`, `تم حفظ ${pname(p)}. اطلب مرة ثانية متى ما تبي من منتجيني.`)); }
  store.set("dy_saved", s); save(); render();
}
function repeatBuyers(pid) {
  const by = {}; DB.orders.filter(o => !pid || o.producer === pid).forEach(o => { const k = o.producer + "|" + o.phone; by[k] = (by[k] || 0) + 1; });
  return Object.values(by).filter(n => n > 1).length;
}
function qrSVG(text) { try { const q = qrcode(0, "M"); q.addData(text); q.make(); return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); } catch (e) { return ""; } }
function me() { return S.session && DB.users.find(u => u.username === S.session.username); }

/* ---------- router ---------- */
function route() { const h = location.hash.replace(/^#\/?/, ""); const [path] = h.split("?"); const parts = path.split("/").filter(Boolean); return { page: parts[0] || "home", arg: parts[1] }; }
function nav(active) {
  const se = S.session;
  const items = [["home", "🏠", "Home", "الرئيسية"], ["saved", "❤️", "My producers", "منتجيني"], ["order", "🔎", "Track order", "تتبع الطلب"]];
  if (!se) items.push(["login", "🔐", "Producer / admin login", "دخول المنتجين"]);
  else if (se.role === "producer") items.push(["producer", "🧺", "My shop", "متجري"], ["cards", "🔳", "QR card", "بطاقة QR"]);
  else items.push(["admin", "🛡️", "Admin", "المشرف"], ["cards", "🔳", "QR cards", "بطاقات QR"]);
  $("navlinks").innerHTML = items.map(([k, ic, en, ar]) => `<a href="#/${k === "home" ? "" : k}" class="${active === k ? "on" : ""}">${ic} ${t(en, ar)}</a>`).join("") +
    (se ? `<button onclick="logout()">${t("Log out", "خروج")}</button>` : "") + `<button onclick="setLang('${S.lang === "ar" ? "en" : "ar"}')">${S.lang === "ar" ? "EN" : "عربي"}</button>`;
  $("bnav").innerHTML = items.slice(0, 5).map(([k, ic, en, ar]) => `<a href="#/${k === "home" ? "" : k}" class="${active === k ? "on" : ""}"><span>${ic}</span>${t(en, ar).split(" / ")[0]}</a>`).join("");
}
function render() {
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === "ar" ? "rtl" : "ltr";
  const r = route(); nav(r.page);
  $("main").innerHTML = (VIEWS[r.page] || VIEWS.home)(r);
}
window.addEventListener("hashchange", () => { render(); window.scrollTo({ top: 0 }); });
window.addEventListener("storage", e => { if (e.key === "dy_db") { DB = store.get("dy_db", DB); render(); } });

/* ---------- views ---------- */
function producerCard(p) {
  const isSaved = saved().includes(p.id);
  return `<div class="place" style="background:#fff;border-color:${isSaved ? "#C8902E" : "#e6dccb"}"><div style="display:flex;align-items:center;gap:8px"><span style="font-size:34px">${cat(p.cat).icon}</span><div style="flex:1"><b>${esc(pname(p))}</b><span>${esc(L(cat(p.cat)))} · ${esc(L(area(p.area)))}</span></div></div>
    <div style="display:flex;gap:8px;margin-top:10px"><a class="btn sm" href="#/p/${p.id}">${t("Open shop", "افتح المتجر")}</a><button class="btn sm ghost" onclick="toggleSave('${p.id}')">${isSaved ? "❤️ " + t("Saved", "محفوظ") : "🤍 " + t("Save", "حفظ")}</button></div></div>`;
}
const VIEWS = {
  home() {
    const list = DB.producers.filter(p => p.approved && (S.cat === "all" || p.cat === S.cat));
    const saves = DB.producers.reduce((a, p) => a + p.saves, 0);
    return `<section class="hero"><div><h1>${t("Met them at the festival? Keep them all year.", "عرفتهم في المهرجان؟ خلّهم معك طول السنة.")}</h1>
      <p>${t("Scan the Dayem QR card at a home-business stall, save the producer, and order again any time after the festival ends. No app needed.", "امسح بطاقة دايم في بسطة المشروع المنزلي، احفظ المنتج، واطلب منه مرة ثانية متى ما تبي بعد نهاية المهرجان. بدون تطبيق.")}</p>
      <a class="btn green" href="#/saved">❤️ ${t("My producers", "منتجيني")}</a> <a class="btn ghost" href="#producers" onclick="document.getElementById('producers').scrollIntoView({behavior:'smooth'});return false">🧺 ${t("Browse producers", "تصفح المنتجين")}</a></div>
      <img src="assets/logo-full.png" alt="Dayem - Min Al Dhafra | دايم - من الظفرة"></section>
    <div class="steps">
      <div class="step"><span>🔳</span><b>${t("1. Scan", "1. امسح")}</b>${t("the QR card at the stall", "بطاقة QR في البسطة")}</div>
      <div class="step"><span>❤️</span><b>${t("2. Save", "2. احفظ")}</b>${t("the producer on your phone", "المنتج في جوالك")}</div>
      <div class="step"><span>🛍️</span><b>${t("3. Order again", "3. اطلب مرة ثانية")}</b>${t("any time, all year", "أي وقت طول السنة")}</div>
      <div class="step"><span>🚚</span><b>${t("4. Receive", "4. استلم")}</b>${t("pickup or delivery", "استلام أو توصيل")}</div></div>
    <div class="kpis" style="margin-top:14px"><div class="kpi"><b>${DB.producers.filter(p => p.approved).length}</b>${t("home businesses", "مشاريع منزلية")}</div><div class="kpi"><b>${saves}</b>${t("times saved by buyers", "مرة حفظها المشترون")}</div><div class="kpi"><b>${DB.orders.length}</b>${t("orders", "طلبات")}</div><div class="kpi"><b>${repeatBuyers()}</b>${t("buyers who came back", "مشترين رجعوا يطلبون")}</div></div>
    <div class="card" id="producers"><h2>🧺 ${t("Producers from Al Dhafra", "منتجون من الظفرة")}</h2>
      <div class="tabs">${[["all", "🧺", "All", "الكل"]].concat(Object.entries(DAYEM.categories).map(([k, v]) => [k, v.icon, v.en, v.ar])).map(([k, ic, en, ar]) => `<button class="tab ${S.cat === k ? "on" : ""}" onclick="S.cat='${k}';render()">${ic} ${t(en, ar)}</button>`).join("")}</div>
      <div class="places">${list.map(producerCard).join("") || `<p class="note">-</p>`}</div></div>`;
  },

  p(r) {
    const p = prod(r.arg); if (!p || !p.approved) return `<div class="card"><p>${t("This shop is not available.", "هذا المتجر غير متاح.")}</p></div>`;
    if (S.cartFor !== p.id) { S.cart = {}; S.cartFor = p.id; }
    const isSaved = saved().includes(p.id);
    const total = p.products.reduce((a, x) => a + (S.cart[x.id] || 0) * x.price, 0);
    const last = store.get("dy_myorders", []).map(c => DB.orders.find(o => o.code === c)).filter(o => o && o.producer === p.id).pop();
    return `<div class="card" style="max-width:720px;margin:0 auto">
      <div style="display:flex;gap:12px;align-items:center"><span style="font-size:54px">${cat(p.cat).icon}</span><div style="flex:1"><h2 style="margin:0">${esc(pname(p))}</h2><span class="note">${esc(L(cat(p.cat)))} · ${esc(L(area(p.area)))}</span></div></div>
      <p>${esc(story(p))}</p>
      <button class="btn ${isSaved ? "sand" : "green"} w" onclick="toggleSave('${p.id}')">${isSaved ? "❤️ " + t("Saved in My producers", "محفوظ في منتجيني") : "🤍 " + t("Save this producer", "احفظ هذا المنتج")}</button>
      ${last ? `<button class="btn ghost w" style="margin-top:8px" onclick="orderAgain('${last.code}')">🔁 ${t("Order the same as last time", "اطلب نفس المرة الماضية")}</button>` : ""}</div>
    <div class="card" style="max-width:720px;margin:14px auto 0"><h2>🛍️ ${t("Order", "اطلب")}</h2>
      ${p.products.filter(x => x.available).map(x => `<div class="item" style="display:flex;align-items:center;gap:10px"><span style="font-size:30px">${x.icon}</span><div style="flex:1"><b>${esc(L(x))}</b><div class="meta">${aed(x.price)}</div></div>
        <button class="btn sm ghost" onclick="qty('${x.id}',-1)">−</button><b style="min-width:26px;text-align:center">${S.cart[x.id] || 0}</b><button class="btn sm" onclick="qty('${x.id}',1)">+</button></div>`).join("")}
      <div style="text-align:end;font-size:22px;margin:8px 0"><b>${t("Total", "المجموع")}: ${aed(total)}</b></div>
      <label>${t("Your name", "اسمك")}</label><input id="oName" value="${esc(store.get("dy_me", {}).name || "")}">
      <label>${t("Mobile", "الجوال")}</label><input id="oPhone" inputmode="tel" value="${esc(store.get("dy_me", {}).phone || "")}" placeholder="05x xxx xxxx">
      <label>${t("How do you want it?", "كيف تبي تستلم؟")}</label><select id="oMethod"><option value="pickup">${t("I will pick it up", "باستلمه بنفسي")}</option><option value="delivery">${t("Delivery (producer will call)", "توصيل (المنتج بيتصل)")}</option></select>
      <label>${t("Note (optional)", "ملاحظة (اختياري)")}</label><textarea id="oNote"></textarea>
      <button class="btn big green" style="margin-top:14px" onclick="placeOrder('${p.id}')">${t("Send order", "إرسال الطلب")}</button>
      <a class="btn ghost w" style="margin-top:8px" target="_blank" href="https://wa.me/${esc(p.whatsapp)}?text=${encodeURIComponent(t("Hello, I found you on Dayem and would like to order.", "مرحبا، شفتكم في دايم وأبي أطلب."))}">💬 ${t("Or message on WhatsApp", "أو راسله على واتساب")}</a></div>`;
  },

  saved() {
    const list = saved().map(prod).filter(Boolean);
    const mine = store.get("dy_myorders", []).map(c => DB.orders.find(o => o.code === c)).filter(Boolean).reverse();
    return `<div class="card"><h2>❤️ ${t("My producers", "منتجيني")}</h2>${list.length ? `<div class="places">${list.map(producerCard).join("")}</div>` : `<p>${t("Nothing saved yet. Scan a Dayem card at a stall, or press Save on a shop.", "لا يوجد شيء محفوظ بعد. امسح بطاقة دايم في البسطة أو اضغط حفظ في أي متجر.")}</p><a class="btn" href="#/">${t("Browse producers", "تصفح المنتجين")}</a>`}</div>
      <div class="card"><h2>🧾 ${t("My orders on this phone", "طلباتي على هذا الجهاز")}</h2>${mine.length ? mine.map(o => orderItem(o, `<div class="row" style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><a class="btn sm ghost" href="#/order/${o.code}">🔎 ${t("Track", "تتبع")}</a><button class="btn sm" onclick="orderAgain('${o.code}')">🔁 ${t("Order again", "اطلب مرة ثانية")}</button></div>`)).join("") : `<p class="note">${t("No orders yet.", "لا توجد طلبات بعد.")}</p>`}</div>`;
  },

  order(r) {
    const code = (r.arg || "").toUpperCase(); const o = code && DB.orders.find(x => x.code === code);
    const form = `<div class="card" style="max-width:560px;margin:0 auto"><h2>🔎 ${t("Track an order", "تتبع طلب")}</h2><div style="display:flex;gap:8px"><input id="code" placeholder="DY-1009" value="${esc(code)}"><button class="btn" onclick="location.hash='#/order/'+document.getElementById('code').value.trim().toUpperCase()">${t("Track", "تتبع")}</button></div>
      ${code && !o ? `<p class="note" style="color:#c0392b">${t("No order with this number on this device.", "لا يوجد طلب بهذا الرقم على هذا الجهاز.")}</p>` : ""}</div>`;
    if (!o) return form;
    const idx = DAYEM.status.findIndex(s => s.id === o.status); const p = prod(o.producer);
    return form + `<div class="card" style="max-width:560px;margin:14px auto 0">${r.arg && S.justOrdered === o.code ? `<div class="ref">${esc(o.code)}</div><p style="text-align:center"><b>${t("Thank you! Your order was sent to the producer.", "شكراً! تم إرسال طلبك للمنتج.")}</b></p>` : ""}
      <div style="display:flex;gap:8px;align-items:center"><b style="font-size:21px">${cat(p.cat).icon} ${esc(pname(p))}</b><span style="margin-inline-start:auto">${badge(o.status)}</span></div>
      <div class="note">${esc(o.code)} · ${when(o.createdAt)} · ${o.method === "delivery" ? t("Delivery", "توصيل") : t("Pickup", "استلام")}</div>
      <ul style="padding-inline-start:20px">${o.items.map(x => `<li>${x.icon} ${esc(L(x))} × ${x.q} = ${aed(x.price * x.q)}</li>`).join("")}</ul><b>${t("Total", "المجموع")}: ${aed(o.total)}</b>
      <ul class="timeline">${DAYEM.status.map((s, i) => { const h = o.history.filter(x => x.status === s.id).pop(); return `<li class="${i < idx || (i === idx && s.id === "done") ? "done" : i === idx ? "now" : ""}"><b>${esc(L(s))}</b>${h ? `<small>${when(h.at)}</small>` : ""}</li>`; }).join("")}</ul>
      <button class="btn w" onclick="orderAgain('${o.code}')">🔁 ${t("Order again", "اطلب مرة ثانية")}</button></div>`;
  },

  login() {
    const reg = S.showRegister;
    return `<div class="card" style="max-width:500px;margin:0 auto"><h2>🔐 ${reg ? t("Register your home business", "سجّل مشروعك المنزلي") : t("Producer / admin login", "دخول المنتجين والمشرفين")}</h2>
      <p class="note">${t("Buyers don't need an account.", "المشترون لا يحتاجون حساباً.")}</p>
      ${reg ? `<label>${t("Your name", "اسمك")}</label><input id="rName">
        <label>${t("Business name (English)", "اسم المشروع (إنجليزي)")}</label><input id="rBiz">
        <label>${t("Business name (Arabic, optional)", "اسم المشروع (عربي، اختياري)")}</label><input id="rBizAr" dir="rtl">
        <label>${t("What do you sell?", "ماذا تبيع؟")}</label><select id="rCat">${Object.entries(DAYEM.categories).map(([k, v]) => `<option value="${k}">${v.icon} ${esc(L(v))}</option>`).join("")}</select>
        <label>${t("Area", "المنطقة")}</label><select id="rArea">${Object.entries(DAYEM.areas).map(([k, v]) => `<option value="${k}">${esc(L(v))}</option>`).join("")}</select>
        <label>WhatsApp</label><input id="rWa" inputmode="tel" placeholder="9715xxxxxxxx">` : ""}
      <label>${t("Username", "اسم المستخدم")}</label><input id="lUser" autocapitalize="none" autocomplete="username">
      <label>${t("Password", "كلمة المرور")}</label><input id="lPass" type="password" onkeydown="if(event.key==='Enter')${reg ? "doRegister()" : "doLogin()"}">
      <button class="btn w" style="margin-top:14px" onclick="${reg ? "doRegister()" : "doLogin()"}">${reg ? t("Create account", "إنشاء الحساب") : t("Log in", "دخول")}</button>
      <p style="text-align:center"><a href="#/login" onclick="S.showRegister=${reg ? "false" : "true"};render();return false">${reg ? t("I already have an account", "لدي حساب") : t("New producer? Register your business", "منتج جديد؟ سجّل مشروعك")}</a></p>
      ${reg ? "" : `<div class="demo-note">${t("Demo account for judges:", "حساب تجريبي للحكام:")} <b>judge</b> / <b>Judge@2026</b></div>`}</div>`;
  },

  producer() {
    const u = me(); if (!u || S.session.role !== "producer") return VIEWS.login();
    const p = prod(u.producer); if (!p) return `<div class="card">${t("No shop linked to this account.", "لا يوجد متجر مرتبط بهذا الحساب.")}</div>`;
    const os = DB.orders.filter(o => o.producer === p.id).slice().reverse();
    const tab = S.tab;
    const next = { sent: ["confirmed", "✔ " + t("Confirm", "تأكيد")], confirmed: ["ready", "📦 " + t("Ready / on the way", "جاهز / في الطريق")], ready: ["done", "✅ " + t("Delivered", "تم التسليم")] };
    let body = "";
    if (tab === "orders") body = os.filter(o => o.status !== "done").map(o => orderItem(o, `<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">${next[o.status] ? `<button class="btn" onclick="advance('${o.code}','${next[o.status][0]}')">${next[o.status][1]}</button>` : ""}${o.phone ? `<a class="btn ghost" href="tel:${esc(o.phone)}">📞 ${t("Call", "اتصال")}</a><a class="btn ghost" target="_blank" href="https://wa.me/971${esc(o.phone.replace(/^0/, ""))}">💬 WhatsApp</a>` : ""}</div>`, true)).join("") || `<p>${t("No open orders.", "لا توجد طلبات مفتوحة.")}</p>`;
    if (tab === "done") body = os.filter(o => o.status === "done").map(o => orderItem(o, "", true)).join("") || `<p class="note">-</p>`;
    if (tab === "products") body = p.products.map(x => `<div class="item" style="display:flex;align-items:center;gap:10px"><span style="font-size:28px">${x.icon}</span><div style="flex:1"><b>${esc(L(x))}</b><div class="meta">${aed(x.price)}</div></div><button class="btn sm ${x.available ? "ghost" : "sand"}" onclick="toggleProduct('${x.id}')">${x.available ? t("Hide", "إخفاء") : t("Show again", "إظهار")}</button></div>`).join("") +
      `<div class="card"><h3>➕ ${t("Add a product", "إضافة منتج")}</h3><label>${t("Name (English)", "الاسم (إنجليزي)")}</label><input id="nEn"><label>${t("Name (Arabic)", "الاسم (عربي)")}</label><input id="nAr" dir="rtl"><label>${t("Price (AED)", "السعر (درهم)")}</label><input id="nPrice" type="number" min="1"><button class="btn w" style="margin-top:10px" onclick="addProduct()">${t("Add", "إضافة")}</button></div>`;
    const reps = repeatBuyers(p.id);
    return `${p.approved ? "" : `<div class="demo-note">⏳ ${t("Your shop is waiting for admin approval. It will appear to buyers after approval.", "متجرك بانتظار موافقة المشرف، وسيظهر للمشترين بعد الموافقة.")}</div>`}
      <div class="kpis"><div class="kpi"><b>${p.saves}</b>${t("buyers saved you", "مشترين حفظوك")}</div><div class="kpi"><b>${os.length}</b>${t("orders", "طلبات")}</div><div class="kpi"><b>${reps}</b>${t("buyers came back", "مشترين رجعوا")}</div><div class="kpi"><b>${aed(os.filter(o => o.status === "done").reduce((a, o) => a + o.total, 0))}</b>${t("delivered sales", "مبيعات مسلّمة")}</div></div>
      <div class="card"><h2>🧺 ${esc(pname(p))}</h2><div class="tabs">${[["orders", "Open orders", "طلبات مفتوحة"], ["done", "Delivered", "تم تسليمها"], ["products", "My products", "منتجاتي"]].map(([k, en, ar]) => `<button class="tab ${tab === k ? "on" : ""}" onclick="S.tab='${k}';render()">${t(en, ar)}</button>`).join("")}<a class="tab" href="#/p/${p.id}">👀 ${t("See my shop", "شاهد متجري")}</a></div>${body}</div>`;
  },

  admin() {
    const u = me(); if (!u || S.session.role !== "admin") return VIEWS.login();
    const pend = DB.producers.filter(p => !p.approved);
    const tab = S.atab; let body = "";
    if (tab === "producers") body = `<div class="scroll"><table class="t"><tr><th>${t("Producer", "المنتج")}</th><th>${t("Area", "المنطقة")}</th><th>${t("Saves", "الحفظ")}</th><th>${t("Orders", "الطلبات")}</th><th>${t("Came back", "رجعوا")}</th><th></th></tr>${DB.producers.map(p => `<tr><td>${cat(p.cat).icon} ${esc(pname(p))}</td><td>${esc(L(area(p.area)))}</td><td>${p.saves}</td><td>${DB.orders.filter(o => o.producer === p.id).length}</td><td>${repeatBuyers(p.id)}</td><td>${p.approved ? `<a class="btn sm ghost" href="#/p/${p.id}">${t("View", "عرض")}</a>` : `<button class="btn sm green" onclick="approve('${p.id}')">✔ ${t("Approve", "موافقة")}</button>`}</td></tr>`).join("")}</table></div>`;
    if (tab === "orders") body = DB.orders.slice().reverse().map(o => orderItem(o, "", true)).join("");
    if (tab === "accounts") body = `<div class="scroll"><table class="t"><tr><th>${t("Name", "الاسم")}</th><th>${t("Username", "اسم المستخدم")}</th><th>${t("Can be", "الصلاحية")}</th><th>${t("Shop", "المتجر")}</th></tr>${DB.users.map(x => `<tr><td>${esc(x.name)}</td><td>${esc(x.username)}</td><td>${x.roles.map(r => r === "admin" ? t("Admin", "مشرف") : t("Producer", "منتج")).join(" + ")}</td><td>${x.producer && prod(x.producer) ? esc(pname(prod(x.producer))) : "-"}</td></tr>`).join("")}</table></div><p class="note">${t("Passwords are scrambled (SHA-256), never saved as plain text.", "كلمات المرور مشفّرة (SHA-256) ولا تُحفظ كنص عادي.")}</p>`;
    const done = DB.orders.length;
    return `<div class="kpis"><div class="kpi"><b>${DB.producers.filter(p => p.approved).length}</b>${t("active producers", "منتجون نشطون")}</div><div class="kpi bad"><b>${pend.length}</b>${t("waiting for approval", "بانتظار الموافقة")}</div><div class="kpi"><b>${DB.producers.reduce((a, p) => a + p.saves, 0)}</b>${t("buyer saves", "مرات الحفظ")}</div><div class="kpi"><b>${done}</b>${t("orders", "طلبات")}</div><div class="kpi"><b>${repeatBuyers()}</b>${t("buyers came back", "مشترين رجعوا")}</div></div>
      <div class="card"><div class="tabs">${[["producers", "Producers", "المنتجون"], ["orders", "All orders", "كل الطلبات"], ["accounts", "Accounts", "الحسابات"]].map(([k, en, ar]) => `<button class="tab ${tab === k ? "on" : ""}" onclick="S.atab='${k}';render()">${t(en, ar)}</button>`).join("")}<a class="tab" href="#/cards">🔳 ${t("QR cards", "بطاقات QR")}</a></div>${body}</div>
      <div class="card"><h2>⚙️ ${t("Demo tools", "أدوات العرض")}</h2><p class="note">${t("Data is saved in this browser. Reset brings back the demo data.", "البيانات محفوظة في هذا المتصفح. إعادة الضبط تعيد البيانات التجريبية.")}</p><button class="btn ghost sm" onclick="if(confirm('Reset demo data?')){seed();render();}">↺ ${t("Reset demo data", "إعادة ضبط البيانات")}</button></div>`;
  },

  cards() {
    const u = me(); if (!u) return VIEWS.login();
    const list = S.session.role === "admin" ? DB.producers.filter(p => p.approved) : DB.producers.filter(p => p.id === u.producer);
    return `<div class="demo-note noprint">🔒 ${t("Only producers and admins can see this page. Buyers never see it: they scan the printed card at the stall.", "هذه الصفحة للمنتجين والمشرفين فقط. المشترون لا يرونها، بل يمسحون البطاقة المطبوعة في البسطة.")}</div>
      <div class="card noprint"><h2>🔳 ${t("QR cards for the stall", "بطاقات QR للبسطة")}</h2><p>${t("Print and place on the stall table, on bags and on boxes. Scanning opens the producer's shop.", "اطبعها وضعها على طاولة البسطة والأكياس والعلب. المسح يفتح متجر المنتج.")}</p>
      <label>${t("Website address the QR codes open (your GitHub Pages link)", "عنوان الموقع الذي تفتحه الرموز (رابط GitHub Pages)")}</label><div style="display:flex;gap:8px"><input id="base" value="${esc(siteBase())}"><button class="btn" onclick="store.set('dy_base',document.getElementById('base').value.trim());render()">${t("Update", "تحديث")}</button></div>
      <button class="btn green" style="margin-top:10px" onclick="window.print()">🖨️ ${t("Print cards", "طباعة البطاقات")}</button></div>
      <div class="signs">${list.map(p => `<div class="sign"><img class="logo" src="assets/logo-full.png" alt="Dayem"><h3>${esc(p.en)}<br>${esc(p.ar)}</h3>
        <p><b>Liked it? Save us and order again any time.</b></p><p class="ar"><b>عجبك؟ احفظنا واطلب مرة ثانية أي وقت.</b></p>
        <div class="qr">${qrSVG(producerLink(p.id))}</div><p>${cat(p.cat).icon} ${esc(cat(p.cat).en)} · ${esc(area(p.area).en)}</p><small>${esc(producerLink(p.id))}</small></div>`).join("")}</div>`;
  }
};
function orderItem(o, actions, showBuyer) {
  const p = prod(o.producer);
  return `<div class="item"><div class="row" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>${cat(p.cat).icon} ${esc(pname(p))}</b><span style="margin-inline-start:auto">${badge(o.status)}</span></div>
    <div class="meta">${esc(o.code)} · ${when(o.createdAt)} · ${o.method === "delivery" ? t("Delivery", "توصيل") : t("Pickup", "استلام")}${showBuyer ? ` · 👤 ${esc(o.name)} ${esc(o.phone)}` : ""}</div>
    <div>${o.items.map(x => `${x.icon} ${esc(L(x))} × ${x.q}`).join(" · ")} · <b>${aed(o.total)}</b></div>${o.note ? `<div class="meta">📝 ${esc(o.note)}</div>` : ""}${actions || ""}</div>`;
}

/* ---------- actions ---------- */
function qty(id, d) { S.cart[id] = Math.max(0, (S.cart[id] || 0) + d); const y = window.scrollY; render(); window.scrollTo({ top: y }); }
function placeOrder(pid) {
  const p = prod(pid); const items = Object.entries(S.cart).map(([id, q]) => ({ id, q })).filter(x => x.q > 0);
  if (!items.length) return toast(t("Your order is empty", "طلبك فاضي"), t("Press + on what you want.", "اضغط + على ما تريد."));
  const b = { name: $("oName").value.trim(), phone: $("oPhone").value.trim(), method: $("oMethod").value, note: $("oNote").value };
  if (!b.name || !b.phone) return toast(t("Almost there", "باقي خطوة"), t("Write your name and mobile so the producer can reach you.", "اكتب اسمك وجوالك ليتواصل معك المنتج."));
  store.set("dy_me", { name: b.name, phone: b.phone });
  const o = makeOrder(p, items, b);
  const mine = store.get("dy_myorders", []); mine.push(o.code); store.set("dy_myorders", mine);
  if (!saved().includes(pid)) { const s = saved(); s.push(pid); store.set("dy_saved", s); p.saves++; save(); }
  S.cart = {}; S.justOrdered = o.code; location.hash = "#/order/" + o.code;
}
function orderAgain(code) {
  const o = DB.orders.find(x => x.code === code); if (!o) return;
  S.cart = {}; o.items.forEach(x => S.cart[x.id] = x.q); S.cartFor = o.producer;
  location.hash = "#/p/" + o.producer; toast("🔁", t("Your last order is in the basket. Check and send.", "طلبك السابق في السلة. راجعه وأرسله."));
}
function advance(code, st) { const o = DB.orders.find(x => x.code === code); o.status = st; o.history.push({ status: st, at: new Date().toISOString() }); save(); toast("✔", t("The buyer can see the new status.", "المشتري يرى الحالة الجديدة.")); render(); }
function toggleProduct(id) { const p = prod(me().producer); const x = p.products.find(y => y.id === id); x.available = !x.available; save(); render(); }
function addProduct() {
  const p = prod(me().producer), en = $("nEn").value.trim(), ar = $("nAr").value.trim(), price = +$("nPrice").value;
  if (!(en || ar) || !price) return toast(t("Product", "المنتج"), t("Write a name and a price.", "اكتب الاسم والسعر."));
  p.products.push({ id: p.id + "-" + Date.now(), en: en || ar, ar: ar || en, price, icon: cat(p.cat).icon, available: true }); save(); toast("✔", t("Product added", "تمت إضافة المنتج")); render();
}
function approve(id) { prod(id).approved = true; save(); toast("✔", t("Producer approved and visible to buyers.", "تمت الموافقة وظهر للمشترين.")); render(); }
function doLogin() {
  const un = $("lUser").value.trim().toLowerCase(), pw = $("lPass").value; const u = DB.users.find(x => x.username === un);
  if (!u || u.hash !== hashPw(un, pw)) return toast(t("Login", "الدخول"), t("Wrong username or password.", "اسم المستخدم أو كلمة المرور غير صحيحة."));
  chooseRole(u);
}
function doRegister() {
  const name = $("rName").value.trim(), biz = $("rBiz").value.trim(), bizAr = $("rBizAr").value.trim(), un = $("lUser").value.trim().toLowerCase(), pw = $("lPass").value;
  if (!name || !(biz || bizAr) || !un || !pw) return toast(t("Almost there", "باقي خطوة"), t("Fill in your name, business name, username and password.", "اكتب اسمك واسم المشروع واسم المستخدم وكلمة المرور."));
  if (!/^[a-z0-9._-]{3,20}$/.test(un)) return toast(t("Username", "اسم المستخدم"), t("Use 3 to 20 English letters or numbers.", "استخدم من 3 إلى 20 حرفاً إنجليزياً أو رقماً."));
  if (pw.length < 6) return toast(t("Password", "كلمة المرور"), t("At least 6 characters.", "6 أحرف على الأقل."));
  if (DB.users.some(x => x.username === un)) return toast(t("Username", "اسم المستخدم"), t("This username is taken.", "اسم المستخدم مستخدم من قبل."));
  const pid = un + "-shop";
  DB.producers.push({ id: pid, owner: un, en: biz || bizAr, ar: bizAr || biz, cat: $("rCat").value, area: $("rArea").value, whatsapp: $("rWa").value.replace(/\D/g, ""), storyEn: "", storyAr: "", approved: false, saves: 0, createdAt: new Date().toISOString(), products: [] });
  const u = { name: name.slice(0, 60), username: un, hash: hashPw(un, pw), roles: ["producer", "admin"], producer: pid, createdAt: new Date().toISOString() };
  DB.users.push(u); save(); S.showRegister = false; toast("✔", t("Account and shop saved. Waiting for admin approval.", "تم حفظ الحساب والمتجر. بانتظار موافقة المشرف.")); chooseRole(u);
}
function chooseRole(u) {
  const opt = (r, ic, en, ar, sub) => u.roles.includes(r) ? `<button class="type" style="width:100%;margin-bottom:10px" onclick="startAs('${u.username}','${r}')"><span>${ic}</span><b>${t(en, ar)}</b><br><small class="note">${sub}</small></button>` : "";
  modal(`<h2>${t(`Welcome, ${esc(u.name)}`, `أهلاً ${esc(u.name)}`)}</h2><p>${t("Continue as:", "تابع بصفتك:")}</p>
    ${opt("producer", "🧺", "Producer (my shop)", "منتج (متجري)", u.producer && prod(u.producer) ? esc(pname(prod(u.producer))) : "")}
    ${opt("admin", "🛡️", "Admin", "مشرف", t("Approve producers, see all orders and numbers", "وافق على المنتجين وشاهد الطلبات والأرقام"))}`);
}
function startAs(un, role) { S.session = { username: un, role }; store.set("dy_session", S.session); closeModal(); location.hash = role === "admin" ? "#/admin" : "#/producer"; render(); }
function logout() { S.session = null; store.set("dy_session", null); location.hash = "#/"; render(); }

if (!DB) seed();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
render();
