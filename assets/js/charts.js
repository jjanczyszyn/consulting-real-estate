/* Chart.js helpers — guarded so a page only renders the charts it has canvases for */
(function () {
  if (typeof Chart === "undefined") return;
  const D = window.BEACON.datasets;
  const C = {
    navy: "#16395b", navyDeep: "#0b1f33", amber: "#e0a13c", amberSoft: "#f0b95b",
    teal: "#1f9e8f", green: "#2f9e5f", slate: "#8499ad", grid: "rgba(132,153,173,0.18)",
  };
  Chart.defaults.font.family = "Inter, sans-serif";
  Chart.defaults.color = "#5b7186";

  function has(id) { return document.getElementById(id); }

  const charts = {
    decay(id) {
      if (!has(id)) return;
      new Chart(has(id), {
        type: "line",
        data: {
          labels: D.responseDecay.labels,
          datasets: [{
            data: D.responseDecay.relativeOdds,
            borderColor: C.amber, backgroundColor: "rgba(224,161,60,0.12)",
            fill: true, tension: 0.35, pointRadius: 5, pointBackgroundColor: C.amber,
            pointBorderColor: "#fff", pointBorderWidth: 2, borderWidth: 3,
          }],
        },
        options: {
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: (c) => `Relative odds: ${c.parsed.y} (5 min = 100)` } },
          },
          scales: {
            y: { beginAtZero: true, grid: { color: C.grid }, title: { display: true, text: "Relative odds of qualifying" } },
            x: { grid: { display: false } },
          },
        },
      });
    },

    funnel(id) {
      if (!has(id)) return;
      new Chart(has(id), {
        type: "bar",
        data: {
          labels: D.funnel.stages,
          datasets: [
            { label: "Today", data: D.funnel.before, backgroundColor: C.slate, borderRadius: 6, barPercentage: 0.7 },
            { label: "With Beacon", data: D.funnel.after, backgroundColor: C.amber, borderRadius: 6, barPercentage: 0.7 },
          ],
        },
        options: {
          maintainAspectRatio: false,
          plugins: { legend: { position: "top" } },
          scales: {
            y: { type: "logarithmic", grid: { color: C.grid }, title: { display: true, text: "Count (log scale)" } },
            x: { grid: { display: false } },
          },
        },
      });
    },

    valueSources(id) {
      if (!has(id)) return;
      new Chart(has(id), {
        type: "bar",
        data: {
          labels: D.valueSources.labels.map(l => l.split("\n")),
          datasets: [{
            data: D.valueSources.values,
            backgroundColor: [C.amber, C.teal, "#2f7fae", C.green], borderRadius: 8, barPercentage: 0.65,
          }],
        },
        options: {
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: (c) => "$" + c.parsed.y.toLocaleString() } },
          },
          scales: {
            y: { beginAtZero: true, grid: { color: C.grid }, ticks: { callback: (v) => "$" + (v / 1000) + "k" } },
            x: { grid: { display: false } },
          },
        },
      });
    },

    adoption(id) {
      if (!has(id)) return;
      new Chart(has(id), {
        type: "doughnut",
        data: {
          labels: D.adoption.labels,
          datasets: [{
            data: D.adoption.values,
            backgroundColor: [C.green, C.teal, C.amber, "#c3cdd7"], borderWidth: 2, borderColor: "#fff",
          }],
        },
        options: {
          maintainAspectRatio: false, cutout: "62%",
          plugins: { legend: { position: "right" }, tooltip: { callbacks: { label: (c) => `${c.label}: ${c.parsed}%` } } },
        },
      });
    },

    dayParts(id) {
      if (!has(id)) return;
      new Chart(has(id), {
        type: "bar",
        data: {
          labels: D.dayParts.labels,
          datasets: [{
            data: D.dayParts.inquiries,
            backgroundColor: D.dayParts.labels.map((_, i) => i >= 6 ? C.amber : C.slate),
            borderRadius: 5,
          }],
        },
        options: {
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: (c) => `${c.parsed.y} inquiries` } },
          },
          scales: { y: { beginAtZero: true, grid: { color: C.grid } }, x: { grid: { display: false } } },
        },
      });
    },
  };

  window.BEACON.charts = charts;
})();
