import {
  pricingConfig,
  toolContextLines,
  segments,
  pillar2Features,
  pillar3Features,
  proofPoints,
  sharedCtaSteps,
  painMatches,
  painDefaults,
} from "./data.js";

// ─── State ───────────────────────────────────────────────────────────────────
let currentSegment = "ceiling";

// ─── Pricing ─────────────────────────────────────────────────────────────────
function calcPricing(agents, tickets, aiResolutionPct) {
  const aiRate = aiResolutionPct / 100;
  const { botpress: bp, zendesk: zd, intercom: ic } = pricingConfig;
  const bpCost = bp.base + Math.max(0, (tickets - bp.included) * bp.overage);
  const zdCost = agents * zd.seatPerAgent + tickets * aiRate * zd.aiResolution;
  const icCost = agents * ic.seatPerAgent + tickets * aiRate * ic.aiResolution;
  const monthlySavingsVsZD = zdCost - bpCost;
  const annualSavingsVsZD = monthlySavingsVsZD * 12;
  const pctCheaperVsZD = Math.round((monthlySavingsVsZD / zdCost) * 100);
  return { bpCost, zdCost, icCost, annualSavingsVsZD, pctCheaperVsZD };
}

function fmt(n) {
  return "$" + Math.round(n).toLocaleString();
}

// ─── Pain → features ─────────────────────────────────────────────────────────
function painToFeatures(pain) {
  const p = pain.toLowerCase();
  const matched = painMatches
    .filter((m) => m.keywords.some((k) => p.includes(k)))
    .map((m) => m.feature);
  return (matched.length ? matched : [...painDefaults]).slice(0, 3);
}

// ─── Render helpers ──────────────────────────────────────────────────────────
function renderFeature({ name, outcome }) {
  return `<div class="op-feature">
    <div class="op-feature-name">${name}</div>
    <div class="op-feature-outcome">${outcome}</div>
  </div>`;
}

function renderProof({ metric, context, source }) {
  return `<div class="op-proof-item">
    <div class="op-proof-metric">${metric}</div>
    <div class="op-proof-context">${context}</div>
    <div class="op-proof-source">${source}</div>
  </div>`;
}

// ─── One-pager template ──────────────────────────────────────────────────────
function buildOnePager(data) {
  const {
    company,
    rep,
    email,
    segment,
    tool,
    agents,
    tickets,
    resolution,
    pain,
    showPricing = true,
  } = data;
  const pricing = calcPricing(agents, tickets, resolution);
  const date = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const seg = segments[segment];
  const contextLine =
    segment === "ceiling"
      ? (toolContextLines[tool] ?? toolContextLines.other)
      : seg.contextLine;

  const painFeatures = pain ? painToFeatures(pain) : [];
  const painBlock = pain
    ? `
    <div class="op-pain-callout">
      <div class="eyebrow text-xs" style="color:var(--text3);font-style:normal;margin-bottom:6px">What you told us</div>
      <div class="text-sm" style="color:var(--text2);margin-bottom:${painFeatures.length ? "14px" : "0"}">"${pain}"</div>
      ${
        painFeatures.length
          ? `
        <div class="eyebrow text-xs" style="color:var(--text3);margin-bottom:8px">How Botpress addresses this</div>
        ${painFeatures
          .map(
            (f) => `
          <div class="text-sm" style="color:var(--text2);padding:4px 0;border-top:1px solid var(--border)">
            <span style="color:var(--accent);font-weight:600">→</span> ${f}
          </div>`,
          )
          .join("")}
      `
          : ""
      }
    </div>`
    : "";

  const { bpCost, zdCost, icCost, annualSavingsVsZD, pctCheaperVsZD } = pricing;
  const savingsDisplay =
    pctCheaperVsZD > 0 ? `${fmt(annualSavingsVsZD)}/yr saved` : "Savings vary";
  const pctDisplay =
    pctCheaperVsZD > 0 ? `${pctCheaperVsZD}% cheaper than Zendesk` : "";

  const ctaSteps = [
    sharedCtaSteps[0],
    sharedCtaSteps[1],
    seg.ctaStep,
    sharedCtaSteps[2],
  ];

  return `
  <div class="op">
    <div class="op-header">
      <div class="op-meta">
        <div class="op-company-badge">For ${company || "Your Company"}</div>
        <div class="op-date">Prepared by ${rep || "Botpress Sales"} · ${date}</div>
      </div>
      <div>
        <img src="logo.svg" class="op-logo" alt="Botpress" />
      </div>
    </div>

    <div class="op-hero">
      <div class="op-headline">${seg.headline}</div>
      <div class="op-subheadline">${seg.subheadline}</div>
    </div>
<div class="op-value">    
    <div class="op-value-heading">${contextLine}</div>
      ${painBlock}
      <div class="op-pillars">
 
      <div class="op-pillar">
        <div class="op-pillar-num">01</div>
        <div class="op-pillar-title">${seg.pillar1Title}</div>
        ${seg.pillar1Features.map(renderFeature).join("")}
      </div>
      <div class="op-pillar">
        <div class="op-pillar-num">02</div>
        <div class="op-pillar-title">No ceiling</div>
        ${pillar2Features.map(renderFeature).join("")}
      </div>
      <div class="op-pillar">
        <div class="op-pillar-num">03</div>
        <div class="op-pillar-title">Better economics</div>
        ${pillar3Features.map(renderFeature).join("")}
      </div>
    </div>
    </div>


    ${showPricing ? `
    <div class="op-pricing">
      <div class="op-pricing-header">
        <div class="op-pricing-headline">
          Every agent you add costs <span>$165/mo on Zendesk</span>, <span>$114/mo on Intercom</span>.
          <br/>
          On Botpress: <span style="color:var(--green)">$0.</span>
        </div>
        ${
          pctCheaperVsZD > 0
            ? `
        <div class="op-savings-badge">
          <span class="op-savings-amount">${savingsDisplay}</span>
          <span class="op-savings-label">${pctDisplay}</span>
        </div>`
            : ""
        }
      </div>
      <table class="op-pricing-table">
        <thead>
          <tr>
            <th>Platform</th>
            <th>Per agent/mo</th>
            <th>Monthly (${agents} agents, ${tickets.toLocaleString()} tickets, ${resolution}% AI resolution)</th>
            <th>Annual cost</th>
          </tr>
        </thead>
        <tbody>
          <tr class="highlight">
            <td>Botpress</td>
            <td>$0</td>
            <td>${fmt(bpCost)}/mo</td>
            <td>${fmt(bpCost * 12)}/yr</td>
          </tr>
          <tr>
            <td>Zendesk Professional + Copilot</td>
            <td>$165</td>
            <td>${fmt(zdCost)}/mo</td>
            <td>${fmt(zdCost * 12)}/yr</td>
          </tr>
          <tr>
            <td>Intercom Advanced + Fin</td>
            <td>$114 + $0.99/resolution</td>
            <td>${fmt(icCost)}/mo</td>
            <td>${fmt(icCost * 12)}/yr</td>
          </tr>
        </tbody>
      </table>
      <div class="op-pricing-note">
        Pricing based on annual billing. Zendesk: $115/agent/mo Professional + $50/agent/mo Copilot + $1.00/AI resolution.
        Intercom: $85/seat/mo Advanced + $29/seat/mo Copilot + $0.99/Fin resolution.
        Botpress: $750/mo Team base, 1,500 conversations included, $0.50 overage.
        Estimates based on ${resolution}% AI resolution rate.
      </div>
    </div>` : ""}

    <div class="op-proof">
      ${proofPoints.map(renderProof).join("")}
    </div>

    <div class="op-cta">
      <div class="op-cta-left">
        <div class="op-cta-title">What happens next</div>
        <ul class="op-cta-steps">
          ${ctaSteps.map((s) => `<li>${s}</li>`).join("")}
        </ul>
      </div>
      ${
        rep || email
          ? `
      <div class="op-rep">
        <div class="op-rep-name">${rep || "Botpress Sales"}</div>
        <span class="op-rep-role">Botpress</span>
        ${email ? `<a class="op-rep-email" href="mailto:${email}">${email}</a>` : ""}
      </div>`
          : ""
      }
    </div>

    <div class="op-footer">
      Botpress · botpress.com · The AI platform for customer support<br>
      <span class="text-xs">Current references are Botpress Platform customers. Desk-specific metrics in progress.</span>
    </div>
  </div>`;
}

// ─── Form data ───────────────────────────────────────────────────────────────
function getFormData() {
  return {
    company:
      document.getElementById("f-company").value.trim() || "Your Company",
    contact: document.getElementById("f-contact").value.trim(),
    rep: document.getElementById("f-rep").value.trim(),
    email: document.getElementById("f-email").value.trim(),
    segment: currentSegment,
    tool: document.getElementById("f-tool").value,
    agents: parseInt(document.getElementById("f-agents").value) || 25,
    tickets: parseInt(document.getElementById("f-tickets").value) || 10000,
    resolution: parseInt(document.getElementById("f-resolution").value) || 40,
    pain: document.getElementById("f-pain").value.trim(),
    showPricing: document.getElementById("f-show-pricing").checked,
  };
}

// ─── Preview ─────────────────────────────────────────────────────────────────
function updatePreview() {
  document.getElementById("previewContainer").innerHTML =
    buildOnePager(getFormData());
}

function updateSliderVal() {
  document.getElementById("sliderVal").textContent =
    document.getElementById("f-resolution").value + "%";
}

// ─── Segment ─────────────────────────────────────────────────────────────────
function setSegment(s) {
  currentSegment = s;
  document
    .getElementById("seg-ceiling")
    .classList.toggle("active", s === "ceiling");
  document
    .getElementById("seg-email")
    .classList.toggle("active", s === "email");
  document.getElementById("currentToolGroup").style.display =
    s === "ceiling" ? "" : "none";
  updatePreview();
}

// ─── Link generation ─────────────────────────────────────────────────────────
function generateLink() {
  const encoded = btoa(
    unescape(encodeURIComponent(JSON.stringify(getFormData()))),
  );
  window.location.hash = "data=" + encoded;
  const url = window.location.href;
  navigator.clipboard
    .writeText(url)
    .then(() => {
      const btn = document.getElementById("btn-generate");
      btn.textContent = "Link copied!";
      btn.classList.add("success");
      setTimeout(() => {
        btn.textContent = "Copy shareable link";
        btn.classList.remove("success");
      }, 2500);
    })
    .catch(() => prompt("Copy this link:", url));
}

// ─── View switching ──────────────────────────────────────────────────────────
function showViewer(data) {
  document.getElementById("builderView").style.display = "none";
  document.getElementById("viewerView").style.display = "block";
  document.getElementById("pageTitle").textContent =
    `Botpress · ${data.company}`;
  document.getElementById("viewerContainer").innerHTML = buildOnePager(data);
}


// ─── Event listeners ─────────────────────────────────────────────────────────
function setupListeners() {
  [
    "f-company",
    "f-contact",
    "f-rep",
    "f-email",
    "f-agents",
    "f-tickets",
    "f-pain",
  ].forEach((id) =>
    document.getElementById(id).addEventListener("input", updatePreview),
  );

  document.getElementById("f-tool").addEventListener("change", updatePreview);
  document.getElementById("f-show-pricing").addEventListener("change", updatePreview);
  document.getElementById("f-resolution").addEventListener("input", () => {
    updateSliderVal();
    updatePreview();
  });

  document
    .getElementById("seg-ceiling")
    .addEventListener("click", () => setSegment("ceiling"));
  document
    .getElementById("seg-email")
    .addEventListener("click", () => setSegment("email"));

  document
    .getElementById("btn-generate")
    .addEventListener("click", generateLink);
  document.getElementById("btn-print").addEventListener("click", () => {
    document.getElementById("viewerContainer").innerHTML = buildOnePager(getFormData());
    window.print();
  });

  document.getElementById("btn-print-viewer").addEventListener("click", (e) => {
    e.preventDefault();
    window.print();
  });
}

// ─── Init ────────────────────────────────────────────────────────────────────
(function init() {
  const hash = window.location.hash;
  if (hash && hash.startsWith("#data=")) {
    try {
      const data = JSON.parse(decodeURIComponent(escape(atob(hash.slice(6)))));
      setupListeners();
      showViewer(data);
      return;
    } catch (e) {
      console.warn("Invalid one-pager data in URL");
    }
  }
  setupListeners();
  updateSliderVal();
  updatePreview();
  document.getElementById("currentToolGroup").style.display = "";
})();
