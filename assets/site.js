// Ökoblitz – Prototyp. Die Seite funktioniert auch ohne dieses Skript.
(function () {
  var menus = Array.prototype.slice.call(document.querySelectorAll('details.nav-dd, details.menu-mobil'));
  menus.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) menus.forEach(function (o) { if (o !== d) o.open = false; });
      if (d.classList.contains('menu-mobil')) {
        var h = document.querySelector('.site-header');
        if (h) document.documentElement.style.setProperty('--panel-top', h.getBoundingClientRect().bottom + 'px');
        document.body.style.overflow = d.open ? 'hidden' : '';
      }
    });
  });
  document.addEventListener('click', function (e) {
    menus.forEach(function (d) { if (d.open && !d.contains(e.target) && d.classList.contains('nav-dd')) d.open = false; });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') menus.forEach(function (d) { if (d.open) { d.open = false; var s = d.querySelector('summary'); if (s) s.focus(); } });
  });

  // Hinweise "Zu klären" ein-/ausblenden
  var btn = document.getElementById('hinweise-toggle');
  function setH(off) {
    document.body.classList.toggle('ohne-hinweise', off);
    if (btn) { btn.textContent = off ? 'Klärungspunkte zeigen' : 'Klärungspunkte ausblenden'; btn.setAttribute('aria-pressed', off ? 'true' : 'false'); }
  }
  var stored = null;
  try { stored = localStorage.getItem('ob-hinweise'); } catch (e) {}
  setH(stored === 'aus');
  if (btn) btn.addEventListener('click', function () {
    var off = !document.body.classList.contains('ohne-hinweise');
    setH(off);
    try { localStorage.setItem('ob-hinweise', off ? 'aus' : 'an'); } catch (e) {}
  });

  // Streckenband einzeichnen
  var routes = document.querySelectorAll('.ob-route');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-animated'); io.unobserve(en.target); } });
    }, { threshold: .3 });
    routes.forEach(function (r) { io.observe(r); });
  }

  // Formulare (Demo): prüfen, nichts versenden
  document.querySelectorAll('form[data-demo]').forEach(function (f) {
    f.setAttribute('novalidate', '');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null;
      f.querySelectorAll('[data-req]').forEach(function (inp) {
        var field = inp.closest('.ob-field');
        var v = (inp.value || '').trim();
        var ok = v.length > 0;
        if (ok && inp.type === 'email') ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
        if (ok && inp.type === 'tel') ok = v.replace(/[^0-9]/g, '').length >= 6;
        if (field) field.classList.toggle('is-error', !ok);
        inp.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !first) first = inp;
      });
      if (first) { first.focus(); return; }
      window.location.href = f.getAttribute('action');
    });
  });
})();
