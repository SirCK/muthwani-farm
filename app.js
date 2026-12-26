const WHATSAPP = "254714346767";
    const waUrl = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
    // Smaller, compressed Unsplash images load much faster than the originals.
// Only Unsplash links get resized; your own files in the images folder are used as they are.
const sized = (url, w) => url.startsWith("http") ? url.split("?")[0] + `?auto=format&fit=crop&w=${w}&q=70` : url;
// Local illustrations shown if a photo fails to load.
const FALLBACK = { goat: "steak", beef: "steak", pork: "steak", chicken: "chicken", fish: "fish", managu: "managu", lettuce: "sukuma", tomatoes: "tomato", herbs: "managu", beans: "beans", sweetpotato: "sweetpotato", potatoes: "potato", milk: "milk", eggs: "eggs" };
document.addEventListener("error", (e) => {
  const t = e.target;
  if (!(t instanceof HTMLImageElement) || t.dataset.fb) return;
  t.dataset.fb = "1";
  t.src = `images/${t.dataset.fallback || "maize"}.svg`;
  t.classList.remove("object-cover");
  t.classList.add("object-contain", "p-6", "bg-sage/40");
}, true);
const kes = (n) => `KES ${Number(n).toLocaleString("en-KE")}`;
const priceText = (p) => (p.price == null ? "Ask for price" : kes(p.price));

    // 5 Marquee Images
    const MARQUEE_IMAGES = [
      { src: "images/farm-fresh-produce.jpg", label: "Fresh green produce", fb: "sukuma" },
      { src: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80", label: "Fresh Vegetables", fb: "sukuma" },
      { src: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=900&q=80", label: "Farm Cuts", fb: "steak" },
      { src: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=900&q=80", label: "Fresh Milk & Eggs", fb: "milk" },
      { src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80", label: "Harvest Basket", fb: "tomato" }
    ];

    const marqueeTrack = document.getElementById("marqueeTrack");
    [...MARQUEE_IMAGES, ...MARQUEE_IMAGES].forEach((item) => {
      const card = document.createElement("figure");
      card.className = "w-72 sm:w-80 shrink-0 rounded-2xl overflow-hidden border border-sage bg-cream";
      card.innerHTML = `
        <img src="${sized(item.src, 640)}" alt="${item.label}" width="640" height="430" loading="lazy" decoding="async" data-fallback="${item.fb || "maize"}" class="w-full h-48 object-cover" />
        <figcaption class="px-3.5 py-2 text-xs font-semibold text-forest">${item.label}</figcaption>
      `;
      marqueeTrack.appendChild(card);
    });

    // Catalogue covering requested Meat, Vegetables, and Milk & Eggs subcategories
    const PRODUCTS = [
      { id: "goat", name: "Goat Meat (1kg)", group: "meat", sub: "Goat meat", price: 850, img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=700&q=80" },
      { id: "beef", name: "Grass-Fed Beef (1kg)", group: "meat", sub: "Beef", price: 780, img: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=700&q=80" },
      { id: "chicken", name: "Free-Range Chicken", group: "meat", sub: "Chicken meat", price: 1100, img: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=700&q=80" },
      { id: "pork", name: "Farm Pork Cuts (1kg)", group: "meat", sub: "Pork", price: 720, img: "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?auto=format&fit=crop&w=700&q=80" },
      { id: "fish", name: "River/Pond Fish", group: "meat", sub: "Fish", price: 650, img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80" },

      { id: "managu", name: "Managu Bunch", group: "veg", sub: "Indigenous & Traditional Leafy Greens", price: 80, img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=700&q=80" },
      { id: "lettuce", name: "Crisp Salad Greens", group: "veg", sub: "Common Leafy & Salad Greens", price: 120, img: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=700&q=80" },
      { id: "tomatoes", name: "Vine Tomatoes (1kg)", group: "veg", sub: "Vine Vegetables", price: 160, img: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=700&q=80" },
      { id: "herbs", name: "Culinary Herbs Bundle", group: "veg", sub: "Culinary Herbs", price: 90, img: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=700&q=80" },
      { id: "beans", name: "Organic Beans (1kg)", group: "veg", sub: "Brassicas & Legumes", price: 240, img: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=700&q=80" },
      { id: "sweetpotato", name: "Sweet Potatoes (2kg)", group: "veg", sub: "Roots & Tubers", price: 220, img: "images/sweet-potatoes.jpg" },
      { id: "potatoes", name: "Irish Potatoes", group: "veg", sub: "Roots & Tubers", price: null, img: "images/potatoes.jpg" },

      { id: "milk", name: "Fresh Farm Milk (1L)", group: "dairy", sub: "Milk & Eggs", price: 110, img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=700&q=80" },
      { id: "eggs", name: "Farm Eggs (Tray of 30)", group: "dairy", sub: "Milk & Eggs", price: 450, img: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=700&q=80" }
    ];

    const cart = new Map();
    const storeGrid = document.getElementById("storeGrid");
    const categoryDropdown = document.getElementById("categoryDropdown");
    const storeSearch = document.getElementById("storeSearch");

    function renderProducts() {
      const filterVal = categoryDropdown.value;
      const query = storeSearch.value.trim().toLowerCase();
      const filtered = PRODUCTS.filter((p) => {
        const key = `${p.group}:${p.sub}`;
        const matchesCat = filterVal === "all" || filterVal === key;
        const matchesText = !query || p.name.toLowerCase().includes(query) || p.sub.toLowerCase().includes(query);
        return matchesCat && matchesText;
      });

      storeGrid.innerHTML = filtered.length
        ? filtered.map((p) => `
            <article class="bg-white rounded-2xl border border-sage overflow-hidden flex flex-col">
              <img src="${sized(p.img, 520)}" alt="${p.name}" width="520" height="352" loading="lazy" decoding="async" data-fallback="${FALLBACK[p.id] || "maize"}" class="w-full h-44 object-cover" />
              <div class="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p class="text-[11px] font-bold uppercase tracking-wider text-moss">${p.sub}</p>
                  <h3 class="font-display font-bold text-lg mt-0.5">${p.name}</h3>
                </div>
                <div class="flex items-center justify-between pt-2 border-t border-sage/70">
                  <span class="font-bold text-forest">${priceText(p)}</span>
                  <button type="button" data-add="${p.id}" class="bg-maize text-forest font-semibold text-sm px-3.5 py-1.5 rounded-full hover:bg-amber-300 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </article>
          `).join("")
        : `<p class="col-span-full text-center py-12 text-forest/70">No items match that filter.</p>`;
    }

    categoryDropdown.addEventListener("change", renderProducts);
    storeSearch.addEventListener("input", renderProducts);

    storeGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add]");
      if (!btn) return;
      const prod = PRODUCTS.find((x) => x.id === btn.dataset.add);
      if (!prod) return;
      const existing = cart.get(prod.id);
      cart.set(prod.id, { ...prod, qty: existing ? existing.qty + 1 : 1 });
      renderCart();
      btn.textContent = "Added";
      setTimeout(() => { btn.textContent = "Add to Cart"; }, 700);
    });

    // Cart Drawer
    const cartDrawer = document.getElementById("cartDrawer");
    const cartBackdrop = document.getElementById("cartBackdrop");
    cartDrawer.inert = true;
    const openCart = () => { cartDrawer.inert = false; cartDrawer.classList.remove("translate-x-full"); cartBackdrop.classList.remove("hidden"); };
    const closeCart = () => { cartDrawer.inert = true; cartDrawer.classList.add("translate-x-full"); cartBackdrop.classList.add("hidden"); };
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });
    document.getElementById("cartOpenBtn").addEventListener("click", openCart);
    document.getElementById("cartCloseBtn").addEventListener("click", closeCart);
    cartBackdrop.addEventListener("click", closeCart);

    function renderCart() {
      const items = [...cart.values()];
      const count = items.reduce((s, i) => s + i.qty, 0);
      const subtotal = items.reduce((s, i) => s + i.qty * (i.price || 0), 0);
      const hasUnpriced = items.some((i) => i.price == null);
      document.getElementById("cartBadge").textContent = count;
      document.getElementById("cartSubtotal").textContent = kes(subtotal) + (hasUnpriced ? " + items to quote" : "");

      const container = document.getElementById("cartItems");
      container.innerHTML = items.length
        ? items.map((i) => `
            <div class="flex items-center justify-between gap-3 bg-cream rounded-xl p-3 border border-sage">
              <div>
                <p class="font-semibold text-sm">${i.name}</p>
                <p class="text-xs text-forest/70">${i.price == null ? "Price on request" : kes(i.price) + " each"}</p>
              </div>
              <div class="flex items-center gap-2">
                <button type="button" data-qty="${i.id}:-1" class="w-7 h-7 rounded-full bg-white border border-sage font-bold">&minus;</button>
                <span class="text-sm font-bold w-5 text-center">${i.qty}</span>
                <button type="button" data-qty="${i.id}:+1" class="w-7 h-7 rounded-full bg-maize font-bold">+</button>
              </div>
            </div>
          `).join("")
        : `<p class="text-sm text-forest/70 text-center py-8">Your basket is empty.</p>`;

      const name = document.getElementById("cartName").value.trim();
      const loc = document.getElementById("cartLocation").value.trim();
      const lines = items.map((i) => `- ${i.qty}x ${i.name}${i.price == null ? " (price to confirm)" : " (" + kes(i.qty * i.price) + ")"}`).join("\n");
      const msg = items.length
        ? `Hi Muthwani Farm, I'd like to order:\n${lines}\nSubtotal: ${kes(subtotal)}${hasUnpriced ? " plus items to quote" : ""}${name ? `\nName: ${name}` : ""}${loc ? `\nLocation: ${loc}` : ""}`
        : "Hi Muthwani Farm, I'd like to place an order.";
      document.getElementById("checkoutWaBtn").href = waUrl(msg);
    }

    document.getElementById("cartItems").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qty]");
      if (!btn) return;
      const [id, deltaStr] = btn.dataset.qty.split(":");
      const item = cart.get(id);
      if (!item) return;
      const next = item.qty + Number(deltaStr);
      if (next <= 0) cart.delete(id);
      else cart.set(id, { ...item, qty: next });
      renderCart();
    });
    document.getElementById("cartName").addEventListener("input", renderCart);
    document.getElementById("cartLocation").addEventListener("input", renderCart);

    // Navigation Views
    function showView(view) {
      document.querySelectorAll(".view-section").forEach((s) => s.classList.toggle("active", s.id === `view-${view}`));
      document.querySelectorAll(".nav-link").forEach((btn) => {
        const active = btn.dataset.nav === view;
        btn.classList.toggle("border-maize", active);
        btn.classList.toggle("text-forest", active);
        btn.classList.toggle("border-transparent", !active);
        btn.classList.toggle("text-forest/75", !active);
      });
      if (location.hash !== `#${view}`) history.replaceState(null, "", `#${view}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (view === "contact" && window.initMuthwaniMap) setTimeout(window.initMuthwaniMap, 80);
    }

    document.querySelectorAll("[data-nav]").forEach((el) => el.addEventListener("click", () => showView(el.dataset.nav)));
    window.addEventListener("hashchange", () => {
      const v = location.hash.replace("#", "");
      if (["home", "store", "contact"].includes(v)) showView(v);
    });

    // Contact / Tour Form
    document.getElementById("directWaBtn").href = waUrl("Hi Muthwani Farm, I'd like to ask about produce and farm tours.");
    document.getElementById("inquiryForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("inqName").value.trim();
      const topic = document.getElementById("inqType").value;
      const notes = document.getElementById("inqGuests").value.trim();
      const text = `Hi Muthwani Farm, my name is ${name}. Inquiry: ${topic}${notes ? ` (${notes})` : ""}.`;
      window.open(waUrl(text), "_blank", "noopener");
    });

    document.getElementById("year").textContent = new Date().getFullYear();
    renderProducts();
    renderCart();
    const initial = location.hash.replace("#", "");
    if (["store", "contact"].includes(initial)) showView(initial);