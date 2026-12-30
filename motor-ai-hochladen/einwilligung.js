/* ══════════════════════════════════════════════════════════════════
   einwilligung.js  v1  –  für Seiten mit Google AdSense
   Dort fragt das Google-Fenster („Datenschutz & Mitteilungen“) nach der
   Einwilligung. cookie-consent.js wird auf diesen Seiten NICHT geladen,
   damit nur ein Fenster erscheint.
   • merkt sich die Antwort für die übrigen Seiten, damit dort nicht
     noch einmal gefragt wird
   • Footer-Link „Cookie-Einstellungen“ öffnet das Google-Fenster erneut
   ══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  var KEY = "1am_cookie_consent";   // gleicher Schlüssel und Aufbau wie in cookie-consent.js
  function merken(werbung) {
    var alt = null;
    try { alt = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    var c = { v: 1, necessary: true, statistics: !!(alt && alt.v === 1 && alt.statistics), marketing: !!werbung, ts: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
  }
  window.googlefc = window.googlefc || {};
  window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
  window.googlefc.callbackQueue.push({
    CONSENT_DATA_READY: function () {
      if (typeof window.__tcfapi !== "function") return;
      window.__tcfapi("addEventListener", 2, function (d, ok) {
        if (!ok || !d || !d.gdprApplies) return;
        if (d.eventStatus !== "tcloaded" && d.eventStatus !== "useractioncomplete") return;
        merken(d.purpose && d.purpose.consents && d.purpose.consents[1]);
      });
    }
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-cookie-settings]");
    if (!a) return;
    e.preventDefault();
    window.googlefc.callbackQueue.push(function () {
      if (typeof window.googlefc.showRevocationMessage === "function") window.googlefc.showRevocationMessage();
    });
  });
})();
