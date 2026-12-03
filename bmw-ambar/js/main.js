(() => {
  const header = document.getElementById("top-bar");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Video del hero: pausa manual, pausa con movimiento reducido y solo suena el movimiento cuando se ve */
  const video = document.getElementById("hero-video");
  const pauseBtn = document.getElementById("hero-pause");
  if (video && pauseBtn) {
    let userPaused = reduce;
    let visible = true;
    const setLabel = () => {
      const paused = userPaused;
      pauseBtn.setAttribute("aria-pressed", String(paused));
      pauseBtn.setAttribute("aria-label", paused ? "Reanudar el video de fondo" : "Pausar el video de fondo");
    };
    const sync = () => {
      if (userPaused || !visible) {
        video.pause();
      } else {
        const p = video.play();
        if (p && p.catch) p.catch(() => {});
      }
    };
    pauseBtn.addEventListener("click", () => {
      userPaused = !userPaused;
      setLabel();
      sync();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
          sync();
        },
        { threshold: 0.05 }
      ).observe(video);
    }
    setLabel();
    if (reduce) video.removeAttribute("autoplay");
    sync();
  }

  const items = document.querySelectorAll("[data-reveal]");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
  );
  items.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 90}ms`;
    io.observe(el);
  });
})();
