/* ============================================================
   Shared fake-but-coherent data + value model
   Client: Harborview Realty (fictional 40-agent brokerage)
   ============================================================ */
window.BEACON = (function () {

  // ---- Client baseline (the numbers our whole story is built on) ----
  const baseline = {
    agents: 40,
    leadsPerAgentPerMonth: 22,        // firm-wide ~880 leads/mo
    conversionPct: 1.1,               // lead -> closed transaction (industry: 0.4–1.2%)
    commissionPerSide: 16000,         // gross commission per closed side ($640k home @ ~2.5%)
    afterHoursPct: 55,                // share of inbound that lands outside 9–6
    avgFirstResponseHours: 8,         // today, dragged down by nights/weekends
    txPerYear: 360,                   // ~9 closings per agent
  };

  // ---- The value model (transparent, two-lever) ----
  // Lever A: faster + 24/7 response lifts conversion.
  // Lever B: AI reclaims agent hours (content, follow-up, transaction admin).
  function model(i) {
    const annualLeads = i.agents * i.leadsPerAgentPerMonth * 12;
    const baseConv = i.conversionPct / 100;
    const baselineDeals = annualLeads * baseConv;

    // Response uplift scales with how much volume is currently going cold after hours.
    // Floor 25% relative lift (speed alone), +up to 25% more for 24/7 recovery.
    const responseUplift = 0.25 + 0.25 * (i.afterHoursPct / 100);
    const incrementalDeals = baselineDeals * responseUplift;
    const revenueFromConversion = incrementalDeals * i.commissionPerSide;

    // Capacity reclaimed: ~5 productive hrs/agent/week at a $45 loaded rate.
    const hoursPerAgentPerWeek = 5;
    const hoursSaved = i.agents * hoursPerAgentPerWeek * 48; // 48 working weeks
    const capacityValue = hoursSaved * 45;

    const grossAnnualValue = revenueFromConversion + capacityValue;

    // Year-1 program cost (see Roadmap): build + platform/usage + support.
    const year1Cost = 86000;
    const netYear1 = grossAnnualValue - year1Cost;
    const roiMultiple = grossAnnualValue / year1Cost;
    const paybackMonths = Math.max(0.5, year1Cost / (grossAnnualValue / 12));

    return {
      annualLeads, baselineDeals, responseUplift, incrementalDeals,
      revenueFromConversion, hoursSaved, capacityValue, grossAnnualValue,
      year1Cost, netYear1, roiMultiple, paybackMonths,
    };
  }

  // ---- Datasets for charts ----
  const datasets = {
    // MIT / InsideSales lead response decay (qualification odds, indexed to 5-min = 100)
    responseDecay: {
      labels: ["Within 5 min", "30 min", "1 hr", "5 hr", "24 hr", "48 hr+"],
      relativeOdds: [100, 30, 17, 6, 2, 1],
    },
    // Before / after funnel (annual, firm-wide) at baseline inputs
    funnel: {
      stages: ["Leads", "Engaged", "Toured", "Closed"],
      before: [10560, 3700, 950, 116],
      after: [10560, 6100, 1480, 161],
    },
    // Where the annual $ value comes from (waterfall-style bar)
    valueSources: {
      labels: ["New deals\n(speed + 24/7)", "Content &\nmarketing time", "Transaction\nadmin time", "Faster\nfollow-up"],
      values: [720000, 230000, 180000, 80000],
    },
    // NAR Sept 2025 — how often agents use AI today
    adoption: {
      labels: ["Daily", "Weekly", "A few times/mo", "Never"],
      values: [20, 22, 26, 32],
    },
    // After-hours inbound across a typical day (illustrative)
    dayParts: {
      labels: ["6a", "8a", "10a", "12p", "2p", "4p", "6p", "8p", "10p"],
      inquiries: [4, 9, 12, 14, 13, 16, 22, 26, 18],
    },
  };

  // ---- Sample AI-handled lead log (for realism in the UI) ----
  const leadLog = [
    { time: "11:42 PM", name: "The Okonkwo family", source: "Zillow", q: "Is 14 Marsh Lane still available? 3BR budget ~$700k", action: "Qualified · toured booked", status: "Won" },
    { time: "07:18 AM", name: "D. Reyes", source: "Website chat", q: "Pet-friendly rentals near Lincoln school?", action: "3 matches sent · agent looped in", status: "Active" },
    { time: "02:05 AM", name: "M. & J. Holloway", source: "Facebook ad", q: "First-time buyers, pre-approval question", action: "Nurtured · lender intro", status: "Active" },
    { time: "09:51 PM", name: "S. Varga", source: "Realtor.com", q: "Schedule a showing this weekend", action: "Booked Sat 11am", status: "Won" },
    { time: "06:33 AM", name: "T. Brennan", source: "Referral", q: "What's my condo worth in this market?", action: "Instant CMA · listing appt set", status: "Won" },
  ];

  // ---- Immersive listings: 3D tour proof points (see Research page for tiers) ----
  const tourStats = {
    savesLift: 32,        // Zillow: 3D Home listings saved 32% more often [primary]
    rentalViews: 44,      // Zillow rentals: +44% views with a 3D tour [primary]
    fasterSale: 31,       // Texas Tech: sold up to 31% faster [primary]
    priceLiftLow: 4, priceLiftHigh: 9, // +4–9% sale price [primary]
    wantMore: 70,         // Zillow: 70% of buyers wish more listings had 3D tours [primary]
    proShootCost: 500,    // pro Matterport shoot ~$350–600 [directional]
    captureMin: 20,       // ~20 min iPhone capture
  };

  // ---- Currency helpers ----
  const fmt = (n) => "$" + Math.round(n).toLocaleString("en-US");
  const fmtK = (n) => n >= 1e6 ? "$" + (n / 1e6).toFixed(2) + "M" : "$" + Math.round(n / 1000) + "k";
  const fmtNum = (n) => Math.round(n).toLocaleString("en-US");

  return { baseline, model, datasets, leadLog, tourStats, fmt, fmtK, fmtNum };
})();
