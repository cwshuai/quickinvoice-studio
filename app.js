const GUMROAD_PRODUCT_ID = "uQUS4_ev5MjzhP3QrKJ0WQ==";
const ISSUER_STORAGE_KEY = "qi_issuer_v1";

const DEFAULT_ISSUER = {
  fromName: "Alex Chen Studio",
  fromDetails: "hello@alexstudio.dev\nPayPal / Wise: payments@alexstudio.dev",
  currency: "$",
  notes: "Thank you for your business! Please complete payment within 7 days.",
};

const STYLES = [
  { id: "classic", name: "Classic Clean", pro: false },
  { id: "stripe", name: "Stripe Indigo", pro: true },
  { id: "slate", name: "Dark Slate", pro: true },
  { id: "agency", name: "Agency Bold", pro: true },
];

let state = {
  isPro: localStorage.getItem("qi_pro") === "1",
  style: "classic",
  items: [
    { desc: "UI/UX Design & Landing Page", qty: 1, rate: 450 },
    { desc: "Frontend Development & Deployment", qty: 1, rate: 350 },
  ],
};

const $ = (id) => document.getElementById(id);

function renderStylePills() {
  const wrap = $("styleGroup");
  wrap.innerHTML = "";
  STYLES.forEach((s) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "style-btn" + (state.style === s.id ? " active" : "");
    btn.textContent = s.name + (s.pro && !state.isPro ? " 🔒" : "");
    btn.onclick = () => {
      if (s.pro && !state.isPro) { openModal(); return; }
      state.style = s.id;
      renderStylePills();
      renderPreview();
    };
    wrap.appendChild(btn);
  });
}

function renderItemsEditor() {
  const list = $("itemsList");
  list.innerHTML = "";
  state.items.forEach((it, idx) => {
    const row = document.createElement("div");
    row.className = "item-row";
    row.innerHTML = `
      <input type="text" value="${it.desc.replace(/"/g, "&quot;")}" placeholder="Service description" />
      <input type="number" min="1" value="${it.qty}" />
      <input type="number" min="0" step="1" value="${it.rate}" />
      <button type="button" class="rm-btn">×</button>
    `;
    const [dEl, qEl, rEl, rmEl] = row.children;
    dEl.oninput = () => { state.items[idx].desc = dEl.value; renderPreview(); };
    qEl.oninput = () => { state.items[idx].qty = parseFloat(qEl.value) || 0; renderPreview(); };
    rEl.oninput = () => { state.items[idx].rate = parseFloat(rEl.value) || 0; renderPreview(); };
    rmEl.onclick = () => { state.items.splice(idx, 1); renderItemsEditor(); renderPreview(); };
    list.appendChild(row);
  });
}

function fmt(n) {
  return $("currency").value + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function renderPreview() {
  const paper = $("invoicePaper");
  paper.className = `invoice-paper style-${state.style}`;
  $("pInvNumber").textContent = $("invNumber").value;
  $("pFromName").textContent = $("fromName").value;
  $("pFromDetails").textContent = $("fromDetails").value;
  $("pToName").textContent = $("toName").value;
  $("pToDetails").textContent = $("toDetails").value;
  $("pIssueDate").textContent = $("issueDate").value;
  $("pDueDate").textContent = $("dueDate").value;
  $("pNotes").textContent = $("notes").value;

  let subtotal = 0;
  $("pItemsBody").innerHTML = state.items.map((it) => {
    const amt = (it.qty || 0) * (it.rate || 0);
    subtotal += amt;
    return `<tr><td>${it.desc.replace(/</g, "&lt;")}</td><td class="num">${it.qty}</td><td class="num">${fmt(it.rate)}</td><td class="num">${fmt(amt)}</td></tr>`;
  }).join("");

  const discPct = parseFloat($("discountRate").value) || 0;
  const taxPct = parseFloat($("taxRate").value) || 0;
  const discAmt = subtotal * (discPct / 100);
  const afterDisc = subtotal - discAmt;
  const taxAmt = afterDisc * (taxPct / 100);
  const total = afterDisc + taxAmt;

  $("pSubtotal").textContent = fmt(subtotal);
  $("discountRow").classList.toggle("hidden", discPct <= 0);
  $("pDiscount").textContent = `-${fmt(discAmt)} (${discPct}%)`;
  $("taxRow").classList.toggle("hidden", taxPct <= 0);
  $("pTax").textContent = `${fmt(taxAmt)} (${taxPct}%)`;
  $("pTotal").textContent = fmt(total);

  const hideWm = state.isPro && $("hideWatermark").checked;
  $("pWatermark").classList.toggle("hidden", hideWm);
}

function updateProUI() {
  $("planBadge").textContent = state.isPro ? "PRO" : "FREE";
  $("planBadge").classList.toggle("is-pro", state.isPro);
  renderStylePills();
  renderPreview();
}

function openModal() { $("licenseMsg").textContent = ""; $("licenseModal").classList.remove("hidden"); }
function closeModal() { $("licenseModal").classList.add("hidden"); }

let savePulseTimer = null;

function formatISODate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function initDefaultDates() {
  const today = new Date();
  const due = new Date(today.getTime() + 7 * 86400000);
  $("issueDate").value = formatISODate(today);
  $("dueDate").value = formatISODate(due);
}

function loadIssuerProfile() {
  try {
    const raw = localStorage.getItem(ISSUER_STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (typeof saved.fromName === "string") $("fromName").value = saved.fromName;
    if (typeof saved.fromDetails === "string") $("fromDetails").value = saved.fromDetails;
    if (typeof saved.currency === "string") $("currency").value = saved.currency;
    if (typeof saved.notes === "string") $("notes").value = saved.notes;
  } catch {
    // Ignore storage read errors in restricted browsers
  }
}

function saveIssuerProfile() {
  try {
    const payload = {
      fromName: $("fromName").value,
      fromDetails: $("fromDetails").value,
      currency: $("currency").value,
      notes: $("notes").value,
    };
    localStorage.setItem(ISSUER_STORAGE_KEY, JSON.stringify(payload));
    const badge = $("savedBadge");
    if (badge) {
      badge.textContent = "✓ Saved locally";
      badge.classList.add("pulse");
      clearTimeout(savePulseTimer);
      savePulseTimer = setTimeout(() => {
        badge.classList.remove("pulse");
        badge.textContent = "✓ Auto-saved locally";
      }, 1200);
    }
  } catch {
    // Ignore quota / privacy mode errors
  }
}

function resetIssuerProfile() {
  try {
    localStorage.removeItem(ISSUER_STORAGE_KEY);
  } catch {
    // Ignore
  }
  $("fromName").value = DEFAULT_ISSUER.fromName;
  $("fromDetails").value = DEFAULT_ISSUER.fromDetails;
  $("currency").value = DEFAULT_ISSUER.currency;
  $("notes").value = DEFAULT_ISSUER.notes;
  const badge = $("savedBadge");
  if (badge) badge.textContent = "Reset to default";
  renderPreview();
}

const ISSUER_FIELDS = ["fromName", "fromDetails", "currency", "notes"];

["invNumber","currency","issueDate","dueDate","fromName","fromDetails","toName","toDetails","taxRate","discountRate","notes"]
  .forEach((id) => $(id).addEventListener("input", () => {
    if (ISSUER_FIELDS.includes(id)) saveIssuerProfile();
    renderPreview();
  }));

$("resetIssuerBtn").onclick = resetIssuerProfile;

$("addItemBtn").onclick = () => { state.items.push({ desc: "Consulting / Design Service", qty: 1, rate: 100 }); renderItemsEditor(); renderPreview(); };
$("hideWatermark").onchange = () => {
  if (!state.isPro && $("hideWatermark").checked) { $("hideWatermark").checked = false; openModal(); return; }
  renderPreview();
};
$("printPdfBtn").onclick = () => window.print();
$("openLicenseBtn").onclick = openModal;
$("closeModalBtn").onclick = closeModal;
$("licenseModal").onclick = (e) => { if (e.target === $("licenseModal")) closeModal(); };

$("verifyKeyBtn").onclick = async () => {
  const key = $("licenseKeyInput").value.trim();
  if (!key) { $("licenseMsg").style.color = "#f87171"; $("licenseMsg").textContent = "Please enter your Gumroad license key."; return; }
  $("licenseMsg").style.color = "#94a3b8"; $("licenseMsg").textContent = "Verifying...";
  try {
    const res = await fetch("https://api.gumroad.com/v2/licenses/verify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ product_id: GUMROAD_PRODUCT_ID, license_key: key }),
    });
    const data = await res.json();
    if (data.success && !data.purchase?.refunded && !data.purchase?.chargebacked) {
      state.isPro = true;
      localStorage.setItem("qi_pro", "1");
      $("hideWatermark").checked = true;
      $("licenseMsg").style.color = "#4ade80";
      $("licenseMsg").textContent = "✓ Pro unlocked! Enjoy all templates & zero watermark.";
      updateProUI();
      setTimeout(closeModal, 900);
    } else {
      $("licenseMsg").style.color = "#f87171";
      $("licenseMsg").textContent = "Invalid or refunded license key.";
    }
  } catch {
    $("licenseMsg").style.color = "#f87171";
    $("licenseMsg").textContent = "Verification failed — check connection.";
  }
};

initDefaultDates();
loadIssuerProfile();
renderItemsEditor();
updateProUI();
