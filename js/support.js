(function(root){
  "use strict";
  function approvedUrl(value) {
    try {
      if (typeof value !== "string" || !value.trim()) return null;
      const url = new URL(value);
      if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
      if (!["pages.razorpay.com","rzp.io","razorpay.me"].includes(url.hostname)) return null;
      if (url.pathname === "/") return null;
      return url.href;
    } catch (_) { return null; }
  }
  if (typeof module !== "undefined" && module.exports) { module.exports = {approvedUrl}; return; }
  const config = root.CMDSupportConfig || {};
  const link = document.getElementById("supportPayLink");
  const disabled = document.getElementById("supportDisabled");
  const status = document.getElementById("supportStatus");
  if (!link || !disabled || !status) return;
  const url = config.enabled === true ? approvedUrl(config.paymentPageUrl) : null;
  if (!url) return;
  link.href = url;
  link.hidden = false;
  disabled.hidden = true;
  status.textContent = "Payment will open on the provider's website.";
})(typeof globalThis !== "undefined" ? globalThis : this);
