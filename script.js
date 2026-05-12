(function () {
  var cfg = window.SITE_CONFIG || {};
  var phone = String(cfg.whatsappPhone || "").replace(/\D/g, "");
  var mapQuery = String(cfg.mapQuery || "Алматы, Казахстан").trim();

  function waUrl(text) {
    if (!phone) return "#";
    var base = "https://wa.me/" + phone;
    if (text) {
      return base + "?text=" + encodeURIComponent(text);
    }
    return base;
  }

  function initWaLinks() {
    var links = document.querySelectorAll("[data-wa-link]");
    var url = waUrl("");
    links.forEach(function (el) {
      el.setAttribute("href", url);
      if (url === "#") {
        el.setAttribute("aria-disabled", "true");
        el.addEventListener("click", function (e) {
          e.preventDefault();
        });
      }
    });
  }

  function initMap() {
    var iframe = document.querySelector(".map");
    if (iframe && mapQuery) {
      iframe.src =
        "https://www.google.com/maps?q=" +
        encodeURIComponent(mapQuery) +
        "&output=embed";
    }
    var addrEl = document.getElementById("map-address");
    if (addrEl && mapQuery) {
      addrEl.textContent = mapQuery;
    }
  }

  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute(
        "aria-label",
        open ? "Закрыть меню" : "Открыть меню"
      );
      nav.classList.toggle("nav--open", open);
      document.body.classList.toggle("nav-open", open);
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.contains("nav--open");
      setOpen(!open);
    });

    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        setOpen(false);
      });
    });
  }

  function initLightbox() {
    var root = document.getElementById("lightbox");
    if (!root) return;
    var img = root.querySelector(".lightbox__img");
    var closeEls = root.querySelectorAll("[data-lightbox-close]");
    var triggers = document.querySelectorAll("[data-lightbox]");

    function openLightbox(src, alt) {
      if (!img) return;
      img.src = src;
      img.alt = alt || "";
      root.hidden = false;
      document.body.style.overflow = "hidden";
      var btn = root.querySelector(".lightbox__close");
      if (btn) btn.focus();
    }

    function closeLightbox() {
      root.hidden = true;
      document.body.style.overflow = "";
      if (img) {
        img.removeAttribute("src");
        img.alt = "";
      }
    }

    triggers.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var src = btn.getAttribute("data-src");
        var alt = btn.getAttribute("data-alt") || "";
        if (src) openLightbox(src, alt);
      });
    });

    closeEls.forEach(function (el) {
      el.addEventListener("click", function () {
        closeLightbox();
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !root.hidden) {
        closeLightbox();
      }
    });
  }

  function initForm() {
    var form = document.getElementById("lead-form");
    var status = document.getElementById("form-status");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (status) status.textContent = "";

      var fd = new FormData(form);
      var name = (fd.get("parentName") || "").toString().trim();
      var tel = (fd.get("phone") || "").toString().trim();
      var child = (fd.get("child") || "").toString().trim();
      var msg = (fd.get("message") || "").toString().trim();

      if (!name || !tel) {
        if (status) {
          status.textContent = "Укажите имя и телефон.";
        }
        return;
      }

      if (!phone) {
        if (status) {
          status.textContent =
            "Укажите номер WhatsApp в файле config.js (whatsappPhone).";
        }
        return;
      }

      var lines = [
        "Заявка с сайта Uialy balapan",
        "Имя: " + name,
        "Телефон: " + tel,
      ];
      if (child) lines.push("Ребёнок: " + child);
      if (msg) lines.push("Комментарий: " + msg);
      var text = lines.join("\n");

      window.location.href = waUrl(text);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initWaLinks();
    initMap();
    initNav();
    initLightbox();
    initForm();
  });
})();
