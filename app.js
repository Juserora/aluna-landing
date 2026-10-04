/* Aluna landing — vanilla JS, sin dependencias. */
(function () {
  "use strict";

  document.documentElement.classList.add("js");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- menú móvil ---------- */
  var burger = document.getElementById("navBurger");
  var nav = document.querySelector(".nav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.getElementById("navLinks").addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in-view");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.18 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ---------- count-up de números ---------- */
  function formatCOP(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var prefix = el.getAttribute("data-prefix") || "";
    if (reducedMotion) { el.textContent = prefix + formatCOP(target); return; }
    var dur = 1100, t0 = null;
    function tick(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3); /* easeOutCubic */
      el.textContent = prefix + formatCOP(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { countUp(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(countUp);
  }

  /* ---------- simulación de chat WhatsApp ----------
     Conversación REAL del producto (restaurante):
     precio del PDF -> reserva -> datos -> confirmación verificada. */
  var SCRIPT = [
    { who: "in",  text: "Hola, ¿cuánto cuesta el menú del día?" },
    { who: "out", text: "¡Hola! El menú del día cuesta $28.000 e incluye entrada, plato fuerte y jugo natural." },
    { who: "in",  text: "Quiero reservar una mesa para el sábado a la 1 pm" },
    { who: "out", text: "El sábado a la 1:00 pm está disponible ✓ ¿A nombre de quién hago la reserva y para cuántas personas?" },
    { who: "in",  text: "Andrea, somos 4" },
    { who: "out", text: "Listo, Andrea: mesa para 4 el sábado a la 1:00 pm. Tu reserva quedó confirmada en el calendario. <span class=\"check\">✓✓</span>" }
  ];

  var chat = document.getElementById("chat");
  var MAX_VISIBLE = 6;

  function bubble(m) {
    var d = document.createElement("div");
    d.className = "msg msg-" + m.who;
    d.innerHTML = m.text + '<span class="msg-time">' + (m.who === "out" ? "ahora · bot" : "ahora") + "</span>";
    return d;
  }
  function typingEl(who) {
    var d = document.createElement("div");
    d.className = "typing" + (who === "in" ? " left" : "");
    d.innerHTML = "<i></i><i></i><i></i>";
    return d;
  }
  function trim() {
    while (chat.children.length > MAX_VISIBLE) chat.removeChild(chat.firstChild);
  }

  if (reducedMotion) {
    /* sin motion: pinta la conversación completa, estática */
    SCRIPT.forEach(function (m) { chat.appendChild(bubble(m)); });
    trim();
  } else {
    var i = 0;
    function step() {
      if (i >= SCRIPT.length) {
        /* pausa y reinicio del loop */
        setTimeout(function () {
          chat.innerHTML = "";
          i = 0;
          step();
        }, 4200);
        return;
      }
      var m = SCRIPT[i];
      var t = typingEl(m.who);
      chat.appendChild(t); trim();
      var typeMs = m.who === "out" ? 1300 : 900;
      setTimeout(function () {
        t.replaceWith(bubble(m));
        trim();
        i++;
        setTimeout(step, 900);
      }, typeMs);
    }
    /* arranca cuando el teléfono entra en pantalla */
    if ("IntersectionObserver" in window) {
      var pio = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { step(); pio.disconnect(); }
      }, { threshold: 0.3 });
      pio.observe(chat);
    } else {
      step();
    }
  }
})();
