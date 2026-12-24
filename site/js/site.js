// Header menu: mobile overlay + dropdown toggles. No dependencies.
(function () {
  var root = document.documentElement;
  var nav = document.querySelector('.wp-block-navigation');
  if (!nav) return;
  var box = nav.querySelector('.wp-block-navigation__responsive-container');
  var openBtn = nav.querySelector('.wp-block-navigation__responsive-container-open');
  var closeBtn = nav.querySelector('.wp-block-navigation__responsive-container-close');
  function setMenu(open) {
    box.classList.toggle('is-menu-open', open);
    box.classList.toggle('has-modal-open', open);
    root.classList.toggle('has-modal-open', open);
    box.setAttribute('aria-modal', open ? 'true' : 'false');
    box.setAttribute('role', open ? 'dialog' : '');
    if (open) { var f = box.querySelector('a'); if (f) f.focus(); } else openBtn.focus();
  }
  openBtn.addEventListener('click', function () { setMenu(true); });
  closeBtn.addEventListener('click', function () { setMenu(false); });
  function setSub(li, open) {
    var b = li.querySelector(':scope > .wp-block-navigation-submenu__toggle');
    if (b) b.setAttribute('aria-expanded', open ? 'true' : 'false');
    li.classList.toggle('is-submenu-open', open);
  }
  nav.querySelectorAll('.has-child').forEach(function (li) {
    var b = li.querySelector(':scope > .wp-block-navigation-submenu__toggle');
    b.addEventListener('click', function () { setSub(li, b.getAttribute('aria-expanded') !== 'true'); });
    li.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') setSub(li, true); });
    li.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') setSub(li, false); });
    li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) setSub(li, false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (box.classList.contains('is-menu-open')) setMenu(false);
    nav.querySelectorAll('.has-child').forEach(function (li) { setSub(li, false); });
  });
  box.addEventListener('click', function (e) { if (e.target.closest('a') && box.classList.contains('is-menu-open')) setMenu(false); });
})();

// Image lightbox (replaces Jetpack Carousel): click a linked photo in main content → full-screen viewer.
// Groups = the surrounding .wp-block-gallery (or just the single image). Arrows / swipe / ←→ / Esc / dots.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('main a[href]')).filter(function (a) {
    return /\.(jpe?g|png|webp|gif)(\?.*)?$/i.test(a.getAttribute('href')) && a.querySelector('img');
  });
  if (!links.length) return;
  var overlay, imgEl, dots, group = [], idx = 0, lastFocus;
  function build() {
    overlay = document.createElement('div');
    overlay.className = 'sg-lightbox'; overlay.hidden = true;
    overlay.setAttribute('role', 'dialog'); overlay.setAttribute('aria-modal', 'true'); overlay.setAttribute('aria-label', 'Image viewer');
    overlay.innerHTML = '<button class="sg-lb-close" aria-label="Close">&times;</button>' +
      '<button class="sg-lb-prev" aria-label="Previous image">&#8249;</button><img class="sg-lb-img" alt="">' +
      '<button class="sg-lb-next" aria-label="Next image">&#8250;</button><div class="sg-lb-dots"></div>';
    document.body.appendChild(overlay);
    imgEl = overlay.querySelector('.sg-lb-img'); dots = overlay.querySelector('.sg-lb-dots');
    overlay.querySelector('.sg-lb-close').onclick = function () { close(); };
    overlay.querySelector('.sg-lb-prev').onclick = function () { show(idx - 1); };
    overlay.querySelector('.sg-lb-next').onclick = function () { show(idx + 1); };
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    var x0 = null;
    overlay.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    overlay.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); x0 = null; });
  }
  function show(i) {
    idx = (i + group.length) % group.length;
    var a = group[idx], im = a.querySelector('img');
    imgEl.src = a.getAttribute('href'); imgEl.alt = im.getAttribute('alt') || '';
    overlay.classList.toggle('sg-lb-single', group.length < 2);
    dots.innerHTML = group.map(function (_, n) { return '<span class="' + (n === idx ? 'on' : '') + '"></span>'; }).join('');
  }
  function open(a) {
    if (!overlay) build();
    var g = a.closest('.wp-block-gallery');
    group = g ? links.filter(function (l) { return g.contains(l); }) : [a];
    lastFocus = document.activeElement; overlay.hidden = false; document.documentElement.classList.add('sg-lb-open');
    show(group.indexOf(a)); overlay.querySelector('.sg-lb-close').focus();
    history.pushState({ sgLb: 1 }, ''); // Back button closes the viewer instead of leaving the page
  }
  function close(fromPop) { if (overlay.hidden) return; if (fromPop !== true && history.state && history.state.sgLb) { history.back(); return; } overlay.hidden = true; document.documentElement.classList.remove('sg-lb-open'); if (lastFocus) lastFocus.focus(); }
  links.forEach(function (a) { a.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(a); }); });
  window.addEventListener('popstate', function () { if (overlay && !overlay.hidden) close(true); });
  document.addEventListener('keydown', function (e) {
    if (!overlay || overlay.hidden) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') show(idx - 1); else if (e.key === 'ArrowRight') show(idx + 1);
  });
})();
