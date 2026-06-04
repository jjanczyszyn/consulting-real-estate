/* Before/after staging slider — drag the handle to reveal the AI-staged version */
(function () {
  const sliders = document.querySelectorAll(".ba-slider");
  sliders.forEach((slider) => {
    const before = slider.querySelector(".ba-before");
    const handle = slider.querySelector(".ba-handle");
    if (!before || !handle) return;
    let dragging = false;

    function setPct(pct) {
      pct = Math.max(0, Math.min(100, pct));
      before.style.clipPath = "inset(0 " + (100 - pct) + "% 0 0)";
      handle.style.left = pct + "%";
    }
    function fromEvent(e) {
      const rect = slider.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      setPct((x / rect.width) * 100);
    }

    slider.addEventListener("pointerdown", (e) => { dragging = true; slider.setPointerCapture?.(e.pointerId); fromEvent(e); });
    slider.addEventListener("pointermove", (e) => { if (dragging) fromEvent(e); });
    slider.addEventListener("pointerup", () => { dragging = false; });
    slider.addEventListener("pointercancel", () => { dragging = false; });
    // touch fallback
    slider.addEventListener("touchstart", (e) => { fromEvent(e); }, { passive: true });
    slider.addEventListener("touchmove", (e) => { fromEvent(e); }, { passive: true });

    // gentle auto-demo nudge when scrolled into view
    new IntersectionObserver((entries, obs) => {
      if (entries[0].isIntersecting) {
        let p = 50, dir = -1, steps = 0;
        const t = setInterval(() => {
          p += dir * 2; steps++;
          if (p <= 28 || p >= 72) dir *= -1;
          setPct(p);
          if (steps > 44) { clearInterval(t); setPct(50); }
        }, 28);
        obs.disconnect();
      }
    }, { threshold: 0.5 }).observe(slider);

    setPct(50);
  });
})();
