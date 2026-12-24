// Vercel Web Analytics (cookieless) + click tracking for key buttons. No dependencies.
// Needs Analytics enabled in Vercel. Skipped on localhost so tests and local previews are not counted.
(function () {
  if (/^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname)) return;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  var s = document.createElement('script');
  s.defer = true; s.src = '/_vercel/insights/script.js';
  document.head.appendChild(s);

  function where(a) {
    if (a.closest('.sgf-qr')) return 'enrollment page QR';
    if (a.closest('header')) return 'header';
    if (a.closest('.sg-notice')) return 'home notice';
    return 'page content';
  }
  // Link -> event name. Only the button and its place are sent, never personal details.
  function nameFor(a) {
    var href = a.getAttribute('href') || '', path = '';
    if (href.indexOf('https://docs.google.com/forms/') === 0) return 'Application form click';
    if (href.indexOf('mailto:') === 0) return a.closest('header') ? 'Tour request click' : 'Email click';
    if (href.indexOf('tel:') === 0) return 'Phone click';
    if (href.indexOf('https://maps.google.com/') === 0) return 'Map click';
    try { path = decodeURIComponent(href); } catch (e) { path = href; }
    return path === '/入園募集/' ? 'Enrollment info click' : '';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    var name = a && nameFor(a);
    if (name) window.va('event', { name: name, data: { location: where(a) } });
  });
})();
