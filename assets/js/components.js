/* Shared header + footer injection, nav state, reveal animations */
(function () {
  const page = document.body.getAttribute("data-page") || "";

  const links = [
    { href: "index.html", key: "home", label: "Overview" },
    { href: "solutions.html", key: "solutions", label: "Solutions" },
    { href: "case-studies.html", key: "cases", label: "Case Studies" },
    { href: "roi.html", key: "roi", label: "ROI Calculator" },
    { href: "roadmap.html", key: "roadmap", label: "Roadmap & Cost" },
    { href: "research.html", key: "research", label: "Research" },
  ];

  const headerHTML = `
    <header class="site-header">
      <div class="container nav">
        <a class="brand" href="index.html">
          <span class="brand__mark">B</span> Beacon<span class="accent">AI</span> Partners
        </a>
        <button class="nav__toggle" aria-label="Menu">☰</button>
        <nav class="nav__links">
          ${links.map(l => `<a href="${l.href}" class="${l.key === page ? "active" : ""}">${l.label}</a>`).join("")}
          <a class="btn btn--primary nav__cta" href="roadmap.html#engage">Book the pilot →</a>
        </nav>
      </div>
    </header>`;

  const footerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a class="brand" href="index.html"><span class="brand__mark">B</span> Beacon<span class="accent" style="color:var(--amber-400)">AI</span> Partners</a>
            <p style="margin-top:14px;max-width:340px;color:var(--slate-400)">
              We help real estate firms turn AI from a buzzword into booked revenue — one measurable workflow at a time.
            </p>
            <p class="disclaimer" style="margin-top:18px">
              Demo prepared for <b style="color:#fff">Harborview Realty</b>. All client names, dashboards and customer
              stories are illustrative. Dollar figures are modeled estimates, not guarantees. Cited third-party
              studies are real; see the Research page for tiers and sources.
            </p>
          </div>
          <div>
            <h5>Explore</h5>
            ${links.map(l => `<a href="${l.href}">${l.label}</a>`).join("")}
          </div>
          <div>
            <h5>The pilot</h5>
            <a href="roadmap.html#engage">90-day MVP plan</a>
            <a href="roi.html">Build your ROI case</a>
            <a href="research.html">Evidence base</a>
            <a href="mailto:hello@beaconai.partners">hello@beaconai.partners</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 Beacon AI Partners — illustrative consulting demo</span>
          <span>Built as a tangible proof-of-value, not a sales deck.</span>
        </div>
      </div>
    </footer>`;

  const headerSlot = document.getElementById("site-header");
  const footerSlot = document.getElementById("site-footer");
  if (headerSlot) headerSlot.outerHTML = headerHTML;
  if (footerSlot) footerSlot.outerHTML = footerHTML;

  // Mobile nav toggle
  const toggle = document.querySelector(".nav__toggle");
  const navLinks = document.querySelector(".nav__links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  }

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
})();
