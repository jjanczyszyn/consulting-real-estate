/* Lightweight interactive 3D-tour mockup controller */
(function () {
  const root = document.getElementById("tour");
  if (!root) return;

  const scenes = Array.from(root.querySelectorAll(".tour__scene"));
  const pips = Array.from(root.querySelectorAll(".tour__pip"));
  const mapRooms = Array.from(root.querySelectorAll(".tour__map .room"));
  const roomTag = root.querySelector(".tour__roomtag .name");
  const order = scenes.map(s => s.dataset.room);
  let idx = 0;
  let timer = null;

  function go(i) {
    idx = (i + scenes.length) % scenes.length;
    const room = order[idx];
    scenes.forEach((s, k) => s.classList.toggle("active", k === idx));
    pips.forEach((p, k) => p.classList.toggle("on", k === idx));
    mapRooms.forEach(r => r.classList.toggle("active", r.dataset.room === room));
    if (roomTag) roomTag.textContent = scenes[idx].dataset.label || room;
  }
  function next() { go(idx + 1); }
  function prev() { go(idx - 1); }

  function autoplay() { stop(); timer = setInterval(next, 3200); }
  function stop() { if (timer) clearInterval(timer); timer = null; }

  root.querySelector(".tour__nav--next")?.addEventListener("click", () => { next(); autoplay(); });
  root.querySelector(".tour__nav--prev")?.addEventListener("click", () => { prev(); autoplay(); });
  pips.forEach((p, k) => p.addEventListener("click", () => { go(k); autoplay(); }));
  mapRooms.forEach(r => r.addEventListener("click", () => { go(order.indexOf(r.dataset.room)); autoplay(); }));
  root.querySelectorAll(".hotspot[data-go]").forEach(h =>
    h.addEventListener("click", () => { go(order.indexOf(h.dataset.go)); autoplay(); }));

  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", autoplay);

  go(0);
  // start autoplay only when scrolled into view
  new IntersectionObserver((e, obs) => {
    if (e[0].isIntersecting) { autoplay(); obs.disconnect(); }
  }, { threshold: 0.4 }).observe(root);
})();
