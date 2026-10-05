(function () {
  var STORAGE_KEY = "lc-lang";
  var SUPPORTED = ["zh", "zh-TW", "ja", "ko", "en"];
  var BUTTON_LABEL = { zh: "中文", "zh-TW": "繁體中文", ja: "日本語", ko: "한국어", en: "EN" };
  var HTML_LANG = { zh: "zh-CN", "zh-TW": "zh-TW", ja: "ja", ko: "ko", en: "en" };
  var root = document.documentElement;
  var STORE_COUNTRY = { zh: "tw", "zh-TW": "tw", ja: "jp", ko: "kr", en: "us" };
  var SCREENSHOT = { zh: "zh-TW", "zh-TW": "zh-TW", ja: "ja", ko: "ko", en: "en" };
  var SCREENSHOT_ALT = {
    zh: "暖月记经期日历与日常记录画面，使用演示数据",
    "zh-TW": "暖月記生理期日曆與日常紀錄畫面，使用示範資料",
    ja: "ルナ生理手帳の周期カレンダーと日々の記録画面（デモデータ）",
    ko: "달빛 생리달력의 주기 및 일상 기록 화면, 데모 데이터 사용",
    en: "LunaCycle period calendar and daily record screen with demonstration data"
  };

  // Map the browser's language list to one of SUPPORTED, falling back to English.
  function detectLang() {
    var langs = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < langs.length; i++) {
      var l = langs[i].toLowerCase();
      if (l.indexOf("zh-tw") === 0 || l.indexOf("zh-hk") === 0 || l.indexOf("zh-hant") === 0) return "zh-TW";
      if (l.indexOf("zh") === 0) return "zh";
      if (l.indexOf("ja") === 0) return "ja";
      if (l.indexOf("ko") === 0) return "ko";
      if (l.indexOf("en") === 0) return "en";
    }
    return "en";
  }

  function apply(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", HTML_LANG[lang]);
    var nextLang = SUPPORTED[(SUPPORTED.indexOf(lang) + 1) % SUPPORTED.length];
    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.textContent = BUTTON_LABEL[nextLang];
    });
    // Public localized URLs only; no identifiers, health data or tracking SDK.
    document.querySelectorAll("[data-store-link]").forEach(function (link) {
      link.href = "https://apps.apple.com/" + STORE_COUNTRY[lang] + "/app/id6790731319";
    });
    document.querySelectorAll("[data-hero-screenshot]").forEach(function (img) {
      var prefix = root.getAttribute("data-asset-prefix") || "";
      img.src = prefix + "assets/screenshots/" + SCREENSHOT[lang] + "-home.png";
      img.alt = SCREENSHOT_ALT[lang];
    });
  }

  var stored = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    /* localStorage unavailable (e.g. privacy mode); fall back to default */
  }
  var fixed = root.getAttribute("data-fixed-lang");
  var requested = new URLSearchParams(window.location.search).get("lang");
  apply(fixed && SUPPORTED.indexOf(fixed) !== -1 ? fixed :
    requested && SUPPORTED.indexOf(requested) !== -1 ? requested :
    stored && SUPPORTED.indexOf(stored) !== -1 ? stored : detectLang());

  document.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-lang-toggle]");
    if (!btn) return;
    var current = root.getAttribute("data-lang");
    var idx = SUPPORTED.indexOf(current);
    var next = SUPPORTED[idx === -1 ? 0 : (idx + 1) % SUPPORTED.length];
    if (root.hasAttribute("data-fixed-lang")) {
      window.location.href = next === "zh" ? "../index.html?lang=zh" : "../" + next + "/";
      return;
    }
    apply(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      /* ignore persistence failure */
    }
  });
})();
