/**
 * SmartRoutine Studio — site-wide interactions:
 * config injection, WhatsApp links, full-screen menu, copy buttons, email fallback.
 */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  const config = window.SR_CONFIG || {};
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  // Year
  $$("#copyrightYear").forEach(el => { el.textContent = new Date().getFullYear(); });

  // Contact details from config
  const email = config.contactEmail;
  const subject = encodeURIComponent(config.emailSubject || "Richiesta demo gratuita");
  const body = encodeURIComponent("Ciao, ci piacerebbe una demo per la nostra attività.\n\nAttività:\nCosa ci toglie più tempo:\n");
  if (email) {
    $$("[data-cfg='email']").forEach(el => { el.textContent = email; });
    $$("[data-cfg='mailto']").forEach(el => {
      el.href = `mailto:${email}?subject=${subject}&body=${body}`;
      el.dataset.mailto = "1";
    });
    $$("[data-cfg='gmail']").forEach(el => {
      el.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${subject}&body=${body}`;
      el.target = "_blank"; el.rel = "noopener noreferrer";
    });
    $$("[data-cfg='copy-email']").forEach(el => { el.dataset.copy = email; });
  }
  const phone = config.whatsappNumber;
  if (phone) {
    $$("[data-cfg='copy-phone']").forEach(el => { el.dataset.copy = phone; });
  }

  // WhatsApp links
  const waNum = (config.whatsappNumber || "").replace(/[^0-9]/g, "");
  const waURL = `https://wa.me/${waNum}?text=${encodeURIComponent(config.whatsappDefaultMessage || "Ciao SmartRoutine Studio!")}`;
  $$(".js-wa").forEach(el => { el.href = waURL; });

  // Visit counter (GoatCounter, cookieless)
  if (config.goatcounterCode && /^[a-z0-9-]+$/i.test(config.goatcounterCode)) {
    const gc = document.createElement("script");
    gc.async = true;
    gc.src = "https://gc.zgo.at/count.js";
    gc.dataset.goatcounter = `https://${config.goatcounterCode}.goatcounter.com/count`;
    document.head.appendChild(gc);
  }

  // Toast
  let toastTimer;
  function toast(msg) {
    let t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 5000);
  }

  // Copy buttons
  function copyText(text) {
    const legacy = () => new Promise((res, rej) => {
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.className = "sr-only-ta";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? res() : rej(); } catch (e) { rej(e); }
      ta.remove();
    });
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).catch(legacy);
    return legacy();
  }
  document.addEventListener("click", function (e) {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    e.preventDefault();
    copyText(b.dataset.copy).then(() => {
      const old = b.textContent; b.textContent = "Copiato ✓"; b.classList.add("done");
      setTimeout(() => { b.textContent = old; b.classList.remove("done"); }, 1600);
    }).catch(() => toast("Copia non riuscita: seleziona il testo e copialo a mano."));
  });

  // mailto fallback: if no mail app takes over, tell the visitor what to do
  document.addEventListener("click", function (e) {
    const a = e.target.closest("[data-mailto]");
    if (!a) return;
    let left = false;
    const mark = () => { left = true; };
    window.addEventListener("blur", mark, { once: true });
    document.addEventListener("visibilitychange", mark, { once: true });
    setTimeout(() => {
      window.removeEventListener("blur", mark);
      if (!left) toast("Se non si è aperta la posta, usa “Apri Gmail” o “Copia” accanto all'indirizzo.");
    }, 1500);
  });

  // Full-screen menu
  const toggle = document.getElementById("menuToggle");
  const overlay = document.getElementById("menuOverlay");
  const closeBtn = document.getElementById("menuClose");
  if (toggle && overlay) {
    const open = (state) => {
      overlay.classList.toggle("open", state);
      overlay.setAttribute("aria-hidden", String(!state));
      toggle.setAttribute("aria-expanded", String(state));
      document.body.style.overflow = state ? "hidden" : "";
      if (state && closeBtn) closeBtn.focus(); else if (!state) toggle.focus();
    };
    toggle.addEventListener("click", () => open(true));
    if (closeBtn) closeBtn.addEventListener("click", () => open(false));
    overlay.addEventListener("click", e => { if (e.target.closest("a")) open(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && overlay.classList.contains("open")) open(false); });
  }

  // Contact form
  if (typeof window.initContactFormLogic === "function") window.initContactFormLogic();

  // Modal dismiss
  const modalBackdrop = document.getElementById("statusModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  if (modalBackdrop) modalBackdrop.addEventListener("click", e => { if (e.target === modalBackdrop) window.closeModal(); });
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", () => window.closeModal());
});
