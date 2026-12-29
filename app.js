// QuickInvoice Studio v2.1 — 4-Language Offline Invoice PDF Generator + Live Pro Preview + Universal $9 Key
const ACCEPTED_PRODUCT_IDS = ["uQUS4_ev5MjzhP3QrKJ0WQ==", "VwQe7LOCESoxP35LSu0eTg=="];
const ISSUER_STORAGE_KEY = "qi_issuer_v1";
const HISTORY_STORAGE_KEY = "qi_history_v1";
const LANG_STORAGE_KEY = "qi_lang";
const FREE_HISTORY_LIMIT = 3;

const I18N = {
  en: {
    pageTitle: "QuickInvoice Studio — Free Instant Freelance Invoice PDF Generator",
    haveKey: "Have a Pro Key?",
    unlockPro: "Unlock Pro — $9 Lifetime",
    savedInvoices: "Saved Invoices",
    save: "Save",
    nextNum: "Next #",
    csv: "CSV",
    emptyHist: "No saved invoices yet. Click Save to track locally.",
    invNum: "Invoice #",
    currency: "Currency",
    issueDate: "Issue Date",
    dueDate: "Due Date",
    from: "From (Your Name / Studio)",
    autoSaved: "✓ Auto-saved locally",
    savedNow: "✓ Saved locally",
    reset: "Reset",
    resetDone: "Reset to default",
    billTo: "Bill To (Client)",
    items: "Line Items",
    addItem: "+ Add Line Item",
    tax: "Tax (%)",
    discount: "Discount (%)",
    notes: "Payment Notes / Terms",
    template: 'Template Style <span class="hint">(🔒 = Pro)</span>',
    removeWm: "Remove footer watermark",
    printPdf: "Save / Print Clean PDF",
    docTitle: "INVOICE",
    billToLabel: "BILL TO",
    issueLabel: "ISSUE DATE:",
    dueLabel: "DUE DATE:",
    colDesc: "Description",
    colQty: "Qty",
    colRate: "Rate",
    colAmt: "Amount",
    subLabel: "Subtotal",
    discLabel: "Discount",
    taxLabel: "Tax",
    totalLabel: "Total Due",
    notesLabel: "NOTES & PAYMENT INSTRUCTIONS",
    modalTitle: "Unlock All-Access Pro ($9 Lifetime)",
    modalDesc: "One-time $9 payment (vs $240/yr cloud SaaS). Unlocks BOTH QuickInvoice Pro AND SafeMask Pro forever — 100% private in your browser.",
    perks: [
      "✓ Remove watermark from all PDF invoices & unlock 4 Executive Themes",
      "✓ Unlimited saved invoice history + 1-Click Tax Season CSV export",
      "✓ BONUS: Same key also unlocks SafeMask Pro (batch EXIF + tiled watermark + resize)",
      "✓ Lifetime updates — zero recurring subscriptions ever",
    ],
    proPreviewText: "Previewing Pro feature — unlock clean export + unlimited history + CSV for $9 once (also unlocks SafeMask Pro).",
    backToFree: "Back to Free",
    previewExportGate: "You're previewing a Pro theme/option! Unlock for $9 once (also unlocks SafeMask Pro), or switch back to Classic Clean for free export.",
    licenseKey: "Gumroad License Key",
    activate: "Activate Pro",
    getKey: "Get License Key ($9)",
    paid: "PAID",
    unpaid: "UNPAID",
    toastSaved: "✓ Saved to local history!",
    toastLoaded: "✓ Loaded invoice",
    toastNext: "✓ Ready for next invoice!",
    toastCsv: "✓ Exported invoices-tax-summary.csv!",
    toastLimit: "Free plan saves up to 3 invoices — unlock Pro for unlimited + CSV.",
  },
  zh: {
    pageTitle: "QuickInvoice Studio — 免登录多币种 PDF 发票与报税汇总",
    haveKey: "输入 Pro 激活码",
    unlockPro: "解锁 Pro — $9 买断",
    savedInvoices: "本地发票记录",
    save: "保存",
    nextNum: "下一张",
    csv: "导出CSV",
    emptyHist: "暂无记录，点击「保存」可纯本地追踪收款状态。",
    invNum: "发票编号",
    currency: "结算币种",
    issueDate: "开票日期",
    dueDate: "到期日期",
    from: "开票方（姓名 / 工作室）",
    autoSaved: "✓ 本地自动记住",
    savedNow: "✓ 已存至本地",
    reset: "重置",
    resetDone: "已恢复默认",
    billTo: "客户信息（收票方）",
    items: "费用明细",
    addItem: "+ 添加明细项",
    tax: "税率 (%)",
    discount: "折扣 (%)",
    notes: "收款备注 / 账期说明",
    template: '发票模板 <span class="hint">(🔒 = Pro)</span>',
    removeWm: "移除底部水印",
    printPdf: "保存 / 打印纯净 PDF",
    docTitle: "INVOICE / 发票",
    billToLabel: "BILL TO / 收票方",
    issueLabel: "开票日期:",
    dueLabel: "到期日:",
    colDesc: "项目明细",
    colQty: "数量",
    colRate: "单价",
    colAmt: "金额",
    subLabel: "小计",
    discLabel: "折扣",
    taxLabel: "税费",
    totalLabel: "应付总额",
    notesLabel: "备注与付款方式",
    modalTitle: "解锁全站通用 Pro（$9 终身买断）",
    modalDesc: "一次付费 $9（对比云端 SaaS $240/年）。同一个激活码同时永久解锁 QuickInvoice Pro 与 SafeMask Pro，财务数据 100% 留本地。",
    perks: [
      "✓ 彻底移除导出 PDF 底部水印 + 解锁 4 套高质感模板",
      "✓ 无限条本地历史发票记录 + 一键导出报税季 CSV",
      "✓ 附赠：同码通用解锁 SafeMask Pro（批量去 EXIF + 满屏水印 + 缩放）",
      "✓ 终身免费更新，永无月费",
    ],
    proPreviewText: "正在实时预览 Pro 效果 — $9 一次买断解锁纯净导出 + 无限历史 + CSV（同码解锁 SafeMask Pro）",
    backToFree: "切回免费版",
    previewExportGate: "当前使用了 Pro 模板/去水印预览。$9 一次买断即可解锁纯净导出（同码解锁 SafeMask Pro），也可切回 Classic Clean 免费导出。",
    licenseKey: "输入 Gumroad 授权密钥",
    activate: "立即激活 Pro",
    getKey: "获取授权密钥 ($9)",
    paid: "已收款",
    unpaid: "待收款",
    toastSaved: "✓ 已保存至本地历史！",
    toastLoaded: "✓ 已加载历史发票",
    toastNext: "✓ 已生成下一张编号！",
    toastCsv: "✓ 已导出报税汇总 CSV！",
    toastLimit: "免费版最多存 3 张，解锁 Pro 可无限保存 + 导出 CSV。",
  },
  ja: {
    pageTitle: "QuickInvoice Studio — 登録不要・完全ローカルPDF請求書作成",
    haveKey: "Proキー入力",
    unlockPro: "Pro解除 — $9 買い切り",
    savedInvoices: "保存済み請求書",
    save: "保存",
    nextNum: "次の番号",
    csv: "CSV出力",
    emptyHist: "まだ保存履歴はありません。「保存」でローカル管理できます。",
    invNum: "請求書番号",
    currency: "通貨",
    issueDate: "発行日",
    dueDate: "支払期限",
    from: "発行元（氏名 / スタジオ）",
    autoSaved: "✓ ローカル自動保存",
    savedNow: "✓ 保存しました",
    reset: "リセット",
    resetDone: "初期値に戻しました",
    billTo: "請求先（クライアント）",
    items: "請求明細",
    addItem: "+ 行を追加",
    tax: "消費税 (%)",
    discount: "割引 (%)",
    notes: "振込先・備考",
    template: 'テンプレート <span class="hint">(🔒 = Pro)</span>',
    removeWm: "フッター透かしを削除",
    printPdf: "PDF保存 / 印刷",
    docTitle: "請求書 / INVOICE",
    billToLabel: "BILL TO / 御中",
    issueLabel: "発行日:",
    dueLabel: "支払期限:",
    colDesc: "品目・内容",
    colQty: "数量",
    colRate: "単価",
    colAmt: "金額",
    subLabel: "小計",
    discLabel: "割引",
    taxLabel: "税額",
    totalLabel: "ご請求合計",
    notesLabel: "備考・お支払い方法",
    modalTitle: "全ツール共通 Pro 解除（$9 買い切り）",
    modalDesc: "一度きりの$9購入（年間$240のSaaS不要）。同一キーで QuickInvoice Pro と SafeMask Pro の両方を永久解除。",
    perks: [
      "✓ PDF透かし完全削除 + 4種のビジネス向けテンプレート",
      "✓ 請求書履歴の無制限保存 + 確定申告向けCSV一括出力",
      "✓ 特典：SafeMask Pro（一括EXIF削除・全面透かし）も同時解除",
      "✓ 今後のアップデートも追加料金ゼロ",
    ],
    proPreviewText: "Pro機能をプレビュー中 — $9買い切りで透かし無し出力＋無制限保存＋CSV（SafeMask Proも同時解除）",
    backToFree: "無料版に戻す",
    previewExportGate: "Proテンプレート／透かし削除をプレビュー中です。$9買い切りで解除、または Classic Clean で無料出力できます。",
    licenseKey: "Gumroad ライセンスキー",
    activate: "Proを有効化",
    getKey: "キーを購入 ($9)",
    paid: "入金済",
    unpaid: "未入金",
    toastSaved: "✓ ローカル履歴に保存しました！",
    toastLoaded: "✓ 請求書を読み込みました",
    toastNext: "✓ 次の請求書番号をセットしました！",
    toastCsv: "✓ CSVを出力しました！",
    toastLimit: "無料版は3件まで保存可能です。Proで無制限＆CSV出力に対応。",
  },
  es: {
    pageTitle: "QuickInvoice Studio — Generador de facturas PDF gratis y privado",
    haveKey: "¿Clave Pro?",
    unlockPro: "Pro — $9 Único",
    savedInvoices: "Facturas guardadas",
    save: "Guardar",
    nextNum: "Siguiente #",
    csv: "CSV",
    emptyHist: "Sin facturas guardadas aún. Pulsa Guardar.",
    invNum: "N.º factura",
    currency: "Moneda",
    issueDate: "Fecha emisión",
    dueDate: "Vencimiento",
    from: "De (Nombre / Estudio)",
    autoSaved: "✓ Guardado local",
    savedNow: "✓ Guardado ahora",
    reset: "Restablecer",
    resetDone: "Restablecido",
    billTo: "Facturar a (Cliente)",
    items: "Conceptos",
    addItem: "+ Añadir concepto",
    tax: "Impuesto (%)",
    discount: "Descuento (%)",
    notes: "Notas / Condiciones de pago",
    template: 'Estilo <span class="hint">(🔒 = Pro)</span>',
    removeWm: "Quitar marca de agua",
    printPdf: "Guardar / Imprimir PDF",
    docTitle: "FACTURA",
    billToLabel: "FACTURAR A",
    issueLabel: "EMISIÓN:",
    dueLabel: "VENCE:",
    colDesc: "Descripción",
    colQty: "Cant.",
    colRate: "Tarifa",
    colAmt: "Importe",
    subLabel: "Subtotal",
    discLabel: "Descuento",
    taxLabel: "Impuesto",
    totalLabel: "Total a pagar",
    notesLabel: "NOTAS E INSTRUCCIONES DE PAGO",
    modalTitle: "Desbloquea Pro Todo-en-Uno ($9 Único)",
    modalDesc: "Pago único de $9 (vs $240/año en SaaS). La misma clave desbloquea QuickInvoice Pro y SafeMask Pro de por vida.",
    perks: [
      "✓ Sin marca de agua PDF + 4 plantillas ejecutivas",
      "✓ Historial local ilimitado + exportación CSV fiscal",
      "✓ EXTRA: Incluye SafeMask Pro (EXIF por lotes + cuadrícula anti-IA)",
      "✓ Actualizaciones incluidas de por vida",
    ],
    proPreviewText: "Vista previa Pro — desbloquea exportación limpia + historial ilimitado + CSV por $9 único (incluye SafeMask Pro).",
    backToFree: "Volver a Gratis",
    previewExportGate: "Estás previsualizando una función Pro. Desbloquéala por $9 único o vuelve a Classic Clean gratis.",
    licenseKey: "Clave de licencia Gumroad",
    activate: "Activar Pro",
    getKey: "Obtener clave ($9)",
    paid: "PAGADA",
    unpaid: "PENDIENTE",
    toastSaved: "✓ Guardada en historial local.",
    toastLoaded: "✓ Factura cargada.",
    toastNext: "✓ Lista para siguiente factura.",
    toastCsv: "✓ CSV fiscal exportado.",
    toastLimit: "Gratis guarda hasta 3 facturas — Pro da ilimitadas + CSV.",
  },
};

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

function incrementInvoiceNumber(invNum) {
  const s = String(invNum || "INV-2026-001");
  const m = s.match(/^(.*?)(\d+)$/);
  if (!m) return s + "-2";
  const prefix = m[1];
  const digits = m[2];
  const next = String(parseInt(digits, 10) + 1).padStart(digits.length, "0");
  return prefix + next;
}

function csvEscape(v) {
  const str = String(v ?? "");
  return /[",\n\r]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

function buildHistoryCsv(records) {
  const header = ["Invoice #", "Issue Date", "Due Date", "Client", "Currency", "Subtotal", "Discount %", "Tax %", "Total", "Status"];
  const rows = records.map((r) => [
    r.invNumber, r.issueDate, r.dueDate, r.toName, r.currency,
    Number(r.subtotal || 0).toFixed(2), r.discountRate || 0, r.taxRate || 0,
    Number(r.total || 0).toFixed(2), r.status || "unpaid",
  ].map(csvEscape).join(","));
  return [header.join(","), ...rows].join("\n");
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { incrementInvoiceNumber, buildHistoryCsv };
}

if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);

  function detectLang() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && I18N[saved]) return saved;
    } catch {}
    const nav = (navigator.language || "en").toLowerCase();
    if (nav.startsWith("zh")) return "zh";
    if (nav.startsWith("ja")) return "ja";
    if (nav.startsWith("es")) return "es";
    return "en";
  }

  let state = {
    lang: detectLang(),
    isPro: localStorage.getItem("qi_pro") === "1" || localStorage.getItem("sm_pro") === "1",
    style: "classic",
    items: [
      { desc: "UI/UX Design & Landing Page", qty: 1, rate: 450 },
      { desc: "Frontend Development & Deployment", qty: 1, rate: 350 },
    ],
    history: [],
  };

  const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k];
  let toastTimer = null;
  let savePulseTimer = null;

  function showToast(msg) {
    $("statusToast").textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { if ($("statusToast").textContent === msg) $("statusToast").textContent = ""; }, 2600);
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");
    $("langSelect").value = state.lang;
    $("openLicenseBtn").textContent = t("haveKey");
    $("buyProLink").textContent = t("unlockPro");
    $("lblHistory").innerHTML = `${t("savedInvoices")} (<span id="histCount">${state.history.length}</span>/<span id="histLimit">${state.isPro ? "∞" : FREE_HISTORY_LIMIT}</span>)`;
    $("saveInvBtn").textContent = t("save");
    $("nextInvBtn").textContent = t("nextNum");
    $("exportCsvBtn").textContent = state.isPro ? t("csv") : `${t("csv")} 🔒`;
    $("lblInvNum").textContent = t("invNum");
    $("lblCurrency").textContent = t("currency");
    $("lblIssueDate").textContent = t("issueDate");
    $("lblDueDate").textContent = t("dueDate");
    $("lblFrom").textContent = t("from");
    $("savedBadge").textContent = t("autoSaved");
    $("resetIssuerBtn").textContent = t("reset");
    $("lblBillTo").textContent = t("billTo");
    $("lblItems").textContent = t("items");
    $("addItemBtn").textContent = t("addItem");
    $("lblTax").textContent = t("tax");
    $("lblDiscount").textContent = t("discount");
    $("lblNotes").textContent = t("notes");
    $("lblTemplate").innerHTML = t("template");
    $("lblRemoveWm").textContent = t("removeWm");
    $("printPdfBtn").textContent = t("printPdf");
    $("pDocTitle").textContent = t("docTitle");
    $("pBillToLabel").textContent = t("billToLabel");
    $("pIssueLabel").textContent = t("issueLabel");
    $("pDueLabel").textContent = t("dueLabel");
    $("pColDesc").textContent = t("colDesc");
    $("pColQty").textContent = t("colQty");
    $("pColRate").textContent = t("colRate");
    $("pColAmt").textContent = t("colAmt");
    $("pSubLabel").textContent = t("subLabel");
    $("pDiscLabel").textContent = t("discLabel");
    $("pTaxLabel").textContent = t("taxLabel");
    $("pTotalLabel").textContent = t("totalLabel");
    $("pNotesLabel").textContent = t("notesLabel");
    $("modalTitle").textContent = t("modalTitle");
    $("modalDesc").textContent = t("modalDesc");
    $("modalPerks").innerHTML = t("perks").map((p) => `<li>${p}</li>`).join("");
    $("lblLicenseKey").textContent = t("licenseKey");
    $("verifyKeyBtn").textContent = t("activate");
    $("modalBuyLink").textContent = t("getKey");
    if ($("proPreviewText")) $("proPreviewText").textContent = t("proPreviewText");
    if ($("proPreviewBuy")) $("proPreviewBuy").textContent = t("unlockPro");
    if ($("resetFreePreviewBtn")) $("resetFreePreviewBtn").textContent = t("backToFree");
    renderHistory();
  }

  function usesProPreview() {
    return !state.isPro && (state.style !== "classic" || $("hideWatermark").checked);
  }

  function renderStylePills() {
    const wrap = $("styleGroup");
    wrap.innerHTML = "";
    STYLES.forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "style-btn" + (state.style === s.id ? " active" : "");
      btn.textContent = s.name + (s.pro && !state.isPro ? " 🔒" : "");
      btn.onclick = () => {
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
        <input type="text" value="${String(it.desc).replace(/"/g, "&quot;")}" placeholder="Service description" />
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

  function computeTotals() {
    const subtotal = state.items.reduce((sum, it) => sum + (it.qty || 0) * (it.rate || 0), 0);
    const discPct = parseFloat($("discountRate").value) || 0;
    const taxPct = parseFloat($("taxRate").value) || 0;
    const discAmt = subtotal * (discPct / 100);
    const afterDisc = subtotal - discAmt;
    const taxAmt = afterDisc * (taxPct / 100);
    const total = afterDisc + taxAmt;
    return { subtotal, discPct, discAmt, taxPct, taxAmt, total };
  }

  function fmt(n, curOverride) {
    return (curOverride || $("currency").value) + Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function renderPreview() {
    $("invoicePaper").className = `invoice-paper style-${state.style}`;
    $("pInvNumber").textContent = $("invNumber").value;
    $("pFromName").textContent = $("fromName").value;
    $("pFromDetails").textContent = $("fromDetails").value;
    $("pToName").textContent = $("toName").value;
    $("pToDetails").textContent = $("toDetails").value;
    $("pIssueDate").textContent = $("issueDate").value;
    $("pDueDate").textContent = $("dueDate").value;
    $("pNotes").textContent = $("notes").value;

    $("pItemsBody").innerHTML = state.items.map((it) => {
      const amt = (it.qty || 0) * (it.rate || 0);
      return `<tr><td>${String(it.desc).replace(/</g, "&lt;")}</td><td class="num">${it.qty}</td><td class="num">${fmt(it.rate)}</td><td class="num">${fmt(amt)}</td></tr>`;
    }).join("");

    const { subtotal, discPct, discAmt, taxPct, taxAmt, total } = computeTotals();
    $("pSubtotal").textContent = fmt(subtotal);
    $("discountRow").classList.toggle("hidden", discPct <= 0);
    $("pDiscount").textContent = `-${fmt(discAmt)} (${discPct}%)`;
    $("taxRow").classList.toggle("hidden", taxPct <= 0);
    $("pTax").textContent = `${fmt(taxAmt)} (${taxPct}%)`;
    $("pTotal").textContent = fmt(total);

    $("pWatermark").classList.toggle("hidden", $("hideWatermark").checked);
    const bar = $("proPreviewBar");
    if (bar) bar.classList.toggle("hidden", !usesProPreview());
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      state.history = raw ? JSON.parse(raw) : [];
    } catch { state.history = []; }
  }

  function persistHistory() {
    try { localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(state.history)); } catch {}
  }

  function renderHistory() {
    const countEl = $("histCount");
    const limitEl = $("histLimit");
    if (countEl) countEl.textContent = String(state.history.length);
    if (limitEl) limitEl.textContent = state.isPro ? "∞" : String(FREE_HISTORY_LIMIT);

    const list = $("historyList");
    list.innerHTML = "";
    if (state.history.length === 0) {
      const empty = document.createElement("div");
      empty.className = "hist-empty";
      empty.textContent = t("emptyHist");
      list.appendChild(empty);
      return;
    }

    state.history.forEach((rec, idx) => {
      const row = document.createElement("div");
      row.className = "hist-row";
      const main = document.createElement("div");
      main.className = "hist-main";
      main.innerHTML = `<strong>${rec.invNumber} · ${rec.toName || "Client"}</strong><span>${fmt(rec.total, rec.currency)} · ${rec.issueDate}</span>`;
      main.onclick = () => {
        $("invNumber").value = rec.invNumber;
        $("currency").value = rec.currency;
        $("issueDate").value = rec.issueDate;
        $("dueDate").value = rec.dueDate;
        $("toName").value = rec.toName;
        $("toDetails").value = rec.toDetails;
        $("taxRate").value = rec.taxRate;
        $("discountRate").value = rec.discountRate;
        $("notes").value = rec.notes;
        state.items = JSON.parse(JSON.stringify(rec.items || []));
        renderItemsEditor();
        renderPreview();
        showToast(t("toastLoaded"));
      };

      const btns = document.createElement("div");
      btns.className = "hist-btns";
      const stBtn = document.createElement("button");
      stBtn.type = "button";
      const isPaid = rec.status === "paid";
      stBtn.className = "status-chip " + (isPaid ? "paid" : "unpaid");
      stBtn.textContent = isPaid ? t("paid") : t("unpaid");
      stBtn.onclick = () => {
        state.history[idx].status = isPaid ? "unpaid" : "paid";
        persistHistory();
        renderHistory();
      };
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "del-chip";
      delBtn.textContent = "×";
      delBtn.onclick = () => {
        state.history.splice(idx, 1);
        persistHistory();
        renderHistory();
      };
      btns.appendChild(stBtn);
      btns.appendChild(delBtn);
      row.appendChild(main);
      row.appendChild(btns);
      list.appendChild(row);
    });
  }

  function saveCurrentToHistory() {
    const invNumber = $("invNumber").value.trim() || "INV-2026-001";
    const existingIdx = state.history.findIndex((r) => r.invNumber === invNumber);
    if (existingIdx === -1 && !state.isPro && state.history.length >= FREE_HISTORY_LIMIT) {
      showToast(t("toastLimit"));
      openModal();
      return;
    }
    const { subtotal, taxPct, discPct, total } = computeTotals();
    const record = {
      invNumber,
      currency: $("currency").value,
      issueDate: $("issueDate").value,
      dueDate: $("dueDate").value,
      toName: $("toName").value,
      toDetails: $("toDetails").value,
      taxRate: taxPct,
      discountRate: discPct,
      notes: $("notes").value,
      items: JSON.parse(JSON.stringify(state.items)),
      subtotal,
      total,
      status: existingIdx >= 0 ? state.history[existingIdx].status : "unpaid",
    };
    if (existingIdx >= 0) state.history[existingIdx] = record;
    else state.history.unshift(record);
    persistHistory();
    renderHistory();
    showToast(t("toastSaved"));
  }

  function updateProUI() {
    $("planBadge").textContent = state.isPro ? "PRO" : "FREE";
    $("planBadge").classList.toggle("is-pro", state.isPro);
    applyI18n();
    renderStylePills();
    renderPreview();
  }

  function openModal() { $("licenseMsg").textContent = ""; $("licenseModal").classList.remove("hidden"); }
  function closeModal() { $("licenseModal").classList.add("hidden"); }

  function formatISODate(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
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
    } catch {}
  }

  function saveIssuerProfile() {
    try {
      localStorage.setItem(ISSUER_STORAGE_KEY, JSON.stringify({
        fromName: $("fromName").value,
        fromDetails: $("fromDetails").value,
        currency: $("currency").value,
        notes: $("notes").value,
      }));
      const badge = $("savedBadge");
      if (badge) {
        badge.textContent = t("savedNow");
        badge.classList.add("pulse");
        clearTimeout(savePulseTimer);
        savePulseTimer = setTimeout(() => { badge.classList.remove("pulse"); badge.textContent = t("autoSaved"); }, 1200);
      }
    } catch {}
  }

  function resetIssuerProfile() {
    try { localStorage.removeItem(ISSUER_STORAGE_KEY); } catch {}
    $("fromName").value = DEFAULT_ISSUER.fromName;
    $("fromDetails").value = DEFAULT_ISSUER.fromDetails;
    $("currency").value = DEFAULT_ISSUER.currency;
    $("notes").value = DEFAULT_ISSUER.notes;
    $("savedBadge").textContent = t("resetDone");
    renderPreview();
  }

  const ISSUER_FIELDS = ["fromName", "fromDetails", "currency", "notes"];
  ["invNumber","currency","issueDate","dueDate","fromName","fromDetails","toName","toDetails","taxRate","discountRate","notes"]
    .forEach((id) => $(id).addEventListener("input", () => {
      if (ISSUER_FIELDS.includes(id)) saveIssuerProfile();
      renderPreview();
    }));

  $("langSelect").onchange = () => {
    state.lang = $("langSelect").value;
    try { localStorage.setItem(LANG_STORAGE_KEY, state.lang); } catch {}
    applyI18n();
  };
  $("saveInvBtn").onclick = saveCurrentToHistory;
  $("nextInvBtn").onclick = () => {
    $("invNumber").value = incrementInvoiceNumber($("invNumber").value);
    initDefaultDates();
    $("toName").value = "";
    $("toDetails").value = "";
    state.items = [{ desc: "Consulting / Design Service", qty: 1, rate: 0 }];
    renderItemsEditor();
    renderPreview();
    showToast(t("toastNext"));
  };
  $("exportCsvBtn").onclick = () => {
    if (!state.isPro) { openModal(); return; }
    if (state.history.length === 0) saveCurrentToHistory();
    const csv = buildHistoryCsv(state.history);
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "invoices-tax-summary.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast(t("toastCsv"));
  };
  $("resetIssuerBtn").onclick = resetIssuerProfile;
  $("addItemBtn").onclick = () => { state.items.push({ desc: "Consulting / Design Service", qty: 1, rate: 100 }); renderItemsEditor(); renderPreview(); };
  $("hideWatermark").onchange = () => {
    renderPreview();
  };
  if ($("resetFreePreviewBtn")) {
    $("resetFreePreviewBtn").onclick = () => {
      state.style = "classic";
      $("hideWatermark").checked = false;
      renderStylePills();
      renderPreview();
    };
  }
  $("printPdfBtn").onclick = () => {
    if (usesProPreview()) {
      openModal();
      $("licenseMsg").style.color = "#fbbf24";
      $("licenseMsg").textContent = t("previewExportGate");
      return;
    }
    window.print();
  };
  $("openLicenseBtn").onclick = openModal;
  $("closeModalBtn").onclick = closeModal;
  $("licenseModal").onclick = (e) => { if (e.target === $("licenseModal")) closeModal(); };

  $("verifyKeyBtn").onclick = async () => {
    const key = $("licenseKeyInput").value.trim();
    if (!key) { $("licenseMsg").style.color = "#f87171"; $("licenseMsg").textContent = "Please enter your Gumroad license key."; return; }
    $("licenseMsg").style.color = "#94a3b8"; $("licenseMsg").textContent = "Verifying...";
    try {
      let valid = false;
      for (const pid of ACCEPTED_PRODUCT_IDS) {
        const res = await fetch("https://api.gumroad.com/v2/licenses/verify", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ product_id: pid, license_key: key }),
        });
        const data = await res.json();
        if (data.success && !data.purchase?.refunded && !data.purchase?.chargebacked) { valid = true; break; }
      }
      if (valid) {
        state.isPro = true;
        localStorage.setItem("qi_pro", "1");
        localStorage.setItem("sm_pro", "1");
        $("hideWatermark").checked = true;
        $("licenseMsg").style.color = "#4ade80";
        $("licenseMsg").textContent = "✓ All-Access Pro unlocked! QuickInvoice + SafeMask active.";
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
  loadHistory();
  renderItemsEditor();
  updateProUI();
}
