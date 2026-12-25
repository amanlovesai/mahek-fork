// Mahek Sarees app prototype. Plain JavaScript: one state object, one render per screen.

const $ = (s, r = document) => r.querySelector(s);
const view = $("#view"), tabsEl = $("#tabs"), ctaEl = $("#cta"), layer = $("#layer");
const rs = n => "₹" + n.toLocaleString("en-IN");
const img = k => `img/${k}.jpg`;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const P = id => PRODUCTS.find(p => p.id === id);
const catName = id => CATEGORIES.find(c => c.id === id)?.name || "";

const I = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/>',
  shop: '<path d="M4 6h10M4 12h7M4 18h10"/><circle cx="17" cy="14" r="3.5"/><path d="m19.5 16.5 2.5 2.5"/>',
  heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.500 10c0 5.600-7.500 10-7.500 10Z"/>',
  bag: '<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.500a3 3 0 0 1 6 0V8"/>',
  user: '<circle cx="12" cy="8" r="3.600"/><path d="M4.500 20c1-3.600 4-5.400 7.500-5.400s6.500 1.800 7.500 5.400"/>',
  search: '<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',
  back: '<path d="M14.500 5 8 12l6.500 7"/>',
  next: '<path d="M9.500 5 16 12l-6.500 7"/>',
  down: '<path d="m5 9.500 7 6.500 7-6.500"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  filter: '<path d="M4 7h16M7 12h10M10 17h4"/>',
  truck: '<path d="M2.500 7h11v9h-11zM13.500 10h4l3 3v3h-7"/><circle cx="7" cy="17.500" r="1.700"/><circle cx="17" cy="17.500" r="1.700"/>',
  shield: '<path d="M12 3.500 5 6v5.500c0 4.300 3 7.300 7 9 4-1.700 7-4.700 7-9V6l-7-2.500Z"/><path d="m9 12 2.200 2.200L15.200 10"/>',
  noret: '<circle cx="12" cy="12" r="8.500"/><path d="M6 6l12 12"/>',
  pin: '<path d="M12 21s-6.500-5.600-6.500-11a6.500 6.500 0 0 1 13 0c0 5.400-6.500 11-6.500 11Z"/><circle cx="12" cy="10" r="2.300"/>',
  box: '<path d="M4 8 12 4l8 4v8l-8 4-8-4V8Z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
  doc: '<path d="M7 3.500h7l4 4V20.500H7z"/><path d="M10 12h5M10 16h5"/>',
  phone: '<path d="M6.500 4h3l1.500 4-2 1.500a11 11 0 0 0 5.500 5.500l1.500-2 4 1.500v3a2 2 0 0 1-2.200 2A16.500 16.500 0 0 1 4.500 6.200 2 2 0 0 1 6.500 4Z"/>',
  check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
  info: '<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5M12 8v.010"/>',
};
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

// ---------- state ----------
const KEY = "mahek-app-v1";
const S = { bag: [], wish: [], orders: [], addr: null, draft: {}, pay: "upi" };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
let stack = [{ v: "home" }];
const cur = () => stack[stack.length - 1];

function go(v, p = {}) { cur().y = view.scrollTop; stack.push({ v, p }); render(); }
function tab(v) { stack = [{ v }]; render(); }
function back() { if (stack.length > 1) stack.pop(); else stack = [{ v: "home" }]; render(true); }

const bagCount = () => S.bag.reduce((n, b) => n + b.qty, 0);
const bagLines = () => S.bag.map(b => ({ ...b, p: P(b.id) })).filter(b => b.p);
function totals(lines = bagLines()) {
  const mrp = lines.reduce((n, b) => n + b.p.mrp * b.qty, 0);
  const total = lines.reduce((n, b) => n + b.p.price * b.qty, 0);
  return { mrp, total, off: mrp - total };
}

// ---------- pieces ----------
const price = p => `<div class="pr">${rs(p.price)}${p.mrp > p.price ? `<s>${rs(p.mrp)}</s><em>${Math.round((1 - p.price / p.mrp) * 100)}% off</em>` : ""}</div>`;
const heart = p => `<button class="heart ${S.wish.includes(p.id) ? "on" : ""}" data-a="wish" data-id="${p.id}" aria-label="Save ${esc(p.name)}">${ic("heart")}</button>`;
const card = p => `<div class="card">${heart(p)}<button class="card" data-a="product" data-id="${p.id}">
  <div class="ph"><img src="${img(p.imgs[0])}" alt="${esc(p.name)}" loading="lazy">${p.isNew ? '<span class="tag">New</span>' : ""}</div>
  <div class="ct">${esc(catName(p.cat))}</div><div class="nm">${esc(p.name)}</div>${price(p)}</button></div>`;
const bar = (title, right = "") => `<header class="top"><button class="ib" data-a="back" aria-label="Back">${ic("back")}</button><h1>${esc(title)}</h1>${right}</header>`;
const empty = (icon, h, p, label, act) => `<div class="empty">${ic(icon)}<h2>${h}</h2><p>${p}</p><button class="btn inline" data-a="${act}">${label}</button></div>`;
const policyLine = "No returns or exchange. No cash on delivery. We deliver across India.";

// ---------- screens ----------
const V = {
  home() {
    const fresh = PRODUCTS.filter(p => p.isNew), loved = PRODUCTS.filter(p => p.loved).slice(0, 6);
    const slides = [
      { k: "hero1", s: "The bridal edit", h: "Lehengas made for your big day", a: 'data-a="list" data-cat="bridal"' },
      { k: "l3a", s: "Sangeet and engagement", h: "Soft colours, fine thread work", a: 'data-a="list" data-occ="sangeet"' },
      { k: "s1a", s: "Silk sarees", h: "Zari borders for every festival", a: 'data-a="list" data-cat="saree"' },
    ];
    return `<header class="top"><div class="brand"><img src="img/logo.png" alt=""><div><b>${SHOP.name}</b><small>${SHOP.tagline}</small></div></div>
      <button class="ib" data-a="tab" data-v="wish" aria-label="Wishlist">${ic("heart")}</button></header>
    <button class="searchpill" data-a="search">${ic("search")}<span>Search sarees, lehengas, blouses</span></button>
    <div class="row">${CATEGORIES.map(c => `<button class="story" data-a="list" data-cat="${c.id}"><span><img src="${img(c.img)}" alt=""></span>${c.name}</button>`).join("")}</div>
    <div class="hero"><div class="snap" data-dots="hd">${slides.map(s => `<button class="slide" ${s.a}><img src="${img(s.k)}" alt=""><div><small>${s.s}</small><h2>${s.h}</h2><i>Shop now</i></div></button>`).join("")}</div>
      <div class="dots" id="hd">${slides.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div></div>
    <div class="strip">Free delivery across India on orders above ${rs(SHOP.freeDeliveryAbove)}</div>
    <section class="sec"><div class="sec-h"><h2>New this week</h2><button class="link" data-a="list" data-new="1">View all</button></div><div class="row">${fresh.map(card).join("")}</div></section>
    <section class="sec"><div class="sec-h"><h2>Shop by occasion</h2></div><div class="occ">${OCCASIONS.map(o => `<button data-a="list" data-occ="${o.id}"><img src="${img(o.img)}" alt="" loading="lazy"><span>${o.name}</span></button>`).join("")}</div></section>
    <button class="banner" data-a="list" data-cat="saree"><img src="${img("rack")}" alt="" loading="lazy"><div><h3>Fresh sarees on the rack</h3><p>New colours arrive at the shop every week.</p><span class="link">See sarees</span></div></button>
    <section class="sec"><div class="sec-h"><h2>Most loved</h2><button class="link" data-a="list">View all</button></div><div class="grid">${loved.map(card).join("")}</div></section>
    <button class="store" data-a="go" data-v="store" style="text-align:left;display:block;width:calc(100% - 32px)"><img src="${img("store")}" alt="Inside the Mahek Sarees shop" loading="lazy"><div><small>Visit the shop</small><h3>Khajanchi Market, Indore</h3><p>${SHOP.hours}</p></div></button>
    <p class="foot">${policyLine}</p>`;
  },

  shop() {
    return `<header class="top"><h1 style="font-size:26px">Shop</h1><button class="ib" data-a="search" aria-label="Search">${ic("search")}</button></header>
    <div class="cats">${CATEGORIES.map(c => { const n = PRODUCTS.filter(p => p.cat === c.id).length;
      return `<button class="cat" data-a="list" data-cat="${c.id}"><img src="${img(c.img)}" alt="" loading="lazy"><div><b>${c.name}</b><small>${n} ${n === 1 ? "piece" : "pieces"}</small></div>${ic("next")}</button>`; }).join("")}
      <button class="btn ghost" data-a="list">See everything</button></div>`;
  },

  list(p) {
    let items = PRODUCTS.filter(x => (!p.cat || x.cat === p.cat) && (!p.occ || x.occ.includes(p.occ)) && (!p.new || x.isNew));
    if (p.price) { const [lo, hi] = p.price.split("-").map(Number); items = items.filter(x => x.price >= lo && x.price < hi); }
    if (p.sort === "low") items.sort((a, b) => a.price - b.price);
    if (p.sort === "high") items.sort((a, b) => b.price - a.price);
    if (p.sort === "new") items.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    const title = p.cat ? catName(p.cat) : p.new ? "New this week" : p.occ && !p.occChip ? OCCASIONS.find(o => o.id === p.occ).name : "All pieces";
    const nf = (p.price ? 1 : 0) + (p.sort ? 1 : 0);
    const chips = p.cat || p.occChip || !p.occ ? OCCASIONS.map(o => `<button class="chip ${p.occ === o.id ? "on" : ""}" data-a="occchip" data-occ="${o.id}">${o.name}</button>`).join("") :
      CATEGORIES.map(c => `<button class="chip" data-a="list" data-cat="${c.id}" data-occ="${p.occ}" data-occchip="1">${c.name}</button>`).join("");
    return `${bar(title, `<button class="ib" data-a="search" aria-label="Search">${ic("search")}</button>`)}
    <div class="chips"><button class="chip ${nf ? "on" : ""}" data-a="filter">${ic("filter")}Filter and sort${nf ? ` (${nf})` : ""}</button>${chips}</div>
    <div class="count">${items.length} ${items.length === 1 ? "piece" : "pieces"}</div>
    ${items.length ? `<div class="grid" style="padding-bottom:24px">${items.map(card).join("")}</div>` : empty("search", "Nothing matches yet", "Try removing a filter to see more pieces.", "Clear filters", "clearfilter")}`;
  },

  product({ id }) {
    const p = P(id), c = cur().p;
    if (p.free) c.size = "Free size";
    const more = PRODUCTS.filter(x => x.id !== id && (x.cat === p.cat || x.occ.some(o => p.occ.includes(o)))).slice(0, 6);
    return `<div class="pd-top"><button class="ib solid" data-a="back" aria-label="Back">${ic("back")}</button><button class="ib solid" data-a="tab" data-v="bag" aria-label="Bag">${ic("bag")}${bagCount() ? `<span class="badge" style="top:-2px">${bagCount()}</span>` : ""}</button></div>
    <div class="gal"><div class="snap" data-count="gn">${p.imgs.map((k, i) => `<img src="${img(k)}" alt="${esc(p.name)}, photo ${i + 1}">`).join("")}</div>${p.imgs.length > 1 ? `<span class="n" id="gn">1 / ${p.imgs.length}</span>` : ""}</div>
    <div class="pd"><div class="ct">${esc(catName(p.cat))}</div><h1>${esc(p.name)}</h1>${price(p)}<p class="tax">Price includes all taxes</p></div>
    <div class="blk"><div class="blk-h"><span><b>Colour</b> &nbsp;${esc(p.colour)}</span></div>
      <div class="blk-h" style="margin-top:16px"><b>Size</b>${p.free ? "" : `<button class="link" data-a="sizeguide">Size guide</button>`}</div>
      <div class="sizes">${p.free ? `<button class="sz on">Free size</button>` : SIZES.map(s => `<button class="sz ${c.size === s ? "on" : ""}" data-a="size" data-s="${s}">${s}</button>`).join("")}</div>
      <div id="szerr"></div>
      ${p.free ? `<p class="note">Comes with an unstitched blouse piece.</p>` : ""}</div>
    <div class="blk"><div class="blk-h"><b>Check delivery to your pincode</b></div>
      <form class="pin" data-f="pin"><input id="pincode" inputmode="numeric" maxlength="6" placeholder="6 digit pincode" value="${esc(S.addr?.pin || "")}" aria-label="Pincode"><button>Check</button></form><div id="pinmsg"></div></div>
    <div class="blk"><div class="facts">
      <div>${ic("truck")}<span>Free delivery anywhere in India</span></div>
      <div>${ic("shield")}<span>Pay safely by UPI, card or netbanking</span></div>
      <div>${ic("noret")}<span>No returns or exchange, and no cash on delivery. Please check size and details before you order.</span></div></div></div>
    <details open><summary>Details${ic("down")}</summary><div class="in"><dl><dt>Fabric</dt><dd>${esc(p.fabric)}</dd><dt>Work</dt><dd>${esc(p.work)}</dd><dt>In the box</dt><dd>${esc(p.includes)}</dd><dt>Care</dt><dd>Dry clean only</dd></dl></div></details>
    <details><summary>Need help choosing?${ic("down")}</summary><div class="in">Call the shop on ${SHOP.phone}, ${SHOP.hours}. We can share more photos and help with size.</div></details>
    ${more.length ? `<section class="sec" style="border-top:8px solid var(--mist);padding-bottom:24px"><div class="sec-h"><h2>You may also like</h2></div><div class="row">${more.map(card).join("")}</div></section>` : ""}`;
  },

  search(p) {
    const pop = ["Bridal lehenga", "Silk saree", "Banarasi", "Poshak", "Blouse", "Suit set"];
    return `<div class="sbar"><button class="ib" data-a="back" aria-label="Back">${ic("back")}</button><label>${ic("search")}<input id="q" type="search" placeholder="Search sarees, lehengas, blouses" value="${esc(p.q || "")}" autocomplete="off"></label></div>
    <div id="sres">${searchResults(p.q || "", pop)}</div>`;
  },

  wish() {
    const items = S.wish.map(P).filter(Boolean);
    return `<header class="top"><h1 style="font-size:26px">Wishlist</h1></header>
    ${items.length ? `<div class="count">${items.length} saved</div><div class="grid" style="padding-bottom:24px">${items.map(card).join("")}</div>` : empty("heart", "Save the pieces you love", "Tap the heart on any piece to keep it here.", "Start browsing", "shoptab")}`;
  },

  bag() {
    const lines = bagLines(), t = totals(lines);
    if (!lines.length) return `<header class="top"><h1 style="font-size:26px">Bag</h1></header>${empty("bag", "Your bag is empty", "Pieces you add will wait here for you.", "Start browsing", "shoptab")}`;
    return `<header class="top"><h1 style="font-size:26px">Bag</h1><span class="count" style="padding:0">${bagCount()} ${bagCount() === 1 ? "piece" : "pieces"}</span></header>
    ${lines.map((b, i) => `<div class="item"><button data-a="product" data-id="${b.id}"><img src="${img(b.p.imgs[0])}" alt="${esc(b.p.name)}"></button><div>
      <div class="nm">${esc(b.p.name)}</div><div class="mt">${esc(b.p.colour)} · ${esc(b.size)}</div>
      <div class="ln"><div class="qty"><button data-a="qty" data-i="${i}" data-d="-1" aria-label="One less">−</button><span>${b.qty}</span><button data-a="qty" data-i="${i}" data-d="1" aria-label="One more">+</button></div><div class="pr" style="margin:0">${rs(b.p.price * b.qty)}</div></div>
      <div class="acts"><button data-a="tosave" data-i="${i}">Move to wishlist</button><button data-a="remove" data-i="${i}">Remove</button></div></div></div>`).join("")}
    ${summary(t)}
    <div class="info">${ic("info")}<span>${policyLine}</span></div>`;
  },

  checkout() {
    const lines = bagLines(), t = totals(lines), a = S.addr, d = S.draft, editing = !a || cur().p.edit;
    const f = (id, label, extra = "", w = "") => `<label class="f ${w}">${label}<input id="a-${id}" value="${esc(d[id] ?? a?.[id] ?? "")}" ${extra}></label>`;
    const st = d.state ?? a?.state ?? "";
    const pays = [["upi", "UPI", "Google Pay, PhonePe, Paytm and others"], ["card", "Credit or debit card", "Visa, Mastercard, RuPay"], ["net", "Netbanking", "All major Indian banks"]];
    return `${bar("Checkout")}
    <section class="step"><h2>1. Delivery address${a && !editing ? `<button class="link" data-a="editaddr">Change</button>` : ""}</h2>
      ${editing ? `<form class="form" data-f="addr" novalidate>
        ${f("name", "Full name", 'autocomplete="name"', "w")}${f("phone", "Mobile number", 'inputmode="numeric" maxlength="10" autocomplete="tel-national"', "w")}
        ${f("pin", "Pincode", 'inputmode="numeric" maxlength="6" autocomplete="postal-code"')}${f("city", "City", 'autocomplete="address-level2"')}
        ${f("line", "House number and street", 'autocomplete="address-line1"', "w")}${f("area", "Area or landmark", 'autocomplete="address-line2"', "w")}
        <label class="f w">State<select id="a-state"><option value="">Choose a state</option>${STATES.map(s => `<option ${s === st ? "selected" : ""}>${s}</option>`).join("")}</select></label>
        <div class="f w"><div id="aerr"></div><button class="btn ghost">Save address</button><p class="note">We deliver only within India for now.</p></div></form>`
      : `<div class="addr"><b>${esc(a.name)}</b>${esc(a.line)}, ${esc(a.area)}<br>${esc(a.city)}, ${esc(a.state)} ${esc(a.pin)}<br>Mobile ${esc(a.phone)}</div>`}</section>
    <section class="step"><h2>2. Payment</h2><div class="pay">${pays.map(([k, n, s]) => `<label><input type="radio" name="pay" id="pay-${k}" value="${k}" ${S.pay === k ? "checked" : ""}><span><b>${n}</b><small>${s}</small></span></label>`).join("")}</div>
      <p class="note">Cash on delivery is not available.</p></section>
    <section class="step" style="border:0;padding-bottom:0"><h2>3. Your order</h2><div class="mini">${lines.map(b => `<img src="${img(b.p.imgs[0])}" alt="${esc(b.p.name)}">`).join("")}</div></section>
    ${summary(t)}
    <label class="agree"><input type="checkbox" id="agree" ${cur().p.agree ? "checked" : ""}><span>I have checked the size and details. I understand this order cannot be returned or exchanged.</span></label>
    <div id="cerr" style="padding:0 16px 16px"></div>`;
  },

  done({ no }) {
    const o = S.orders.find(x => x.no === no);
    return `<div class="done"><div class="ring">${ic("check")}</div><h1>Order placed</h1><p>Thank you, ${esc(o.addr.name.split(" ")[0])}. We are getting your order ready.</p>
      <div class="ticket"><div><span>Order number</span><b>${o.no}</b></div><div><span>Paid</span><b>${rs(o.total)}</b></div><div><span>Arriving by</span><b>${fmt(o.eta)}</b></div><div><span>Delivering to</span><b>${esc(o.addr.city)} ${esc(o.addr.pin)}</b></div></div>
      <div class="stack"><button class="btn" data-a="order" data-no="${o.no}">Track order</button><button class="btn ghost" data-a="tab" data-v="home">Keep shopping</button></div></div>`;
  },

  orders() {
    return `${bar("My orders")}${S.orders.length ? S.orders.map(o => `<button class="ord" data-a="order" data-no="${o.no}"><img src="${img(o.items[0].img)}" alt=""><div><b>${o.items.length === 1 ? esc(o.items[0].name) : `${esc(o.items[0].name)} and ${o.items.length - 1} more`}</b><small>${o.no} · ${rs(o.total)}</small><span class="pill">Order placed</span></div>${ic("next")}</button>`).join("")
      : empty("box", "No orders yet", "When you order, you can track it here.", "Start browsing", "shoptab")}`;
  },

  order({ no }) {
    const o = S.orders.find(x => x.no === no);
    const steps = [["Order placed", fmt(o.date)], ["Packed at the shop", "We check every piece before it leaves"], ["Shipped", "You will get the courier tracking number"], ["Out for delivery", ""], ["Delivered", `Expected by ${fmt(o.eta)}`]];
    return `${bar("Order " + o.no)}
    <section class="step"><h2>Arriving by ${fmt(o.eta)}</h2><ol class="track">${steps.map(([h, s], i) => `<li class="${i === 0 ? "on" : ""}">${h}${s ? `<small>${s}</small>` : ""}</li>`).join("")}</ol></section>
    <section class="step" style="padding:20px 0 0"><h2 style="padding:0 16px">Pieces</h2>${o.items.map(it => `<div class="item"><img src="${img(it.img)}" alt=""><div><div class="nm">${esc(it.name)}</div><div class="mt">${esc(it.size)} · Qty ${it.qty}</div><div class="pr">${rs(it.price * it.qty)}</div></div></div>`).join("")}</section>
    <section class="step"><h2>Delivering to</h2><div class="addr"><b>${esc(o.addr.name)}</b>${esc(o.addr.line)}, ${esc(o.addr.area)}<br>${esc(o.addr.city)}, ${esc(o.addr.state)} ${esc(o.addr.pin)}<br>Mobile ${esc(o.addr.phone)}</div></section>
    <div class="sum"><div class="t" style="border:0;padding:0"><span>Paid by ${{ upi: "UPI", card: "card", net: "netbanking" }[o.pay]}</span><span>${rs(o.total)}</span></div></div>
    <div class="info">${ic("phone")}<span>Questions about this order? Call the shop on ${SHOP.phone}.</span></div>`;
  },

  account() {
    const a = S.addr;
    return `<header class="top"><h1 style="font-size:26px">Account</h1></header>
    <div class="hello"><h2>${a ? "Namaste, " + esc(a.name.split(" ")[0]) : "Namaste"}</h2><p>${a ? "Mobile " + esc(a.phone) : "Your orders and address stay on this phone."}</p></div>
    <div class="menu">
      <button data-a="go" data-v="orders">${ic("box")}<span>My orders<small>${S.orders.length ? S.orders.length + " placed" : "Track and view orders"}</small></span>${ic("next")}</button>
      <button data-a="tab" data-v="wish">${ic("heart")}<span>Wishlist<small>${S.wish.length} saved</small></span>${ic("next")}</button>
      <button data-a="go" data-v="address">${ic("pin")}<span>Delivery address<small>${a ? esc(a.city) + " " + esc(a.pin) : "Add an address"}</small></span>${ic("next")}</button>
      <button data-a="go" data-v="store">${ic("home")}<span>Visit the shop<small>Khajanchi Market, Indore</small></span>${ic("next")}</button>
      <button data-a="go" data-v="policies">${ic("doc")}<span>Delivery and policies</span>${ic("next")}</button>
      <div class="rowi">${ic("phone")}<span>Call the shop<small>${SHOP.phone} · ${SHOP.hours}</small></span></div>
    </div>`;
  },

  address() {
    const a = S.addr, d = S.draft, st = d.state ?? a?.state ?? "";
    const f = (id, label, extra = "", w = "") => `<label class="f ${w}">${label}<input id="a-${id}" value="${esc(d[id] ?? a?.[id] ?? "")}" ${extra}></label>`;
    return `${bar("Delivery address")}<section class="step" style="border:0"><form class="form" data-f="addr" novalidate>
      ${f("name", "Full name", "", "w")}${f("phone", "Mobile number", 'inputmode="numeric" maxlength="10"', "w")}${f("pin", "Pincode", 'inputmode="numeric" maxlength="6"')}${f("city", "City")}
      ${f("line", "House number and street", "", "w")}${f("area", "Area or landmark", "", "w")}
      <label class="f w">State<select id="a-state"><option value="">Choose a state</option>${STATES.map(s => `<option ${s === st ? "selected" : ""}>${s}</option>`).join("")}</select></label>
      <div class="f w"><div id="aerr"></div><button class="btn">Save address</button></div></form></section>`;
  },

  store() {
    return `${bar("Visit the shop")}<img src="${img("store")}" alt="Inside the Mahek Sarees shop" style="width:100%;aspect-ratio:4/3;object-fit:cover;object-position:center 20%">
    <div class="prose" style="padding-top:20px"><div><h3>${SHOP.name}, Indore</h3><p>${SHOP.address}</p></div><div><h3>Open</h3><p>${SHOP.hours}</p></div><div><h3>Call or write</h3><p>${SHOP.phone}<br>${SHOP.email}</p></div>
    <p>Come and see the full collection, try pieces on and get help with fitting.</p></div>`;
  },

  policies() {
    return `${bar("Delivery and policies")}<div class="prose">
      <div><h3>Delivery</h3><p>We deliver only within India for now. Delivery is free on orders above ${rs(SHOP.freeDeliveryAbove)}.</p></div>
      <div><h3>Returns and exchange</h3><p>We do not take returns or exchanges. Please check the size guide, photos and details before you order, and call the shop if you are unsure.</p></div>
      <div><h3>Payment</h3><p>Pay by UPI, credit or debit card, or netbanking. Cash on delivery is not available.</p></div></div>`;
  },
};

function summary(t) {
  return `<div class="sum"><div><span>Price</span><span>${rs(t.mrp)}</span></div>${t.off ? `<div class="g"><span>Discount</span><span>− ${rs(t.off)}</span></div>` : ""}<div><span>Delivery</span><span class="g">Free</span></div><div class="t"><span>Total</span><span>${rs(t.total)}</span></div></div>`;
}
function searchResults(q, pop) {
  q = q.trim().toLowerCase();
  if (!q) return `<div class="pad"><h3>Popular searches</h3><div class="wrap">${pop.map(t => `<button class="chip" data-a="fill" data-q="${t}">${t}</button>`).join("")}</div></div>
    <section class="sec"><div class="sec-h"><h2>Most loved</h2></div><div class="row">${PRODUCTS.filter(p => p.loved).map(card).join("")}</div></section>`;
  const words = q.split(/\s+/);
  const hit = PRODUCTS.filter(p => { const t = `${p.name} ${catName(p.cat)} ${p.colour} ${p.fabric} ${p.work} ${p.occ.join(" ")}`.toLowerCase(); return words.every(w => t.includes(w)); });
  return hit.length ? `<div class="count" style="padding-top:8px">${hit.length} ${hit.length === 1 ? "piece" : "pieces"}</div><div class="grid" style="padding-bottom:24px">${hit.map(card).join("")}</div>`
    : `<div class="empty">${ic("search")}<h2>No match for “${esc(q)}”</h2><p>Try a colour, a fabric or a category such as lehenga.</p></div>`;
}
const fmt = ms => new Date(ms).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

// ---------- render ----------
const TABS = [["home", "Home", "home"], ["shop", "Shop", "shop"], ["wish", "Wishlist", "heart"], ["bag", "Bag", "bag"], ["account", "Account", "user"]];
const NO_TABS = ["product", "checkout", "done", "search", "order", "address"];

function render(restore) {
  const c = cur();
  view.innerHTML = V[c.v](c.p || (c.p = {}));
  view.scrollTop = restore ? c.y || 0 : 0;
  tabsEl.hidden = NO_TABS.includes(c.v);
  const root = stack[0].v, n = bagCount();
  tabsEl.innerHTML = TABS.map(([v, l, i]) => `<button class="tab ${root === v ? "on" : ""}" data-a="tab" data-v="${v}">${ic(i)}${v === "bag" && n ? `<span class="badge">${n}</span>` : ""}<span>${l}</span></button>`).join("");
  ctaEl.innerHTML = cta(c);
  view.querySelectorAll(".snap").forEach(sn => sn.addEventListener("scroll", () => {
    const i = Math.round(sn.scrollLeft / sn.clientWidth);
    if (sn.dataset.dots) [...$("#" + sn.dataset.dots).children].forEach((d, k) => d.classList.toggle("on", k === i));
    if (sn.dataset.count && $("#" + sn.dataset.count)) $("#" + sn.dataset.count).textContent = `${i + 1} / ${sn.children.length}`;
  }, { passive: true }));
  if (c.v === "search") { const q = $("#q"); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
  save();
}
function cta(c) {
  if (c.v === "product") { const p = P(c.p.id); return `<div class="cta"><button class="sq ${S.wish.includes(p.id) ? "on" : ""}" data-a="wish" data-id="${p.id}" aria-label="Save">${ic("heart")}</button><button class="btn" data-a="add">Add to bag · ${rs(p.price)}</button></div>`; }
  if (c.v === "bag" && S.bag.length) return `<div class="cta"><div class="tot"><small>Total</small><b>${rs(totals().total)}</b></div><button class="btn" data-a="go" data-v="checkout">Checkout</button></div>`;
  if (c.v === "checkout") return `<div class="cta" style="flex-direction:column;gap:6px"><button class="btn" data-a="pay">Pay ${rs(totals().total)}</button><p class="note" style="margin:0;text-align:center">Demo app. No money is taken.</p></div>`;
  return "";
}

function toast(msg, label, act) {
  layer.querySelector(".toast")?.remove();
  const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status");
  t.innerHTML = `<span>${msg}</span>${label ? `<button data-a="${act}">${label}</button>` : ""}`;
  if (tabsEl.hidden && !ctaEl.innerHTML) t.style.bottom = "20px";
  layer.append(t); clearTimeout(toast.t); toast.t = setTimeout(() => t.remove(), 3200);
}
function sheet(title, body) {
  closeSheet();
  layer.insertAdjacentHTML("beforeend", `<div class="scrim" data-a="scrim"><div class="sheet" role="dialog" aria-label="${title}"><div class="grab"></div><div class="sheet-h"><h2>${title}</h2><button class="ib" data-a="closesheet" aria-label="Close">${ic("close")}</button></div>${body}</div></div>`);
}
const closeSheet = () => layer.querySelector(".scrim")?.remove();

function readAddr() {
  const g = id => $("#a-" + id).value.trim();
  const a = { name: g("name"), phone: g("phone"), pin: g("pin"), city: g("city"), line: g("line"), area: g("area"), state: g("state") };
  let e = "";
  if (a.name.length < 2) e = "Enter your full name.";
  else if (!/^[6-9]\d{9}$/.test(a.phone)) e = "Enter a 10 digit Indian mobile number.";
  else if (!/^[1-9]\d{5}$/.test(a.pin)) e = "Enter a 6 digit pincode.";
  else if (!a.city) e = "Enter your city.";
  else if (!a.line) e = "Enter your house number and street.";
  else if (!a.state) e = "Choose your state.";
  if (e) { $("#aerr").innerHTML = `<p class="err" style="margin:0 0 10px">${e}</p>`; return null; }
  return a;
}

// ---------- actions ----------
const A = {
  back, tab: d => tab(d.v), go: d => go(d.v), search: () => go("search"), shoptab: () => tab("shop"),
  product: d => go("product", { id: d.id }),
  list: d => go("list", { cat: d.cat, occ: d.occ, new: d.new, occChip: d.occchip }),
  occchip(d) { const p = cur().p; p.occ = p.occ === d.occ ? undefined : d.occ; p.occChip = p.occ ? 1 : undefined; render(); },
  wish(d) {
    const i = S.wish.indexOf(d.id); i < 0 ? S.wish.unshift(d.id) : S.wish.splice(i, 1);
    const y = view.scrollTop; render(); view.scrollTop = y;
    toast(i < 0 ? "Saved to your wishlist" : "Removed from your wishlist", i < 0 && stack[0].v !== "wish" ? "View" : "", "wishtab");
  },
  wishtab: () => tab("wish"), bagtab: () => tab("bag"),
  size(d) { cur().p.size = d.s; view.querySelectorAll(".sz").forEach(b => b.classList.toggle("on", b.dataset.s === d.s)); $("#szerr").innerHTML = ""; },
  add() {
    const c = cur().p, p = P(c.id);
    if (!c.size) { $("#szerr").innerHTML = `<p class="err">Choose a size first.</p>`; $("#szerr").scrollIntoView({ block: "center", behavior: "smooth" }); return; }
    const b = S.bag.find(x => x.id === p.id && x.size === c.size);
    b ? b.qty++ : S.bag.push({ id: p.id, size: c.size, qty: 1 });
    const y = view.scrollTop; render(); view.scrollTop = y; toast("Added to your bag", "View bag", "bagtab");
  },
  sizeguide() {
    sheet("Size guide", `<p class="note" style="margin:0 0 8px">Measurements are in inches. Lehenga length can be altered at the shop.</p><table><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hip</th></tr>
      ${[["S", 34, 28, 36], ["M", 36, 30, 38], ["L", 38, 32, 40], ["XL", 40, 34, 42], ["XXL", 42, 36, 44]].map(r => `<tr>${r.map((x, i) => i ? `<td>${x}</td>` : `<td><b>${x}</b></td>`).join("")}</tr>`).join("")}</table>
      <p class="note">Between two sizes? Pick the larger one, or call the shop on ${SHOP.phone}.</p>`);
  },
  filter() {
    const p = cur().p, ch = (k, v, l) => `<button class="chip ${(p[k] || "") === v ? "on" : ""}" data-a="setf" data-k="${k}" data-val="${v}">${l}</button>`;
    sheet("Filter and sort", `<h3>Sort by</h3><div class="wrap">${ch("sort", "", "Recommended")}${ch("sort", "new", "Newest")}${ch("sort", "low", "Price, low to high")}${ch("sort", "high", "Price, high to low")}</div>
      <h3>Price</h3><div class="wrap">${ch("price", "", "Any")}${ch("price", "0-5000", "Under ₹5,000")}${ch("price", "5000-15000", "₹5,000 to ₹15,000")}${ch("price", "15000-30000", "₹15,000 to ₹30,000")}${ch("price", "30000-999999", "Above ₹30,000")}</div>
      <button class="btn" data-a="applyf">Show pieces</button>`);
  },
  setf(d) { cur().p[d.k] = d.val || undefined; A.filter(); },
  applyf() { closeSheet(); render(); },
  clearfilter() { const p = cur().p; p.price = p.sort = undefined; if (p.occChip) p.occ = p.occChip = undefined; render(); },
  closesheet: closeSheet,
  scrim(d, e) { if (e.target.classList.contains("scrim")) { closeSheet(); if (cur().v === "list") render(); } },
  fill(d) { cur().p.q = d.q; render(); },
  qty(d) { const b = S.bag[d.i]; b.qty += +d.d; if (b.qty < 1) S.bag.splice(d.i, 1); if (b.qty > 5) b.qty = 5; const y = view.scrollTop; render(); view.scrollTop = y; },
  remove(d) { S.bag.splice(d.i, 1); render(); toast("Removed from your bag"); },
  tosave(d) { const [b] = S.bag.splice(d.i, 1); if (!S.wish.includes(b.id)) S.wish.unshift(b.id); render(); toast("Moved to your wishlist"); },
  editaddr() { cur().p.edit = 1; render(); },
  order: d => { if (cur().v === "done") stack = [{ v: "account" }, { v: "orders" }]; go("order", { no: d.no }); },
  pay() {
    const err = m => { $("#cerr").innerHTML = `<p class="err">${m}</p>`; $("#cerr").scrollIntoView({ block: "center", behavior: "smooth" }); };
    if (!S.addr || cur().p.edit) return err("Save your delivery address first.");
    if (!$("#agree").checked) return err("Please tick the box to confirm you have checked your order.");
    const lines = bagLines(), t = totals(lines), now = Date.now();
    const o = { no: "MS" + String(now).slice(-7), date: now, eta: now + 7 * 864e5, total: t.total, pay: S.pay, addr: S.addr,
      items: lines.map(b => ({ id: b.id, name: b.p.name, img: b.p.imgs[0], size: b.size, qty: b.qty, price: b.p.price })) };
    S.orders.unshift(o); S.bag = [];
    stack = [{ v: "home" }, { v: "done", p: { no: o.no } }]; render();
  },
};

document.addEventListener("click", e => {
  const el = e.target.closest("[data-a]"); if (!el) return;
  const fn = A[el.dataset.a]; if (fn) { if (el.tagName !== "LABEL") e.preventDefault(); fn(el.dataset, e); }
});
document.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target.dataset.f;
  if (f === "pin") {
    const v = $("#pincode").value.trim(), ok = /^[1-9]\d{5}$/.test(v);
    $("#pinmsg").innerHTML = ok ? `<p class="okmsg">We deliver to ${v}. Arrives in 5 to 7 days.</p>` : `<p class="err">Enter a 6 digit Indian pincode.</p>`;
  }
  if (f === "addr") {
    const a = readAddr(); if (!a) return;
    S.addr = a; S.draft = {};
    if (cur().v === "address") { back(); toast("Address saved"); } else { cur().p.edit = 0; const y = view.scrollTop; render(); view.scrollTop = y; }
  }
});
document.addEventListener("input", e => {
  const t = e.target;
  if (t.id === "q") { cur().p.q = t.value; $("#sres").innerHTML = searchResults(t.value, ["Bridal lehenga", "Silk saree", "Banarasi", "Poshak", "Blouse", "Suit set"]); }
  if (t.id.startsWith("a-")) { S.draft[t.id.slice(2)] = t.value; save(); }
  if (t.name === "pay") { S.pay = t.value; save(); }
  if (t.id === "agree") cur().p.agree = t.checked;
});
document.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });

// Keep the session across a republish of the page.
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S, stack }));
const start = d => { if (d?.S) Object.assign(S, d.S); if (Array.isArray(d?.stack) && d.stack.length) stack = d.stack; render(); };
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
