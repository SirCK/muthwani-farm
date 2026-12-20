// 1. Put your WhatsApp number here (international format, no +, spaces or leading 0)
const WHATSAPP = "254714346767";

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