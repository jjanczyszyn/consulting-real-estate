/* Live ROI calculator */
(function () {
  const $ = (id) => document.getElementById(id);
  const ids = ["agents", "leads", "conv", "comm", "after"];
  const els = {};
  ids.forEach(id => els[id] = $(id));

  function read() {
    return {
      agents: +els.agents.value,
      leadsPerAgentPerMonth: +els.leads.value,
      conversionPct: +els.conv.value,
      commissionPerSide: +els.comm.value,
      afterHoursPct: +els.after.value,
    };
  }

  function fmtMoney(n) {
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
    if (n >= 1e3) return "$" + Math.round(n / 1000) + "k";
    return "$" + Math.round(n);
  }

  function render() {
    const i = read();
    const m = BEACON.model(i);

    // labels
    $("v-agents").textContent = i.agents;
    $("v-leads").textContent = i.leadsPerAgentPerMonth;
    $("v-totalleads").textContent = (i.agents * i.leadsPerAgentPerMonth).toLocaleString();
    $("v-conv").textContent = i.conversionPct.toFixed(1) + "%";
    $("v-comm").textContent = BEACON.fmt(i.commissionPerSide);
    $("v-after").textContent = i.afterHoursPct + "%";

    // outputs — headline is NET year-1 value
    $("r-gross").textContent = fmtMoney(m.netYear1);
    $("r-commission").textContent = BEACON.fmt(m.revenueFromConversion);
    $("r-deals").textContent = "+" + Math.round(m.incrementalDeals) + " deals/yr";
    $("r-capacity").textContent = BEACON.fmt(m.capacityValue);
    $("r-cost").textContent = "−" + BEACON.fmt(m.year1Cost);
    $("r-net").textContent = BEACON.fmt(m.netYear1);
    $("r-roi").textContent = m.roiMultiple.toFixed(1) + "×";
    $("r-payback").textContent = m.paybackMonths < 1
      ? "<1 mo"
      : m.paybackMonths.toFixed(1) + " mo";
  }

  ids.forEach(id => els[id].addEventListener("input", render));

  $("reset").addEventListener("click", () => {
    els.agents.value = 40; els.leads.value = 22; els.conv.value = 1.1;
    els.comm.value = 16000; els.after.value = 55;
    render();
  });

  render();
})();
