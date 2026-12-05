// Fills the developer name and contact email from config.js into any page.
(function () {
  var c = window.LINGUA_CONFIG || {};
  document.querySelectorAll('[data-developer]').forEach(function (e) {
    e.textContent = c.developer || 'the developer';
  });
  document.querySelectorAll('[data-email]').forEach(function (e) {
    var m = c.supportEmail || '';
    e.textContent = m || 'the support address';
    if (e.tagName === 'A' && m) e.href = 'mailto:' + m;
  });
})();
