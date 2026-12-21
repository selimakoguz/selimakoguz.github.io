(function () {
  var d = document, $ = function (s) { return d.querySelector(s); };
  // eski adresler: /visa-desk/#tr ve #en
  if (location.hash === '#tr' && d.documentElement.lang === 'en') { location.replace('tr/'); return; }

  // Oyun App Store'da yayına girince "yakında" düğmesi kendiliğinden mağaza bağlantısına döner.
  var get = d.querySelectorAll('[data-live]');
  if (get.length && window.fetch) fetch('https://itunes.apple.com/lookup?id=6849864153').then(function (r) { return r.json(); }).then(function (j) {
    if (!j.resultCount) return;
    get.forEach(function (a) { a.href = 'https://apps.apple.com/app/id6849864153'; a.textContent = a.dataset.live; });
    d.querySelectorAll('[data-soon]').forEach(function (e) { e.textContent = e.dataset.soon; });
  }).catch(function () {});

  // Tarayıcı dili başka bir çevirimizse küçük bir öneri göster.
  var hint = $('.hint');
  if (hint) {
    var here = d.documentElement.lang.slice(0, 2), want = (navigator.languages || [navigator.language || '']).map(function (x) { return x.slice(0, 2); }).find(function (x) { return x === here || hint.dataset[x]; });
    if (want && want !== here) { var p = hint.dataset[want].split('|'); hint.href = p[0]; hint.textContent = p[1]; hint.lang = want; hint.style.display = 'block'; }
  }

  // İlk dosya
  var c = $('#case'); if (!c) return;
  var man = $('.man'), mark = $('.mark'), out = $('.out'), verdict = $('.verdict'), scan = $('.scan'), xray = $('.xray'), base = man.src.replace(/cemal\.webp.*/, '');
  ['cemal-sad.webp', 'cemal-happy.webp'].forEach(function (f) { new Image().src = base + f; });
  xray.addEventListener('click', function () { scan.hidden = false; xray.hidden = true; });
  verdict.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    mark.className = 'mark ' + b.className; mark.textContent = b.dataset.mark; mark.hidden = false;
    man.src = base + (b.className === 'yes' ? 'cemal-happy' : 'cemal-sad') + '.webp';
    out.querySelector('strong').textContent = b.dataset.head; out.querySelector('.r').textContent = b.dataset.text;
    verdict.hidden = true; out.hidden = false; scan.hidden = false; xray.hidden = true;
    if (innerWidth <= 820) $('.booth').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  });
  out.querySelector('button').addEventListener('click', function () {
    mark.hidden = out.hidden = scan.hidden = true; verdict.hidden = xray.hidden = false; man.src = base + 'cemal.webp'; xray.focus();
  });
})();
