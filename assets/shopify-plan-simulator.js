(function () {
  "use strict";

  var PLANS = [
    {
      id: "basic",
      label: "Basic",
      monthly: 35,
      spDomestic: 0.015,
      spIntl: 0.023,
      spFixed: 0.25,
      pspFee: 0.02
    },
    {
      id: "grow",
      label: "Grow",
      monthly: 94,
      spDomestic: 0.013,
      spIntl: 0.023,
      spFixed: 0.25,
      pspFee: 0.01
    },
    {
      id: "advanced",
      label: "Advanced",
      monthly: 357,
      spDomestic: 0.011,
      spIntl: 0.023,
      spFixed: 0.25,
      pspFee: 0.006
    },
    {
      id: "plus",
      label: "Plus",
      monthly: 2060,
      spDomestic: 0.005,
      spIntl: 0.015,
      spFixed: 0.25,
      pspFee: 0.002
    }
  ];

  var euro = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  });

  function $(id) {
    return document.getElementById(id);
  }

  function num(el, fallback) {
    if (!el) return fallback;
    var raw = String(el.value).trim().replace(/\s/g, "").replace(",", ".");
    var v = parseFloat(raw);
    return isFinite(v) ? v : fallback;
  }

  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function formatMoney(n) {
    return euro.format(Math.round(n));
  }

  function calcPlan(plan, ca, tx, domesticShare, pspFixed, pspPct) {
    var sub = plan.monthly * 12;
    var domesticCa = ca * domesticShare;
    var intlCa = ca * (1 - domesticShare);

    var spVar = domesticCa * plan.spDomestic + intlCa * plan.spIntl;
    var spFixedTotal = tx * plan.spFixed;
    var spTotal = spVar + spFixedTotal;
    var totalSp = sub + spTotal;

    var shopifyPspFee = ca * plan.pspFee;
    var pspCost = tx * pspFixed + ca * (pspPct / 100);
    var totalPsp = sub + shopifyPspFee + pspCost;

    return {
      sub: sub,
      spTotal: spTotal,
      totalSp: totalSp,
      shopifyPspFee: shopifyPspFee,
      pspCost: pspCost,
      totalPsp: totalPsp
    };
  }

  function bestIndex(totals) {
    var best = 0;
    for (var i = 1; i < totals.length; i++) {
      if (totals[i] < totals[best]) best = i;
    }
    return best;
  }

  function setText(id, value) {
    var el = $(id);
    if (el) el.textContent = value;
  }

  function highlightWinner(root, planId, mode) {
    var nodes = root.querySelectorAll("[data-plan]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var isWinner = el.getAttribute("data-plan") === planId;
      el.classList.toggle("is-winner-col", isWinner);
      el.classList.remove("is-winner-total");
    }

    var totalId = mode === "psp" ? "sim-totalPsp-" + planId : "sim-totalSp-" + planId;
    var totalCell = $(totalId);
    if (totalCell) totalCell.classList.add("is-winner-total");
  }

  function render() {
    var root = $("shopify-plan-simulator");
    if (!root) return;

    var ca = Math.max(0, num($("sim-ca"), 120000));
    var panier = Math.max(1, num($("sim-panier"), 80));
    var domesticPct = clamp(num($("sim-domestic"), 90), 0, 100);
    var domesticShare = domesticPct / 100;
    var toggle = $("sim-psp-toggle");
    var usePsp = !!(toggle && toggle.checked);
    var pspFixed = Math.max(0, num($("sim-psp-fixed"), 0.3));
    var pspPct = clamp(num($("sim-psp-pct"), 1.4), 0, 15);
    var tx = Math.round(ca / panier);

    setText("sim-tx-count", tx.toLocaleString("fr-FR"));

    var pspFields = $("sim-psp-fields");
    if (pspFields) pspFields.hidden = !usePsp;

    var pspRows = root.querySelectorAll("[data-psp-row]");
    for (var r = 0; r < pspRows.length; r++) {
      pspRows[r].hidden = !usePsp;
    }

    var results = [];
    for (var i = 0; i < PLANS.length; i++) {
      results.push(calcPlan(PLANS[i], ca, tx, domesticShare, pspFixed, pspPct));
    }

    for (var j = 0; j < PLANS.length; j++) {
      var id = PLANS[j].id;
      var res = results[j];
      setText("sim-sub-" + id, formatMoney(res.sub));
      setText("sim-sp-" + id, formatMoney(res.spTotal));
      setText("sim-totalSp-" + id, formatMoney(res.totalSp));
      setText("sim-shopifyPsp-" + id, formatMoney(res.shopifyPspFee));
      setText("sim-pspCost-" + id, formatMoney(res.pspCost));
      setText("sim-totalPsp-" + id, formatMoney(res.totalPsp));
    }

    var mode = usePsp ? "psp" : "sp";
    var totals = results.map(function (res) {
      return usePsp ? res.totalPsp : res.totalSp;
    });
    highlightWinner(root, PLANS[bestIndex(totals)].id, mode);

    var bestSp = bestIndex(results.map(function (res) { return res.totalSp; }));
    setText(
      "sim-reco-sp",
      PLANS[bestSp].label +
        " — " +
        formatMoney(results[bestSp].totalSp) +
        " / an avec Shopify Payments"
    );

    var recPspWrap = $("sim-reco-psp-wrap");
    if (recPspWrap) {
      recPspWrap.hidden = !usePsp;
      if (usePsp) {
        var bestPsp = bestIndex(results.map(function (res) { return res.totalPsp; }));
        setText(
          "sim-reco-psp",
          PLANS[bestPsp].label +
            " — " +
            formatMoney(results[bestPsp].totalPsp) +
            " / an avec PSP tiers"
        );
      }
    }
  }

  function bind() {
    var root = $("shopify-plan-simulator");
    if (!root) return;

    // Délégation : survit si le DOM des inputs est retouché (i18n, etc.)
    root.addEventListener("input", function (e) {
      if (e.target && e.target.matches("input")) render();
    });
    root.addEventListener("change", function (e) {
      if (e.target && e.target.matches("input")) render();
    });

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }
})();
