// Header icon loop: plays the small transparent-WebM loop unless the visitor prefers reduced motion or data saving.
// Without JavaScript, or with reduced motion, the static poster (the same icon) stays on screen. No tracking, no network calls beyond that one 11 KB file.
(function () {
  var v = document.querySelector('.brand-loop video');
  if (!v) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var conn = navigator.connection || {};
  // Safari does not render VP9 alpha, so it keeps the static icon.
  var safari = /^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
  function update() {
    if (reduce.matches || conn.saveData || safari) {
      if (!v.paused) { v.pause(); v.load(); } // back to the poster
    } else {
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    }
  }
  update();
  if (reduce.addEventListener) reduce.addEventListener('change', update);
})();
