// 1. Put your WhatsApp number here (international format, no +, spaces or leading 0)
const WHATSAPP = "254700000000";

const PRICE_PER_TRAY = 450; // tray of 30 eggs
const wa = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const kes = (n) => "KES " + n.toLocaleString("en-KE");

// Every link with data-wa opens WhatsApp with that message ready to send
document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = wa(a.dataset.wa);
  a.target = "_blank";
  a.rel = "noopener";
});

// Egg order builder
let trays = 1;
const $ = (id) => document.getElementById(id);

function render() {
  const total = trays * PRICE_PER_TRAY;
  $("count").textContent = trays;
  $("unit").textContent = trays === 1 ? "tray" : "trays";
  $("eggsTotal").textContent = `${trays * 30} eggs`;
  $("total").textContent = kes(total);
  updateLink();
  const t = $("total");
  t.classList.remove("pop");
  void t.offsetWidth; // restart the animation
  t.classList.add("pop");
}
function updateLink() {
  const total = trays * PRICE_PER_TRAY;
  const name = $("custName").value.trim();
  const place = $("custPlace").value.trim();
  $("orderBtn").href = wa(
    `Hi Muthwani Farm, I'd like to order ${trays} ${trays === 1 ? "tray" : "trays"} of eggs (${trays * 30} eggs) for ${kes(total)}.` +
    (name ? ` My name is ${name}.` : "") +
    ` My delivery location is: ${place}`
  );
}
$("custName").oninput = $("custPlace").oninput = updateLink;

$("plus").onclick = () => { trays = Math.min(trays + 1, 20); render(); };
$("minus").onclick = () => { trays = Math.max(trays - 1, 1); render(); };
render();

// Solid nav once the page scrolls
const nav = $("nav");
const onScroll = () => nav.classList.toggle("solid", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Start the delivery radius pulse when it comes into view
const radar = document.querySelector(".radar");
new IntersectionObserver(([e], obs) => {
  if (e.isIntersecting) { radar.classList.add("on"); obs.disconnect(); }
}, { threshold: 0.4 }).observe(radar);

$("year").textContent = new Date().getFullYear();


// M-Pesa payment. The api/ functions run in test mode until live Daraja keys are added.
const payBtn = $("payBtn");
const payStatus = $("payStatus");
const say = (msg, kind = "") => { payStatus.textContent = msg; payStatus.className = "pay-status " + kind; };

payBtn.onclick = async () => {
  const phone = $("phone").value.trim();
  if (!phone) return say("Enter your M-Pesa number.", "err");
  payBtn.disabled = true;
  say("Sending payment request...");
  try {
    const res = await fetch("/api/pay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ trays, phone })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Could not start the payment.");
    say(`Check your phone and enter your M-Pesa PIN to pay ${kes(data.amount)}.` + (data.mock ? " (test mode)" : ""));
    poll(data.checkoutRequestId);
  } catch (e) {
    say(e instanceof SyntaxError ? "Payment service not reachable here. Use the Vercel site or vercel dev." : e.message, "err");
    payBtn.disabled = false;
  }
};

async function poll(id, tries = 0) {
  try {
    if (tries > 20) throw new Error("No confirmation yet. If money left your account, message us on WhatsApp.");
    const r = await (await fetch(`/api/status?id=${encodeURIComponent(id)}`)).json();
    if (r.status === "pending") return setTimeout(() => poll(id, tries + 1), 2000);
    payBtn.disabled = false;
    if (r.status === "success") say(`Payment received. Receipt ${r.receipt}. We will contact you to arrange delivery.`, "ok");
    else say(r.message, "err");
  } catch (e) {
    payBtn.disabled = false;
    say(e.message, "err");
  }
}

// Mobile menu
const menuBtn = $("menuBtn");
const setMenu = (open) => { nav.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); };
menuBtn.onclick = () => setMenu(!nav.classList.contains("open"));
$("menu").addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

// The test payment is shown on previews and local testing only, never on the live site.
// When real M-Pesa is ready, change this to: const SHOW_PAYMENT = true;
const SHOW_PAYMENT = location.hostname !== "muthwani-farm.vercel.app";
$("payBox").hidden = !SHOW_PAYMENT;

// Produce catalogue. "crop" items are retail or wholesale; "animal" items are ordered by quantity.
const PRODUCTS = [
  { name: "Eggs", img: "eggs", bg: "#f7ecd9", cat: "farm", mode: "crop", retail: "KES 16 each, KES 450 a tray of 30" },
  { name: "Beans", img: "beans", bg: "#f3dfe0", cat: "veg", mode: "crop", options: ["Wairimu", "Rosecoco", "Mwitemania", "Nyayo", "Yellow beans"] },
  { name: "Onions", img: "onion", bg: "#f3e1e8", cat: "veg", mode: "crop" },
  { name: "Tomatoes", img: "tomato", bg: "#fbe3df", cat: "veg", mode: "crop" },
  { name: "Sweet potatoes", img: "sweetpotato", bg: "#efe2ea", cat: "veg", mode: "crop" },
  { name: "Maize", img: "maize", bg: "#fbf1c7", cat: "veg", mode: "crop" },
  { name: "Carrots", img: "carrot", bg: "#fde8d2", cat: "veg", mode: "crop" },
  { name: "Sukuma wiki", img: "sukuma", bg: "#e0f0dd", cat: "veg", mode: "crop" },
  { name: "Managu", img: "managu", bg: "#dcebd8", cat: "veg", mode: "crop" },
  { name: "Mangoes", img: "mango", bg: "#fdf0cf", cat: "fruit", mode: "crop" },
  { name: "Bananas", img: "banana", bg: "#fdf3c5", cat: "fruit", mode: "crop" },
  { name: "Honey", img: "honey", bg: "#fbefcf", cat: "farm", mode: "crop" },
  { name: "Fish", img: "fish", bg: "#dcebf4", cat: "live", mode: "animal", unit: ["fish", "fish"] },
  { name: "Chicken", img: "chicken", bg: "#f6e4d6", cat: "live", mode: "animal", unit: ["chicken", "chickens"] },
  { name: "Rabbits", img: "rabbit", bg: "#ece8e1", cat: "live", mode: "animal", unit: ["rabbit", "rabbits"] }
];
const CATS = [["all", "All"], ["veg", "Vegetables and grains"], ["fruit", "Fruit"], ["farm", "Eggs and honey"], ["live", "Live animals"]];
const mk = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};

function productCard(p) {
  let mode = "retail", qty = 1, option = p.options ? p.options[0] : "";
  const card = mk("article", "p-card");
  card.dataset.cat = p.cat;
  const box = mk("div", "p-img");
  box.style.background = p.bg;
  const img = mk("img");
  img.src = `images/${p.img}.svg`; img.alt = p.name; img.loading = "lazy"; img.width = 200; img.height = 200;
  box.append(img);
  card.append(box, mk("h3", "", p.name));

  if (p.options) {
    const sel = mk("select", "p-select");
    sel.setAttribute("aria-label", p.name + " variety");
    p.options.forEach((o) => sel.append(new Option(o, o)));
    sel.onchange = () => { option = sel.value; update(); };
    card.append(sel);
  }
  const seg = mk("div", "seg");
  const price = mk("p", "p-price");
  const cta = mk("a", "btn");
  const count = mk("strong", "", "1");

  if (p.mode === "crop") {
    seg.setAttribute("role", "group");
    seg.setAttribute("aria-label", p.name + " buying option");
    const btns = [["retail", "Retail"], ["wholesale", "Wholesale"]].map(([m, label]) => {
      const b = mk("button", "", label);
      b.type = "button";
      b.onclick = () => { mode = m; update(); };
      b.dataset.m = m;
      return b;
    });
    seg.append(...btns);
  } else {
    seg.classList.add("qty");
    const minus = mk("button", "", "\u2212"), plus = mk("button", "", "+");
    minus.type = plus.type = "button";
    minus.setAttribute("aria-label", "Fewer"); plus.setAttribute("aria-label", "More");
    minus.onclick = () => { qty = Math.max(1, qty - 1); update(); };
    plus.onclick = () => { qty = Math.min(500, qty + 1); update(); };
    seg.append(minus, count, plus);
  }
  card.append(seg, price, cta);

  function update() {
    const what = p.name + (option ? ` (${option})` : "");
    seg.querySelectorAll("button[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === mode));
    cta.target = "_blank"; cta.rel = "noopener";
    if (p.mode === "animal") {
      const word = p.unit[qty === 1 ? 0 : 1];
      count.textContent = qty;
      price.textContent = "Ask for today's price";
      cta.textContent = `Ask about ${qty} ${word}`;
      cta.href = wa(`Hi Muthwani Farm, I'd like ${qty} ${word}. What is the price and when can I get them?`);
    } else if (mode === "retail") {
      price.textContent = p.retail || "Ask for today's price";
      if (p.name === "Eggs") { cta.textContent = "Order eggs"; cta.href = "#eggs"; cta.removeAttribute("target"); }
      else { cta.textContent = "Ask for retail price"; cta.href = wa(`Hi Muthwani Farm, what is the retail price of ${what}?`); }
    } else {
      price.textContent = "Ask for a wholesale quote";
      cta.textContent = "Request wholesale quote";
      cta.href = wa(`Hi Muthwani Farm, I'd like a wholesale quote for ${what}. Quantity needed: `);
    }
  }
  update();
  return card;
}

const grid = $("products"), chips = $("chips");
PRODUCTS.forEach((p) => grid.append(productCard(p)));
CATS.forEach(([key, label], i) => {
  const b = mk("button", "", label);
  b.type = "button";
  b.setAttribute("aria-pressed", i === 0);
  b.onclick = () => {
    chips.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    grid.querySelectorAll(".p-card").forEach((c) => { c.hidden = key !== "all" && c.dataset.cat !== key; });
  };
  chips.append(b);
});
