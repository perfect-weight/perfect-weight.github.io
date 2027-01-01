(() => {
  const SUPPORTED_LANGS = ["ar", "en", "es", "fr", "de", "it", "pt", "ru", "tr", "hi", "zh", "ja", "ko"];
  const STORAGE_KEY = "pw_food_log_v1";

  const FALLBACK_UI = {
    ar: {
      title: "حاسبة السعرات والماكرو", search: "ابحث عن أكلة...", allCats: "كل الفئات",
      grams: "الكمية (غ)", add: "إضافة", clear: "مسح", share: "نسخ الملخص", copied: "تم النسخ!",
      total: "مجموع اليوم", kcal: "سعرة", p: "بروتين", c: "كارب", f: "دهون",
      chartTitle: "توزيع الماكرو (رسم بياني)", empty: "لم تضف أي وجبة بعد.", items: "صنف",
      loadError: "تعذر تحميل ملف assets/foods-1000.json", remove: "حذف"
    },
    en: {
      title: "Food Calories & Macros", search: "Search food...", allCats: "All categories",
      grams: "Amount (g)", add: "Add", clear: "Clear", share: "Copy summary", copied: "Copied!",
      total: "Daily Total", kcal: "kcal", p: "Protein", c: "Carbs", f: "Fat",
      chartTitle: "Macro Chart", empty: "No foods added yet.", items: "items",
      loadError: "Failed to load assets/foods-1000.json", remove: "Remove"
    }
  };

  function esc(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function getLang() {
    const q = (new URLSearchParams(location.search).get("lang") || "").toLowerCase().slice(0, 2);
    if (SUPPORTED_LANGS.includes(q)) return q;

    const saved = (localStorage.getItem("hub_lang") || "").toLowerCase().slice(0, 2);
    if (SUPPORTED_LANGS.includes(saved)) return saved;

    if (typeof getActiveLocale === "function") {
      const active = String(getActiveLocale() || "").toLowerCase().slice(0, 2);
      if (SUPPORTED_LANGS.includes(active)) return active;
    }

    const htmlLang = (document.documentElement.lang || "en").toLowerCase().slice(0, 2);
    return SUPPORTED_LANGS.includes(htmlLang) ? htmlLang : "en";
  }

  function tr(lang, key) {
    const lbl = window.I18N_LABELS?.[lang] || window.I18N_LABELS?.en || {};
    const map = {
      title: lbl.foodTitle, search: lbl.searchFood, allCats: lbl.allCats, grams: lbl.grams,
      add: lbl.add, clear: lbl.clear, share: lbl.copySummary, copied: lbl.copied,
      total: lbl.dailyTotal, kcal: lbl.kcal, p: lbl.protein, c: lbl.carbs, f: lbl.fat,
      chartTitle: lbl.chartTitle, empty: lbl.emptyLog, items: lbl.items,
      loadError: lbl.loadError, remove: lbl.remove
    };
    return map[key] || FALLBACK_UI[lang]?.[key] || FALLBACK_UI.en[key] || key;
  }

  function loadLog() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveLog(v) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(v));
    } catch {}
  }

  function renderDonutSVG(protein, carbs, fat, lang) {
    const pCal = Math.max(0, Number(protein || 0) * 4);
    const cCal = Math.max(0, Number(carbs || 0) * 4);
    const fCal = Math.max(0, Number(fat || 0) * 9);
    const sum = pCal + cCal + fCal;

    const r = 46;
    const circ = 2 * Math.PI * r;

    if (sum <= 0) {
      return `
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="16"/>
          </svg>
          <span style="opacity:.85;color:#cbd5e1;">${esc(tr(lang, "empty"))}</span>
        </div>
      `;
    }

    const pFrac = pCal / sum;
    const cFrac = cCal / sum;
    const fFrac = fCal / sum;

    const pLen = circ * pFrac;
    const cLen = circ * cFrac;
    const fLen = circ * fFrac;

    const pOff = 0;
    const cOff = -pLen;
    const fOff = -(pLen + cLen);
    const pct = (x) => Math.round(x * 100);

    return `
      <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
        <svg width="124" height="124" viewBox="0 0 124 124" aria-label="${esc(tr(lang, "chartTitle"))}">
          <g transform="rotate(-90 62 62)">
            <circle cx="62" cy="62" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="16"/>
            <circle cx="62" cy="62" r="${r}" fill="none" stroke="#16a34a" stroke-width="16"
              stroke-dasharray="${pLen} ${circ}" stroke-dashoffset="${pOff}"/>
            <circle cx="62" cy="62" r="${r}" fill="none" stroke="#2563eb" stroke-width="16"
              stroke-dasharray="${cLen} ${circ}" stroke-dashoffset="${cOff}"/>
            <circle cx="62" cy="62" r="${r}" fill="none" stroke="#f59e0b" stroke-width="16"
              stroke-dasharray="${fLen} ${circ}" stroke-dashoffset="${fOff}"/>
          </g>
        </svg>
        <div style="display:grid;gap:6px;font-size:.92rem;color:#f1f5f9;">
          <div><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#16a34a;margin-inline-end:6px;"></span>${esc(tr(lang, "p"))}: <strong>${protein}g</strong> (${pct(pFrac)}%)</div>
          <div><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#2563eb;margin-inline-end:6px;"></span>${esc(tr(lang, "c"))}: <strong>${carbs}g</strong> (${pct(cFrac)}%)</div>
          <div><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#f59e0b;margin-inline-end:6px;"></span>${esc(tr(lang, "f"))}: <strong>${fat}g</strong> (${pct(fFrac)}%)</div>
        </div>
      </div>
    `;
  }

  async function init() {
    const root = document.querySelector("#food-calculator-app");
    if (!root) return;

    const lang = getLang();
    root.dir = lang === "ar" ? "rtl" : "ltr";

    let data = { foods: [], categories: {} };
    try {
      const res = await fetch("./assets/foods-1000.json", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      data = await res.json();
    } catch {
      root.innerHTML = `<p style="color:#fca5a5;">${esc(tr(lang, "loadError"))}</p>`;
      return;
    }

    const foods = Array.isArray(data.foods) ? data.foods : [];
    const categories = data.categories && typeof data.categories === "object" ? data.categories : {};
    let log = loadLog();

    const catOptions = Object.entries(categories)
      .map(([k, v]) => `<option value="${esc(k)}">${esc(v?.[lang] || v?.en || k)}</option>`)
      .join("");

    root.innerHTML = `
      <div style="max-width:920px;margin:0 auto;font-family:system-ui,sans-serif;display:grid;gap:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <h2 style="margin:0;">${esc(tr(lang, "title"))}</h2>
          <span id="fc-count" style="opacity:.85;">${foods.length} ${esc(tr(lang, "items"))}</span>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
          <input id="fc-q" type="search" placeholder="${esc(tr(lang, "search"))}" style="padding:10px;border:1px solid #334155;border-radius:8px;background:#0b1120;color:#f1f5f9;">
          <select id="fc-cat" style="padding:10px;border:1px solid #334155;border-radius:8px;background:#0b1120;color:#f1f5f9;">
            <option value="">${esc(tr(lang, "allCats"))}</option>
            ${catOptions}
          </select>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;">
          <select id="fc-food" style="grid-column:span 2;min-width:200px;padding:10px;border:1px solid #334155;border-radius:8px;background:#0b1120;color:#f1f5f9;"></select>
          <input id="fc-g" type="number" min="1" max="5000" value="100" aria-label="${esc(tr(lang, "grams"))}" style="padding:10px;border:1px solid #334155;border-radius:8px;background:#0b1120;color:#f1f5f9;">
          <button id="fc-add" type="button" style="padding:10px 16px;border:0;border-radius:8px;background:#16a34a;color:#fff;font-weight:600;cursor:pointer;">${esc(tr(lang, "add"))}</button>
        </div>

        <div id="fc-preview" style="padding:12px;border:1px solid #e2e8f0;border-radius:10px;background:#f8fafc;color:#0f172a;"></div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;">
          <div style="padding:14px;border:1px solid #263244;border-radius:10px;background:#111827;">
            <div style="font-weight:600;margin-bottom:8px;">${esc(tr(lang, "chartTitle"))}</div>
            <div id="fc-chart"></div>
          </div>
          <div style="padding:14px;border:1px solid #263244;border-radius:10px;background:#111827;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
            <div>
              <div style="opacity:.8;font-size:.9rem;">${esc(tr(lang, "total"))}</div>
              <div id="fc-total" style="font-size:1.5rem;font-weight:700;">0 ${esc(tr(lang, "kcal"))}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button id="fc-share" type="button" style="padding:8px 12px;border:1px solid #475569;border-radius:8px;background:#0f172a;color:#f1f5f9;cursor:pointer;">${esc(tr(lang, "share"))}</button>
              <button id="fc-clear" type="button" style="padding:8px 12px;border:1px solid #7f1d1d;border-radius:8px;background:#450a0a;color:#fecaca;cursor:pointer;">${esc(tr(lang, "clear"))}</button>
            </div>
          </div>
        </div>

        <ul id="fc-log" style="list-style:none;padding:0;margin:0;display:grid;gap:8px;"></ul>
      </div>
    `;

    const elQ = root.querySelector("#fc-q");
    const elCat = root.querySelector("#fc-cat");
    const elFood = root.querySelector("#fc-food");
    const elG = root.querySelector("#fc-g");
    const elPreview = root.querySelector("#fc-preview");
    const elChart = root.querySelector("#fc-chart");
    const elTotal = root.querySelector("#fc-total");
    const elLog = root.querySelector("#fc-log");
    const elCount = root.querySelector("#fc-count");

    const nameOf = (item) => item.names?.[lang] || item.names?.en || item.names?.ar || item.id;

    function calc(item, grams) {
      const r = grams / (Number(item.basisG) || 100);
      return {
        kcal: Math.round(Number(item.kcal || 0) * r),
        protein: +(Number(item.protein || 0) * r).toFixed(1),
        carbs: +(Number(item.carbs || 0) * r).toFixed(1),
        fat: +(Number(item.fat || 0) * r).toFixed(1)
      };
    }

    function filterList() {
      const q = elQ.value.trim().toLowerCase();
      const cat = elCat.value;
      const list = foods.filter((it) => {
        if (cat && it.cat !== cat) return false;
        if (!q) return true;
        const namesObj = it.names && typeof it.names === "object" ? Object.values(it.names) : [];
        const hay = [...namesObj, it.id].filter(Boolean).join(" ").toLowerCase();
        return hay.includes(q);
      });
      elCount.textContent = `${list.length} ${tr(lang, "items")}`;
      elFood.innerHTML = list.slice(0, 500).map((it) =>
        `<option value="${esc(it.id)}">${esc(nameOf(it))} (${Number(it.kcal || 0)} ${esc(tr(lang, "kcal"))} / ${Number(it.basisG || 100)}g)</option>`
      ).join("");
      updatePreview();
    }

    function updatePreview() {
      const item = foods.find((f) => f.id === elFood.value);
      const grams = Math.max(1, Math.min(5000, Number(elG.value) || 100));
      if (!item) {
        elPreview.textContent = "";
        return;
      }
      const m = calc(item, grams);
      elPreview.innerHTML = `<strong>${esc(nameOf(item))}</strong> (${grams}g): ${m.kcal} ${esc(tr(lang, "kcal"))} — ${esc(tr(lang, "p"))} ${m.protein}g · ${esc(tr(lang, "c"))} ${m.carbs}g · ${esc(tr(lang, "f"))} ${m.fat}g`;
    }

    function updateLog() {
      if (!log.length) {
        elLog.innerHTML = `<li style="opacity:.85;color:#cbd5e1;">${esc(tr(lang, "empty"))}</li>`;
      } else {
        elLog.innerHTML = log.map((row, i) => `
          <li style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:1px solid #263244;border-radius:8px;background:#111827;color:#f1f5f9;">
            <span><strong>${esc(row.name)}</strong> (${Number(row.grams || 0)}g) — ${Number(row.kcal || 0)} ${esc(tr(lang, "kcal"))}</span>
            <button data-del="${i}" type="button" aria-label="${esc(tr(lang, "remove"))}" style="border:0;background:none;color:#f87171;font-size:1.2rem;cursor:pointer;">×</button>
          </li>
        `).join("");
      }

      const sum = log.reduce((a, r) => ({
        kcal: a.kcal + Number(r.kcal || 0),
        protein: +(a.protein + Number(r.protein || 0)).toFixed(1),
        carbs: +(a.carbs + Number(r.carbs || 0)).toFixed(1),
        fat: +(a.fat + Number(r.fat || 0)).toFixed(1)
      }), { kcal: 0, protein: 0, carbs: 0, fat: 0 });

      elTotal.textContent = `${sum.kcal} ${tr(lang, "kcal")} (${sum.protein}g P · ${sum.carbs}g C · ${sum.fat}g F)`;
      elChart.innerHTML = renderDonutSVG(sum.protein, sum.carbs, sum.fat, lang);
    }

    elQ.addEventListener("input", filterList);
    elCat.addEventListener("change", filterList);
    elFood.addEventListener("change", updatePreview);
    elG.addEventListener("input", updatePreview);

    root.querySelector("#fc-add").addEventListener("click", () => {
      const item = foods.find((f) => f.id === elFood.value);
      if (!item) return;
      const grams = Math.max(1, Math.min(5000, Number(elG.value) || 100));
      log.push({ name: nameOf(item), grams, ...calc(item, grams) });
      saveLog(log);
      updateLog();
    });

    elLog.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-del]");
      if (!btn) return;
      const idx = Number(btn.dataset.del);
      if (!Number.isInteger(idx) || idx < 0 || idx >= log.length) return;
      log.splice(idx, 1);
      saveLog(log);
      updateLog();
    });

    root.querySelector("#fc-clear").addEventListener("click", () => {
      log = [];
      saveLog(log);
      updateLog();
    });

    root.querySelector("#fc-share").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(`${elTotal.textContent}\n${location.href}`);
        const b = root.querySelector("#fc-share");
        const old = b.textContent;
        b.textContent = tr(lang, "copied");
        setTimeout(() => (b.textContent = old), 1500);
      } catch {}
    });

    filterList();
    updateLog();
  }

  document.addEventListener("DOMContentLoaded", init);
})();