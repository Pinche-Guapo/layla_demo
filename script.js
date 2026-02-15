(function () {
  const revealItems = document.querySelectorAll(".reveal");
  if (revealItems.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.14 }
    );
    revealItems.forEach((node) => observer.observe(node));
  }

  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === current) {
      link.classList.add("is-active");
    }
  });

  const treatCountEl = document.getElementById("treatCount");
  const treatAddBtn = document.getElementById("treatAdd");
  const treatResetBtn = document.getElementById("treatReset");
  if (treatCountEl && treatAddBtn && treatResetBtn) {
    const key = "layla_treat_count";
    let count = Number(localStorage.getItem(key) || "0");
    const render = () => {
      treatCountEl.textContent = String(count);
    };
    render();

    treatAddBtn.addEventListener("click", () => {
      count += 1;
      localStorage.setItem(key, String(count));
      render();
    });

    treatResetBtn.addEventListener("click", () => {
      count = 0;
      localStorage.setItem(key, "0");
      render();
    });
  }

  const quoteBox = document.getElementById("quoteBox");
  const quoteShuffleBtn = document.getElementById("quoteShuffle");
  if (quoteBox && quoteShuffleBtn) {
    const quotes = [
      '"The blanket is warm. This meeting is postponed."',
      '"I heard the snack drawer. Continue."',
      '"Your keyboard is now a shared workspace."',
      '"Petting quota is below target. Resolve immediately."',
      '"Sunbeam secured. Operations stable."',
    ];
    quoteShuffleBtn.addEventListener("click", () => {
      const next = quotes[Math.floor(Math.random() * quotes.length)];
      quoteBox.textContent = next;
    });
  }

  const controls = document.getElementById("scheduleControls");
  const slots = document.querySelectorAll("#scheduleList .slot");
  if (controls && slots.length) {
    controls.addEventListener("click", (event) => {
      const btn = event.target.closest("button[data-shift]");
      if (!btn) return;

      controls.querySelectorAll(".tab-btn").forEach((tab) => tab.classList.remove("is-on"));
      btn.classList.add("is-on");

      const selected = btn.getAttribute("data-shift");
      slots.forEach((slot) => {
        const match = selected === "all" || slot.getAttribute("data-shift") === selected;
        slot.hidden = !match;
      });
    });
  }

  const galleryImages = Array.from(document.querySelectorAll("[data-lightbox-trigger]"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  if (
    galleryImages.length &&
    lightbox &&
    lightboxImg &&
    lightboxCaption &&
    closeBtn &&
    prevBtn &&
    nextBtn
  ) {
    let currentIndex = 0;

    const open = (index) => {
      currentIndex = index;
      const img = galleryImages[currentIndex];
      lightboxImg.src = img.src;
      lightboxCaption.textContent = img.alt || "Layla photo";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
    };

    const close = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
    };

    const step = (delta) => {
      currentIndex = (currentIndex + delta + galleryImages.length) % galleryImages.length;
      open(currentIndex);
    };

    galleryImages.forEach((img, index) => {
      img.addEventListener("click", () => open(index));
    });

    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", () => step(-1));
    nextBtn.addEventListener("click", () => step(1));

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) close();
    });

    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    });
  }
})();
