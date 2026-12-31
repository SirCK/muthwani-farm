// Lens Card Slider — keeps the center card sharp and side cards softly scaled back
(() => {
  const SLIDES = [
    {
      src: "assets/hero-pasture.jpg",
      alt: "Open pasture and sky at Muthwani Farm",
      title: "Open Pasture",
      sub: "Natural grazing land in Muthwani",
      focusTop: false,
      fb: "maize"
    },
    {
      src: "assets/founder-herd.jpg",
      alt: "Standing in the Muthwani Farm pasture with cattle grazing behind",
      title: "Meet the Land & Herd",
      sub: "Free-range cattle on Day One",
      focusTop: true,
      fb: "steak"
    },
    {
      src: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=75",
      alt: "Fresh organic vegetables",
      title: "Fresh Produce",
      sub: "Leafy greens, herbs & seasonal harvests",
      focusTop: false,
      fb: "sukuma"
    },
    {
      src: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=900&q=75",
      alt: "Fresh farm milk and eggs",
      title: "Milk & Eggs",
      sub: "Daily farm staples delivered fresh",
      focusTop: false,
      fb: "milk"
    },
    {
      src: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=900&q=75",
      alt: "Fresh farm meat cuts",
      title: "Pasture-Raised Cuts",
      sub: "Goat meat, beef, chicken & pork",
      focusTop: false,
      fb: "steak"
    }
  ];

  const track = document.getElementById("lensTrack");
  const dotsWrap = document.getElementById("lensDots");
  const prevBtn = document.getElementById("lensPrev");
  const nextBtn = document.getElementById("lensNext");
  if (!track || !dotsWrap) return;
//setActive(closest)
  // Build cards
  SLIDES.forEach((item, i) => {
    const card = document.createElement("figure");
    card.className = "lens-card" + (i === 0 ? " is-active" : "");
    card.innerHTML = `
      <img
        src="${item.src}"
        alt="${item.alt}"
        loading="lazy"
        decoding="async"
        data-fallback="${item.fb}"
        class="${item.focusTop ? "focus-top" : ""}"
      />
      <figcaption class="lens-caption">
        <p class="lens-caption-title">${item.title}</p>
        <p class="lens-caption-sub">${item.sub}</p>
      </figcaption>
    `;
    track.appendChild(card);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "lens-dot" + (i === 0 ? " is-active" : "");
    dot.setAttribute("aria-label", `Go to slide ${i + 1}: ${item.title}`);
    dot.addEventListener("click", () => scrollToSlide(i));
    dotsWrap.appendChild(dot);
  });

  const cards = [...track.querySelectorAll(".lens-card")];
  const dots = [...dotsWrap.querySelectorAll(".lens-dot")];
  let activeIndex = 0;

  function setActive(index) {
    activeIndex = Math.max(0, Math.min(cards.length - 1, index));
    cards.forEach((c, i) => c.classList.toggle("is-active", i === activeIndex));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === activeIndex));
  }

  function scrollToSlide(index) {
    const target = cards[Math.max(0, Math.min(cards.length - 1, index))];
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    setActive(index);
  }

  // Highlight whichever card is closest to the center as the user scrolls/swipes
  let rafId = null;
  track.addEventListener("scroll", () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      const center = track.scrollLeft + track.clientWidth / 2;
      let closest = 0;
      let minDist = Infinity;
      cards.forEach((card, i) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(center - cardCenter);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });
      setActive(closest);
		  let autoTimer = null;
	  const startAuto = () => {
		stopAuto();
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		autoTimer = setInterval(() => {
		  const next = (activeIndex + 1) % cards.length;
		  scrollToSlide(next);
		}, 4500);
	  };
	  const stopAuto = () => {
		if (autoTimer) clearInterval(autoTimer);
		autoTimer = null;
  };

  track.addEventListener("pointerenter", stopAuto);
  track.addEventListener("pointerleave", startAuto);
  track.addEventListener("touchstart", stopAuto, { passive: true });
  startAuto();
    });
  }, { passive: true });

  if (prevBtn) prevBtn.addEventListener("click", () => scrollToSlide(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => scrollToSlide(activeIndex + 1));
  // Staggered scroll reveal for story cards
  const revealCards = [...document.querySelectorAll("[data-reveal]")];
  if (revealCards.length) {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealCards.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
      );
      revealCards.forEach((el) => observer.observe(el));
    }
  }
  
})();