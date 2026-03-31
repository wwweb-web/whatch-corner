// ── Watch Corner — Detail Page JS ────────────────────────────────────────────
(function () {
  "use strict";

  // ── Translations ──────────────────────────────────────────────────────
  var T = {
    en: {
      back: "← Collection",
      inStock: "IN STOCK",
      specifications: "SPECIFICATIONS",
      orderWhatsapp: "ORDER VIA WHATSAPP",
      viewInstagram: "VIEW @watch__cornerr",
      delivery: "Direct ordering via WhatsApp. Delivery across Algeria.",
      viewAll: "VIEW FULL COLLECTION",
      copyright: "© 2025 Watch Corner · All rights reserved",
      notFound: "Watch not found.",
    },
    ar: {
      back: "← المجموعة",
      inStock: "متوفر",
      specifications: "المواصفات",
      orderWhatsapp: "اطلب عبر واتساب",
      viewInstagram: "زيارة @watch__cornerr",
      delivery: "طلب مباشر عبر واتساب. التوصيل في جميع أنحاء الجزائر.",
      viewAll: "عرض المجموعة الكاملة",
      copyright: "© 2025 Watch Corner · جميع الحقوق محفوظة",
      notFound: "الساعة غير موجودة",
    },
  };

  // ── Themes ─────────────────────────────────────────────────────────────
  var LIGHT = {
    pageBg: "#faf3e0",
    navBg: "rgba(250,243,224,0.97)",
    navBorder: "rgba(184,130,10,0.12)",
    cardBg: "linear-gradient(145deg, #fffdf5 0%, #f5edd0 100%)",
    cardBorder: "rgba(184,130,10,0.25)",
    cardShadow: "0 12px 50px rgba(120,80,0,0.13), 0 2px 10px rgba(184,130,10,0.08)",
    footerBg: "#f0e6cc",
    footerBorder: "rgba(184,130,10,0.12)",
    headingColor: "#1a0f00",
    textColor: "#7a5010",
    textMuted: "#9a7020",
    specLabel: "#b09050",
    specValue: "#3a2010",
    footerText: "#b09050",
    backBtn: "#9a7020",
    backBtnHover: "#b8860b",
    pillBorder: "rgba(184,130,10,0.45)",
    pillBg: "rgba(184,130,10,0.05)",
    pillText: "#9a7020",
    divider: "rgba(184,130,10,0.25)",
    toggleBg: "rgba(184,130,10,0.08)",
    toggleBorder: "rgba(184,130,10,0.2)",
    toggleColor: "#b8860b",
    toggleHoverBg: "rgba(184,130,10,0.15)",
    inStockBg: "#22a0450c",
    logoTextTop: "#1a0f00",
  };

  var DARK = {
    pageBg: "#080808",
    navBg: "rgba(8,8,8,0.97)",
    navBorder: "rgba(212,175,55,0.12)",
    cardBg: "linear-gradient(145deg, #151515 0%, #111111 100%)",
    cardBorder: "rgba(212,175,55,0.2)",
    cardShadow: "0 12px 50px rgba(0,0,0,0.6), 0 0 30px rgba(212,175,55,0.08)",
    footerBg: "#060606",
    footerBorder: "rgba(212,175,55,0.08)",
    headingColor: "#f5e6c8",
    textColor: "#c9a84c",
    textMuted: "#7a6840",
    specLabel: "#5a4a2a",
    specValue: "#c9a84c",
    footerText: "#4a3a1a",
    backBtn: "#7a6840",
    backBtnHover: "#d4af37",
    pillBorder: "rgba(212,175,55,0.3)",
    pillBg: "rgba(212,175,55,0.06)",
    pillText: "#c9a84c",
    divider: "rgba(212,175,55,0.15)",
    toggleBg: "rgba(212,175,55,0.1)",
    toggleBorder: "rgba(212,175,55,0.25)",
    toggleColor: "#d4af37",
    toggleHoverBg: "rgba(212,175,55,0.2)",
    inStockBg: "#22a04520",
    logoTextTop: "#f5e6c8",
  };

  // ── State ──────────────────────────────────────────────────────────────
  var lang = localStorage.getItem("wc-lang") || "en";
  var dark = localStorage.getItem("wc-dark") === "1";
  var isHovering = false;
  var autoRafId = 0;
  var rafId = 0;

  // ── Get slug from URL ─────────────────────────────────────────────────
  function getSlug() {
    var params = new URLSearchParams(window.location.search);
    return params.get("slug") || "";
  }

  // ── Init ───────────────────────────────────────────────────────────────
  window.addEventListener("DOMContentLoaded", function () {
    var slug = getSlug();
    var watch = getWatchBySlug(slug);

    if (!watch) {
      document.getElementById("not-found").style.display = "flex";
      document.getElementById("title-block").style.display = "none";
      document.getElementById("detail-grid").style.display = "none";
      document.getElementById("bottom-nav").style.display = "none";
      return;
    }

    // Hide not-found
    document.getElementById("not-found").style.display = "none";

    // Update page title
    document.title = watch.name + " — Watch Corner";

    // Populate content
    populateWatch(watch);

    // Apply theme
    applyTheme();

    // Phase entrance animations
    runPhaseAnimation(watch);

    // 3D image tilt
    setup3DImageTilt();

    // Auto showcase rotation
    startAutoRotation();

    // Logo animation
    animateLogo("detail-logo-img", "detail-logo-container", "nav");

    // Toggle handlers
    document.getElementById("button-lang").addEventListener("click", toggleLang);
    document.getElementById("button-dark-mode").addEventListener("click", toggleDark);

    // CTA handlers
    document.getElementById("button-order-whatsapp").addEventListener("click", function () {
      window.open("https://wa.me/" + WHATSAPP_NUMBER, "_blank");
    });
    document.getElementById("button-view-instagram").addEventListener("click", function () {
      window.open(INSTAGRAM_URL, "_blank");
    });
  });

  // ── Populate watch content ─────────────────────────────────────────────
  function populateWatch(watch) {
    var t = T[lang];
    var isAr = lang === "ar";

    // Set direction
    document.getElementById("detail-page").dir = isAr ? "rtl" : "ltr";

    // Tagline
    var tagline = document.getElementById("watch-tagline");
    tagline.textContent = watch.tagline;
    tagline.style.color = watch.accentColor;
    tagline.style.letterSpacing = isAr ? "0.15em" : "0.5em";

    // Name
    document.getElementById("watch-name").textContent = watch.name;

    // Underline
    var underline = document.getElementById("title-underline");
    underline.style.background = "linear-gradient(90deg, transparent, " + watch.accentColor + ", transparent)";

    // Image
    var img = document.getElementById("watch-img");
    img.src = watch.image;
    img.alt = watch.name;

    // Image accent
    document.getElementById("image-accent").style.background =
      "linear-gradient(90deg, transparent, " + watch.accentColor + ", transparent)";

    // Corner brackets
    for (var i = 0; i < 4; i++) {
      var corner = document.getElementById("corner-" + i);
      if (i < 2) corner.style.borderTop = "2px solid " + watch.accentColor + "70";
      if (i >= 2) corner.style.borderBottom = "2px solid " + watch.accentColor + "70";
      if (i % 2 === 0) corner.style.borderLeft = "2px solid " + watch.accentColor + "70";
      if (i % 2 !== 0) corner.style.borderRight = "2px solid " + watch.accentColor + "70";
    }

    // Inner glow
    document.getElementById("image-glow").style.background =
      "radial-gradient(ellipse at 50% 50%, " + watch.accentColor + "09 0%, transparent 65%)";

    // Price
    document.getElementById("watch-price").textContent = watch.price;

    // In stock
    document.getElementById("in-stock-label").textContent = t.inStock;

    // Long description
    document.getElementById("watch-long-desc").textContent = watch.longDescription;

    // Features
    var featuresEl = document.getElementById("watch-features");
    featuresEl.innerHTML = "";
    watch.features.forEach(function (feat) {
      var span = document.createElement("span");
      span.className = "detail-feature-pill";
      span.textContent = feat;
      featuresEl.appendChild(span);
    });

    // Button texts
    document.getElementById("whatsapp-text").textContent = t.orderWhatsapp;
    document.getElementById("instagram-text").textContent = t.viewInstagram;
    document.getElementById("delivery-text").textContent = t.delivery;
    document.getElementById("view-all-text").textContent = t.viewAll;
    document.getElementById("copyright-text").textContent = t.copyright;

    // Back button
    var backBtn = document.getElementById("button-back");
    backBtn.textContent = t.back;
    backBtn.style.letterSpacing = isAr ? "0.05em" : "0.22em";

    // Lang toggle text
    document.getElementById("button-lang").textContent = lang === "en" ? "ع" : "EN";
    document.getElementById("button-lang").title = lang === "en" ? "Switch to Arabic" : "التبديل للإنجليزية";
  }

  // ── Apply Theme ───────────────────────────────────────────────────────
  function applyTheme() {
    var th = dark ? DARK : LIGHT;
    var page = document.getElementById("detail-page");
    var navbar = document.getElementById("detail-navbar");
    var imageCard = document.getElementById("image-card");
    var footer = document.getElementById("detail-footer");
    var bottomDivider = document.getElementById("bottom-divider");
    var navDivider = document.getElementById("nav-divider");
    var langBtn = document.getElementById("button-lang");
    var darkBtn = document.getElementById("button-dark-mode");
    var backBtn = document.getElementById("button-back");
    var inStock = document.getElementById("in-stock-label");
    var longDesc = document.getElementById("watch-long-desc");
    var deliveryText = document.getElementById("delivery-text");

    page.style.background = th.pageBg;

    navbar.style.background = th.navBg;
    navbar.style.borderBottom = "1px solid " + th.navBorder;
    navDivider.style.background = th.navBorder;

    // Logo text color in dark mode
    var logoTextTop = document.querySelector("#detail-logo-nav .logo-nav-text-top");
    if (logoTextTop) logoTextTop.style.color = th.logoTextTop;

    imageCard.style.background = th.cardBg;
    imageCard.style.border = "1px solid " + th.cardBorder;
    imageCard.style.boxShadow = th.cardShadow;

    document.getElementById("watch-name").style.color = th.headingColor;
    if (longDesc) longDesc.style.color = th.textMuted;
    if (deliveryText) deliveryText.style.color = th.specLabel;

    // Feature pills
    var pills = document.querySelectorAll(".detail-feature-pill");
    pills.forEach(function (pill) {
      pill.style.border = "1px solid " + th.pillBorder;
      pill.style.color = th.pillText;
      pill.style.background = th.pillBg;
    });

    // Toggles
    langBtn.style.background = th.toggleBg;
    langBtn.style.border = "1px solid " + th.toggleBorder;
    langBtn.style.color = th.toggleColor;
    darkBtn.style.background = th.toggleBg;
    darkBtn.style.border = "1px solid " + th.toggleBorder;
    darkBtn.style.color = th.toggleColor;

    backBtn.style.color = th.backBtn;

    inStock.style.background = th.inStockBg;

    bottomDivider.style.background = "linear-gradient(90deg, transparent, " + th.divider + ", transparent)";

    footer.style.background = th.footerBg;
    footer.style.borderTop = "1px solid " + th.footerBorder;
    document.getElementById("copyright-text").style.color = th.footerText;

    // Dark mode icon toggle
    document.getElementById("icon-moon").style.display = dark ? "none" : "block";
    document.getElementById("icon-sun").style.display = dark ? "block" : "none";
  }

  // ── Phase entrance animation ──────────────────────────────────────────
  function runPhaseAnimation(watch) {
    var isAr = lang === "ar";
    var th = dark ? DARK : LIGHT;

    // Prepare initial hidden states
    var titleBlock = document.getElementById("title-block");
    var tagline = document.getElementById("watch-tagline");
    var name = document.getElementById("watch-name");
    var underline = document.getElementById("title-underline");
    var imageCol = document.getElementById("image-col");
    var textCol = document.getElementById("text-col");
    var longDesc = document.getElementById("watch-long-desc");
    var features = document.getElementById("watch-features");
    var cta = document.getElementById("cta-section");
    var bottomNav = document.getElementById("bottom-nav");

    // Phase 0 – hidden
    tagline.style.opacity = "0";
    tagline.style.transform = "translateY(-20px)";
    name.style.opacity = "0";
    name.style.transform = "translateY(-28px)";
    underline.style.width = "0px";
    imageCol.style.opacity = "0";
    imageCol.style.transform = "translateX(" + (isAr ? "60px" : "-60px") + ") scale(0.93)";
    longDesc.style.opacity = "0";
    longDesc.style.transform = "translateX(" + (isAr ? "-36px" : "36px") + ")";
    features.style.opacity = "0";
    features.style.transform = "translateX(" + (isAr ? "-36px" : "36px") + ")";
    cta.style.opacity = "0";
    cta.style.transform = "translateY(22px)";
    bottomNav.style.opacity = "0";

    // Phase 1 – navbar + title + image (80ms)
    setTimeout(function () {
      document.getElementById("detail-navbar").classList.add("visible");

      tagline.style.transition = "opacity 0.6s ease 0.1s, transform 0.6s cubic-bezier(0.22,1,0.36,1) 0.1s";
      tagline.style.opacity = "1";
      tagline.style.transform = "translateY(0)";

      name.style.transition = "opacity 0.7s ease 0.2s, transform 0.7s cubic-bezier(0.22,1,0.36,1) 0.2s";
      name.style.opacity = "1";
      name.style.transform = "translateY(0)";

      underline.style.width = "180px";

      imageCol.style.transition = "opacity 0.9s cubic-bezier(0.22,1,0.36,1) 0.12s, transform 0.9s cubic-bezier(0.22,1,0.36,1) 0.12s";
      imageCol.style.opacity = "1";
      imageCol.style.transform = "translateX(0) scale(1)";
    }, 80);

    // Phase 2 – text + features + CTA (360ms)
    setTimeout(function () {
      longDesc.style.transition = "opacity 0.7s ease 0.1s, transform 0.7s cubic-bezier(0.22,1,0.36,1) 0.1s";
      longDesc.style.opacity = "1";
      longDesc.style.transform = "translateX(0)";

      features.style.transition = "opacity 0.7s ease 0.15s, transform 0.7s cubic-bezier(0.22,1,0.36,1) 0.15s";
      features.style.opacity = "1";
      features.style.transform = "translateX(0)";

      cta.style.transition = "opacity 0.7s ease 0.3s, transform 0.7s cubic-bezier(0.22,1,0.36,1) 0.3s";
      cta.style.opacity = "1";
      cta.style.transform = "translateY(0)";
    }, 360);

    // Phase 3 – bottom nav (640ms)
    setTimeout(function () {
      bottomNav.style.transition = "opacity 0.6s ease 0.3s";
      bottomNav.style.opacity = "1";
    }, 640);
  }

  // ── 3D Image Tilt ────────────────────────────────────────────────────
  function setup3DImageTilt() {
    var imageCard = document.getElementById("image-card");
    if (!imageCard) return;

    imageCard.addEventListener("mousemove", function (e) {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(function () {
        var rect = imageCard.getBoundingClientRect();
        var dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        var dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
        imageCard.style.transform = "perspective(1000px) rotateX(" + (-dy * 11) + "deg) rotateY(" + (dx * 11) + "deg) scale(1.02)";
      });
    });

    imageCard.addEventListener("mouseenter", function () {
      isHovering = true;
      imageCard.style.transition = "transform 0.08s linear";
    });

    imageCard.addEventListener("mouseleave", function () {
      isHovering = false;
      cancelAnimationFrame(rafId);
      imageCard.style.transition = "transform 0.9s cubic-bezier(0.23,1,0.32,1)";
    });
  }

  // ── Auto showcase rotation ────────────────────────────────────────────
  function startAutoRotation() {
    var imageCard = document.getElementById("image-card");
    if (!imageCard) return;

    function tick(ts) {
      if (!isHovering) {
        var rotY = Math.sin(ts * 0.00028) * 9;
        var rotX = Math.cos(ts * 0.00019) * 5;
        imageCard.style.transform = "perspective(1000px) rotateX(" + rotX + "deg) rotateY(" + rotY + "deg)";
      }
      autoRafId = requestAnimationFrame(tick);
    }
    autoRafId = requestAnimationFrame(tick);
  }

  // ── Logo 3D Animation ─────────────────────────────────────────────────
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

  // ── Toggle Language ───────────────────────────────────────────────────
  function toggleLang() {
    lang = lang === "en" ? "ar" : "en";
    localStorage.setItem("wc-lang", lang);

    // Re-populate with new language
    var watch = getWatchBySlug(getSlug());
    if (watch) {
      populateWatch(watch);
      applyTheme();
    }
  }

  // ── Toggle Dark Mode ─────────────────────────────────────────────────
  function toggleDark() {
    dark = !dark;
    localStorage.setItem("wc-dark", dark ? "1" : "0");
    applyTheme();
  }

  // ── Scroll to top ─────────────────────────────────────────────────────
  window.scrollTo(0, 0);

})();
