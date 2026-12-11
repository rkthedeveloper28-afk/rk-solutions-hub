const PRODUCTS = [
  {
    name: "RK AI — Enterprise Knowledge Engine",
    category: "ai",
    tag: "AI & Document RAG",
    desc: "Lightweight conversational assistant with custom dataset Q&A and instant PDF document querying.",
    status: "Live Prototype",
    url: "https://rkthedeveloper28-afk.github.io/rk-ai/"
  },
  {
    name: "RK Math AI — Scientific Solver",
    category: "ai",
    tag: "Computation Engine",
    desc: "Step-by-step equation solver and multi-page scientific calculator PWA with offline caching.",
    status: "Deployed",
    url: "https://rkthedeveloper-rk-math-ai.static.hf.space"
  },
  {
    name: "Institutional Hourly Attendance Suite",
    category: "enterprise",
    tag: "Campus & Workforce ERP",
    desc: "Role-based portal (Principal, HOD, Faculty) with automated daily, weekly, and monthly analytics.",
    status: "Ready Template",
    url: "https://rkthedeveloper28-afk.github.io/rk-official/"
  },
  {
    name: "RK Music — Offline Audio & Voice Suite",
    category: "utility",
    tag: "Android APK & PWA",
    desc: "Zero-storage offline audio player, 5-band equalizer, external mic recorder, and audio-only media engine.",
    status: "v1.0 APK Ready",
    url: "https://rkthedeveloper28-afk.github.io/rk-music/"
  }
];

const ESTIMATE_MATRIX = {
  web: { label: "Progressive Web App (PWA)", days: 5, stack: "HTML5, CSS3, Vanilla JS / React, Service Worker" },
  apk: { label: "Android Mobile App (APK)", days: 7, stack: "Capacitor + GitHub Actions CI/CD + Offline Storage" },
  ai: { label: "Domain-Specific Document AI", days: 10, stack: "Client-side PDF Parser + Custom Dataset / RAG" },
  erp: { label: "Business ERP & Attendance Suite", days: 14, stack: "Role-Based Auth + Analytics Dashboard + Export" },
  iot: { label: "ESP32 IoT Telemetry Dashboard", days: 12, stack: "ESP32 Firmware + WebSockets / Live Web Monitor" }
};

const SCALE_MULTIPLIER = {
  startup: { factor: 1, tier: "MVP Core Build" },
  sme: { factor: 1.6, tier: "Multi-Role Institutional Build" },
  enterprise: { factor: 2.5, tier: "Full Industrial Park Suite" }
};

// Render Products
function renderProducts(filter = "all") {
  const grid = document.getElementById("productGrid");
  const filtered = filter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  grid.innerHTML = filtered.map(item => `
    <article class="card">
      <div>
        <div class="card-tag">${item.tag}</div>
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
      </div>
      <div class="card-footer">
        <span>Status: <strong>${item.status}</strong></span>
        <a href="${item.url}" target="_blank" rel="noopener" class="card-link">Launch &rarr;</a>
      </div>
    </article>
  `).join("");
}

// Filter Buttons
document.getElementById("filterBar").addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-btn")) return;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  renderProducts(e.target.dataset.filter);
});

// Cost & Timeline Estimator
function updateEstimate() {
  const platform = document.getElementById("platformSelect").value;
  const scale = document.getElementById("scaleSelect").value;
  const offline = document.getElementById("offlineCheck").value;

  const base = ESTIMATE_MATRIX[platform];
  const mult = SCALE_MULTIPLIER[scale];
  const estDays = Math.ceil(base.days * mult.factor) + (offline === "cloud" ? 3 : 0);

  document.getElementById("estimateResult").innerHTML = `
    <div>
      <strong>${base.label} (${mult.tier})</strong>
      <p style="color: var(--muted); font-size: 0.85rem; margin-top: 0.25rem;">
        Recommended Stack: ${base.stack}
      </p>
    </div>
    <div style="text-align: right;">
      <span style="font-size: 0.8rem; color: var(--muted);">Estimated Delivery</span>
      <div style="font-size: 1.35rem; font-weight: 800; color: var(--accent);">~${estDays} Days</div>
    </div>
  `;
}

["platformSelect", "scaleSelect", "offlineCheck"].forEach(id => {
  document.getElementById(id).addEventListener("change", updateEstimate);
});

// Client RFP Local Storage Handler
const STORAGE_KEY = "rk_solutions_rfp_logs";

function loadInquiries() {
  const logs = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  const listEl = document.getElementById("inquiryList");
  document.getElementById("inquiryCount").textContent = logs.length;

  if (logs.length === 0) {
    listEl.innerHTML = `<p class="empty-msg">No inquiries logged yet. Submit a test brief on the left.</p>`;
    return;
  }

  listEl.innerHTML = logs.map(log => `
    <div class="inquiry-item">
      <strong>${log.clientName}</strong>
      <span>${log.clientContact} • ${log.date}</span>
      <p>${log.projectBrief}</p>
    </div>
  `).join("");
}

document.getElementById("rfpForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const logs = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  logs.unshift({
    clientName: document.getElementById("clientName").value.trim(),
    clientContact: document.getElementById("clientContact").value.trim(),
    projectBrief: document.getElementById("projectBrief").value.trim(),
    date: new Date().toLocaleDateString()
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
  e.target.reset();
  loadInquiries();
});

document.getElementById("exportRfpBtn").addEventListener("click", () => {
  const logs = localStorage.getItem(STORAGE_KEY) || "[]";
  const blob = new Blob([logs], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "rk-solutions-rfp-logs.json";
  a.click();
});

// Register Service Worker for Offline PWA Support
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

// Init
renderProducts();
updateEstimate();
loadInquiries();
