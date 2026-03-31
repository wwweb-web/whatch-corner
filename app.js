// ── Watch Corner — Home Page JS ─────────────────────────────────────────────
(function () {
  "use strict";

  // ── Translations ──────────────────────────────────────────────────────
  var T = {
    en: {
      collection: "Collection",
      est: "EST. 2025 · ALGERIA",
      artOf: "THE ART OF",
      keepingTime: "KEEPING TIME",
      subtitle: "Three exceptional timepieces. One corner of the world.",
      explore: "EXPLORE COLLECTION",
      threeMasterpieces: "— THREE MASTERPIECES —",
      theCollection: "THE COLLECTION",
      ourPromise: "OUR PROMISE",
      quote: '"Crafted for those who understand that every second is irreplaceable."',
      quote2: '"Every second counts."',
      copyright: "© 2025 Watch Corner. All rights reserved.",
      viewDetails: "VIEW DETAILS"
    },
    ar: {
      collection: "المجموعة",
      est: "تأسست عام 2025 · الجزائر",
      artOf: "فن",
      keepingTime: "حفظ الوقت",
      subtitle: "ثلاث ساعات استثنائية. زاوية واحدة من العالم.",
      explore: "استكشف المجموعة",
      threeMasterpieces: "— ثلاث تحف فنية —",
      theCollection: "المجموعة",
      ourPromise: "وعدنا",
      quote: '"صُنعت لأولئك الذين يدركون أن كل ثانية لا تعوض."',
      quote2: '"كل ثانية تهم."',
      copyright: "© 2025 Watch Corner. جميع الحقوق محفوظة.",
      viewDetails: "عرض التفاصيل"
    }
  };

  // ── State ──────────────────────────────────────────────────────────────
  var lang = localStorage.getItem("wc-lang") || "en";
  var dark = localStorage.getItem("wc-dark") === "1";

  // ── Hero entrance animation ─────────────────────────────────────────────
  window.addEventListener("DOMContentLoaded", function () {
    setTimeout(function () {
      var heroContent = document.getElementById("hero-content");
      var heroEst = document.getElementById("hero-est");
      var heroSubtitle = document.getElementById("hero-subtitle");
      var lineLeft = document.getElementById("hero-line-left");
      var lineRight = document.getElementById("hero-line-right");

      if (heroContent) heroContent.classList.add("visible");
      if (heroEst) heroEst.classList.add("visible");
      if (heroSubtitle) heroSubtitle.classList.add("visible");
      if (lineLeft) lineLeft.classList.add("visible");
      if (lineRight) lineRight.classList.add("visible");
    }, 80);

    // Initial render
    applyLanguage();
    applyTheme();

    // ── Build collection cards ─────────────────────────────────────────
    buildCollectionGrid();

    // ── Logo 3D animation (nav) ────────────────────────────────────────
    animateLogo("logo-nav-img", "logo-nav-container", "nav");

    // ── Logo 3D animation (hero) ───────────────────────────────────────
    animateLogo("hero-logo-img", "hero-logo-container", "hero");

    // Toggle handlers
    var btnLang = document.getElementById("button-lang");
    var btnDark = document.getElementById("button-dark-mode");
    if (btnLang) btnLang.addEventListener("click", toggleLang);
    if (btnDark) btnDark.addEventListener("click", toggleDark);
  });

  // ── Toggle Language ───────────────────────────────────────────────────
  function toggleLang() {
    lang = lang === "en" ? "ar" : "en";
    localStorage.setItem("wc-lang", lang);
    applyLanguage();
    buildCollectionGrid(); // Rebuild with new lang
    applyTheme(); // Re-apply theme overrides because grid is new
  }

  // ── Toggle Dark Mode ─────────────────────────────────────────────────
  function toggleDark() {
    dark = !dark;
    localStorage.setItem("wc-dark", dark ? "1" : "0");
    applyTheme();
  }

  // ── Apply Language ────────────────────────────────────────────────────
  function applyLanguage() {
    var t = T[lang];
    var isAr = lang === "ar";
    document.documentElement.lang = lang;
    document.body.dir = isAr ? "rtl" : "ltr";

    // Re-assign texts
    setText("link-collection", t.collection);
    setText("hero-est", t.est);
    
    var darkSpan = document.querySelector(".hero-heading-dark");
    if (darkSpan) darkSpan.textContent = t.artOf + (isAr ? " " : "\n");
    
    var goldSpan = document.querySelector(".hero-heading-gold");
    if (goldSpan) goldSpan.textContent = t.keepingTime;

    setText("hero-subtitle", t.subtitle);
    
    var exploreBtn = document.getElementById("link-view-collection");
    if (exploreBtn) exploreBtn.querySelector("span").textContent = t.explore;

    var collLabel = document.querySelector(".collection-label");
    if (collLabel) collLabel.textContent = t.threeMasterpieces;

    setText("section-collection-title", t.theCollection);
    
    var quoteLabel = document.querySelector(".quote-label");
    if (quoteLabel) quoteLabel.textContent = t.ourPromise;
    
    var quoteText = document.querySelector(".quote-text");
    if (quoteText) quoteText.textContent = t.quote;

    var footerQuote = document.querySelector(".footer-quote");
    if (footerQuote) footerQuote.textContent = t.quote2;

    var footerCopyright = document.querySelector(".footer-copyright");
    if (footerCopyright) footerCopyright.textContent = t.copyright;

    // Toggle button texts
    var langBtn = document.getElementById("button-lang");
    if (langBtn) {
      langBtn.textContent = isAr ? "EN" : "ع";
      langBtn.title = isAr ? "Switch to English" : "Switch to Arabic";
    }

    // Letter spacing adjustments
    if (isAr) {
      document.body.classList.add("lang-ar");
    } else {
      document.body.classList.remove("lang-ar");
    }
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  // ── Apply Theme ───────────────────────────────────────────────────────
  function applyTheme() {
    var isDark = dark;
    if (isDark) {
      document.body.classList.add("dark-theme");
    } else {
      document.body.classList.remove("dark-theme");
    }

    var moon = document.getElementById("icon-moon");
    var sun = document.getElementById("icon-sun");
    if (moon) moon.style.display = isDark ? "none" : "block";
    if (sun) sun.style.display = isDark ? "block" : "none";
  }

  // ── 3D Logo Animation ──────────────────────────────────────────────────
  function animateLogo(imgId, containerId, variant) {
    var img = document.getElementById(imgId);
    var container = document.getElementById(containerId);
    if (!img) return;

    var startTime = null;
    var speed = variant === "hero" ? 0.00035 : 0.0005;

    function tick(ts) {
      if (!startTime) startTime = ts;
      var elapsed = ts - startTime;

      var swingY = Math.sin(elapsed * speed * 2.2) * (variant === "hero" ? 6 : 4);
      var swingX = Math.cos(elapsed * speed * 1.7) * (variant === "hero" ? 4 : 2);
      var floatY = Math.sin(elapsed * speed * 1.3) * (variant === "hero" ? 10 : 4);

      img.style.transform =
        "perspective(700px) rotateY(" + swingY + "deg) rotateX(" + swingX + "deg) translateY(" + floatY + "px)";

      if (container) {
        var glow = variant === "hero"
          ? 12 + Math.abs(swingY) * 2.5
          : 4 + Math.abs(swingY) * 1.5;
        container.style.filter =
          "drop-shadow(0 " + (glow * 0.5) + "px " + (glow * 2) + "px rgba(184,134,11,0.35)) drop-shadow(0 2px 6px rgba(100,60,0,0.2))";
      }

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ── Build Collection Grid ──────────────────────────────────────────────
  function buildCollectionGrid() {
    var grid = document.getElementById("collection-grid");
    if (!grid) return;
    grid.innerHTML = ""; // Clear existing grid

    var isAr = lang === "ar";
    var tView = T[lang].viewDetails;

    watches.forEach(function (watch, index) {
      var wTagline = isAr && watch.taglineAr ? watch.taglineAr : watch.tagline;
      var wDesc = isAr && watch.descriptionAr ? watch.descriptionAr : watch.description;

      var wrapper = document.createElement("div");
      wrapper.className = "card-wrapper";
      wrapper.setAttribute("data-index", index);

      var card = document.createElement("div");
      card.className = "watch-card";
      card.setAttribute("data-testid", "card-watch-" + watch.id);
      card.onclick = function () {
        window.location.href = "watch.html?slug=" + watch.slug;
      };

      card.innerHTML =
        '<div class="card-accent" style="background:linear-gradient(90deg, transparent, ' + watch.accentColor + ', transparent)"></div>' +
        '<div class="card-sheen" id="sheen-' + watch.id + '"></div>' +
        '<div class="card-image-wrap">' +
          '<img src="' + watch.image + '" alt="' + watch.name + '" class="card-image" loading="lazy">' +
        '</div>' +
        '<div class="card-body">' +
          '<div class="card-tagline" style="color:' + watch.accentColor + '">' + wTagline + '</div>' +
          '<h3 class="card-name" data-testid="text-watch-name-' + watch.id + '">' + watch.name + '</h3>' +
          '<div class="card-price gold-shimmer" data-testid="text-price-' + watch.id + '">' + watch.price + '</div>' +
          '<p class="card-desc">' + wDesc + '</p>' +
          '<div class="card-features">' +
            watch.features.map(function (f) {
              return '<span class="card-feature">' + f + '</span>';
            }).join("") +
          '</div>' +
          '<button class="btn-gold card-btn" data-testid="button-select-watch-' + watch.id + '" onclick="event.stopPropagation(); window.location.href=\'watch.html?slug=' + watch.slug + '\'">' +
            '<span>' + tView + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="card-bottom-accent" style="background:linear-gradient(90deg, transparent, ' + watch.accentColor + '80, transparent)"></div>';

      wrapper.appendChild(card);
      grid.appendChild(wrapper);
      setupCardTilt(card, "sheen-" + watch.id);
    });

    setupScrollAnimation();
  }

  // ── Card 3D Tilt ───────────────────────────────────────────────────────
  function setupCardTilt(card, sheenId) {
    var rafId = 0;
    var sheen = document.getElementById(sheenId);

    card.addEventListener("mousemove", function (e) {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(function () {
        var rect = card.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top + rect.height / 2;
        var dx = (e.clientX - cx) / (rect.width / 2);
        var dy = (e.clientY - cy) / (rect.height / 2);
        card.style.transform = "perspective(900px) rotateX(" + (-dy * 10) + "deg) rotateY(" + (dx * 10) + "deg) translateZ(6px)";
        card.style.transition = "transform 0.08s linear, box-shadow 0.4s ease, border-color 0.4s ease";

        if (sheen) {
          var mx = ((e.clientX - rect.left) / rect.width) * 100;
          var my = ((e.clientY - rect.top) / rect.height) * 100;
          sheen.style.setProperty("--mx", mx + "%");
          sheen.style.setProperty("--my", my + "%");
          sheen.style.opacity = "1";
        }
      });
    });

    card.addEventListener("mouseleave", function () {
      cancelAnimationFrame(rafId);
      card.style.transition = "transform 0.7s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s ease, border-color 0.4s ease";
      card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
      if (sheen) sheen.style.opacity = "0";
    });
  }

  // ── Scroll Animation ──────────────────────────────────────────────────
  function setupScrollAnimation() {
    var wrappers = document.querySelectorAll(".card-wrapper");
    if (!("IntersectionObserver" in window)) {
      wrappers.forEach(function (w) { w.classList.add("visible"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var idx = Number(entry.target.getAttribute("data-index"));
          setTimeout(function () {
            entry.target.classList.add("visible");
          }, idx * 160);
        }
      });
    }, { threshold: 0.1 });

    wrappers.forEach(function (w) { observer.observe(w); });
  }

})();
