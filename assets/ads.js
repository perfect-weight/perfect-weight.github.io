// assets/ads.js - ضع أكواد HilltopAds في مكان واحد فقط
window.HILLTOP_ADS_CONFIG = {
  enabled: true,
  enablePopunder: false, // اجعلها true فقط بعد اختبار تجربة المستخدم
  slots: {
    headerBanner: `<!-- الصق كود Banner العلوي من HilltopAds هنا -->`,
    midBanner: `<!-- الصق كود Banner / MultiTag الأوسط هنا -->`,
    footerBanner: `<!-- الصق كود Banner السفلي هنا -->`,
    inPagePush: `<!-- الصق كود In-Page Push هنا -->`,
    popunder: `<!-- الصق كود Popunder / Direct Link هنا -->`
  }
};

(function mountHilltopAds() {
  const cfg = window.HILLTOP_ADS_CONFIG;
  if (!cfg || !cfg.enabled) return;

  function injectHtml(targetId, html) {
    const el = document.getElementById(targetId);
    if (!el || !html || html.includes("الصق كود")) return;
    el.innerHTML = html;
    el.querySelectorAll("script").forEach((oldScript) => {
      const s = document.createElement("script");
      [...oldScript.attributes].forEach((a) => s.setAttribute(a.name, a.value));
      s.textContent = oldScript.textContent;
      oldScript.replaceWith(s);
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    injectHtml("ad-header", cfg.slots.headerBanner);
    injectHtml("ad-mid", cfg.slots.midBanner);
    injectHtml("ad-footer", cfg.slots.footerBanner);
    injectHtml("ad-push", cfg.slots.inPagePush);

    if (cfg.enablePopunder && cfg.slots.popunder && !cfg.slots.popunder.includes("الصق كود")) {
      const popContainer = document.createElement("div");
      popContainer.style.display = "none";
      popContainer.innerHTML = cfg.slots.popunder;
      document.body.appendChild(popContainer);
    }
  });
})();