// Oyun App Store'da yayına çıkınca "çok yakında" yazısı kendiliğinden indirme düğmesine döner.
window.hollowlings = function (r) {
  if (!r || !r.resultCount) return;
  document.querySelectorAll('.indir').forEach(function (a) { a.textContent = a.dataset.indir; a.hidden = false; });
  document.querySelectorAll('.indir-metin').forEach(function (a) { a.hidden = false; });
  document.querySelectorAll('.yakinda').forEach(function (a) { a.hidden = true; });
};
var s = document.createElement('script');
s.src = 'https://itunes.apple.com/lookup?id=6849597663&callback=hollowlings';
document.head.appendChild(s);

// Tanıtım videosu yalnız ekrandayken ve sessiz oynar; hareketi azaltmak isteyenlerde kendiliğinden başlamaz.
var v = document.querySelector('video');
if (v && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  new IntersectionObserver(function (e) {
    if (e[0].isIntersecting) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause();
  }, { threshold: 0.4 }).observe(v);
}
