(() => {
  const SLIDES = [
    {
      src: "assets/hero-pasture.jpg",
      fb: "assets/hero-pasture.jpg",
      alt: "Open pasture and sky at Muthwani Farm",
      title: "Muthwani Pastures",
      sub: "Rotational grazing and healthy livestock",
      focusTop: false,
    },
    {
      src: "assets/founder-herd.jpg",
      fb: "assets/founder-herd.jpg",
      alt: "Muthwani Farm cattle and founder in the field",
      title: "Hands-On Stewardship",
      sub: "Ethical care from pasture to table",
      focusTop: true,
    },
  ];

  const track = document.getElementById("lensTrack");
  const dotsWrap = document.getElementById("lensDots");
  const prevBtn = document.getElementById("lensPrev");
  const nextBtn = document.getElementById("lensNext");
  const shell = track ? track.closest(".lens-shell") || track.parentElement : null;

  if (!track) return;

  const cards = SLIDES.map((item, i) => {
    const card = document.createElement("figure");
    card.className = "lens-card" + (i === 0 ? " is-active" : "");

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.alt;
    img.loading = "eager";
    img.decoding = "async";
    img.dataset.fallback = item.fb;
    if (item.focusTop) img.classList.add("focus-top");

    img.addEventListener("error", () => {
      if (img.dataset.fallback && img.src.indexOf(img.dataset.fallback) === -1) {
        img.src = img.dataset.fallback;
      }
    });

    const caption = document.createElement("figcaption");
    caption.className = "lens-caption";

    const title = document.createElement("p");
    title.className = "lens-caption-title";
    title.textContent = item.title;

    const sub = document.createElement("p");
    sub.className = "lens-caption-sub";
    sub.textContent = item.sub;

    caption.appendChild(title);
    caption.appendChild(sub);
    card.appendChild(img);
    card.appendChild(caption);

    return card;
  });

  // Repeat cards enough times so wide screens and -50% marquee wrap stay seamless
  const baseSet = [...cards];
  while (baseSet.length < 4) {
    cards.forEach((card, idx) => {
      const extraClone = card.cloneNode(true);
      extraClone.classList.remove("is-active");
      extraClone.setAttribute("aria-hidden", "true");
      extraClone.querySelectorAll("img").forEach((img) => {
        img.loading = "eager";
      });
      baseSet.push(extraClone);
      if (baseSet.length >= 4 && idx === cards.length - 1) return;
    });
  }

  const marqueeWrap = document.createElement("div");
  marqueeWrap.className = "lens-marquee-track";

  baseSet.forEach((card) => marqueeWrap.appendChild(card));
  baseSet.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.classList.remove("is-active");
    clone.setAttribute("aria-hidden", "true");
    clone.querySelectorAll("img").forEach((img) => {
      img.loading = "eager";
    });
    marqueeWrap.appendChild(clone);
  });

  track.innerHTML = "";
  track.appendChild(marqueeWrap);

  let activeIndex = 0;
  const dots = [];

  const setActive = (index) => {
    activeIndex = ((index % cards.length) + cards.length) % cards.length;
    const allCards = marqueeWrap.querySelectorAll(".lens-card");
    allCards.forEach((card, idx) => {
      card.classList.toggle("is-active", idx % cards.length === activeIndex);
    });
    dots.forEach((dot, idx) => {
      const isCurrent = idx === activeIndex;
      dot.classList.toggle("is-active", isCurrent);
      dot.setAttribute("aria-selected", String(isCurrent));
    });
  };

  if (dotsWrap) {
    dotsWrap.innerHTML = "";
    cards.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "lens-dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Show slide ${i + 1}`);
      dot.setAttribute("aria-selected", String(i === 0));
      dot.addEventListener("click", () => {
        setActive(i);
        marqueeWrap.classList.add("is-paused");
      });
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      setActive(activeIndex - 1);
      marqueeWrap.classList.add("is-paused");
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      setActive(activeIndex + 1);
      marqueeWrap.classList.add("is-paused");
    });
  }

  const pauseMarquee = () => marqueeWrap.classList.add("is-paused");
  const resumeMarquee = () => marqueeWrap.classList.remove("is-paused");

  track.addEventListener("pointerdown", pauseMarquee, { passive: true });
  window.addEventListener("pointerup", resumeMarquee, { passive: true });
  window.addEventListener("pointercancel", resumeMarquee, { passive: true });

  if (shell) {
    shell.addEventListener("mouseenter", pauseMarquee);
    shell.addEventListener("mouseleave", resumeMarquee);
  }
})();