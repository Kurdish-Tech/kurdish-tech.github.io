// Small and dependency-free: nav state, mobile menu, reveal-on-scroll, counters, card glow, hero parallax.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  const nav = document.querySelector(".nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", scrollY > 20);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menuBtn = document.querySelector(".menu-btn");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
  };
  if (menuBtn) menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  document.querySelectorAll(".nav-links a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  // Numbers count up from zero the first time they are seen.
  const countUp = (el) => {
    const end = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec || "0", 10);
    const show = (v) => (el.textContent = v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }));
    if (reduce) return show(end);
    const t0 = performance.now();
    const dur = 1800;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      show(end * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(step);
    };
    show(0);
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("in");
        e.target.querySelectorAll("[data-count]").forEach(countUp);
        io.unobserve(e.target);
      }
    },
    { threshold: 0.18, rootMargin: "0px 0px -60px 0px" },
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // A soft gold light follows the pointer across each project card.
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // The emblem drifts a little against the pointer.
  const art = document.querySelector(".hero-art-in");
  if (art && !reduce && matchMedia("(pointer: fine)").matches) {
    let raf = 0;
    addEventListener(
      "pointermove",
      (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const x = e.clientX / innerWidth - 0.5;
          const y = e.clientY / innerHeight - 0.5;
          art.style.transform = `translate3d(${x * -22}px, ${y * -22}px, 0)`;
        });
      },
      { passive: true },
    );
  }

  root.classList.add("ready");
})();
