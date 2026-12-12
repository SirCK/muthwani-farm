// 1. Put your WhatsApp number here (international format, no +, spaces or leading 0)
const WHATSAPP = "254714346767";

const PRICE_PER_TRAY = 480; // 30 eggs x KES 16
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
  $("orderBtn").href = wa(
    `Hi Meadowlay Farm, I'd like to order ${trays} ${trays === 1 ? "tray" : "trays"} of eggs (${trays * 30} eggs) for ${kes(total)}. My delivery location is: `
  );
  const t = $("total");
  t.classList.remove("pop");
  void t.offsetWidth; // restart the animation
  t.classList.add("pop");
}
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
