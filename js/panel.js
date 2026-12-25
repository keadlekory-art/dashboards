// Shared by the home, Claude and Gemini pages: icons and the module waveforms.
window.Panel = (function () {
  'use strict';
  var ICONS = {
    flow: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M7 5v14M17 5v14M3 9.7h4M3 14.3h4M17 9.7h4M17 14.3h4M10.5 9.5v5l3.8-2.5z"/>',
    art: '<path d="M20.5 3.5 10.8 13.2M20.5 3.5l-6.8 11.6-3-2.8zM10.4 13.4c-2.6-.6-4.2.9-4.4 3-.2 1.6-1.2 2.6-2.5 3.1 3 1.3 8.3.8 8.7-3.3"/>',
    grok: '<path d="M4 4h16v12h-8l-4.5 4v-4H4z"/><path d="M12.8 6.5 9.7 10.6h4.6l-3.1 3.4"/>',
    voice: '<path d="M4 10v4M8 6.5v11M12 3.5v17M16 7.5v9M20 10.5v3"/>',
    twins: '<circle cx="9" cy="12" r="5.5"/><circle cx="15" cy="12" r="5.5"/>',
    claude: '<path d="M4 4h16v12h-8l-4.5 4v-4H4z"/><path d="M8 8.5h8M8 11.7h5"/>',
    work: '<rect x="3" y="8" width="18" height="11.5" rx="1.5"/><path d="M8.5 8V4.5h7V8M3 13h18M12 12v2.5"/>',
    studio: '<path d="M6 3.5v17M12 3.5v17M18 3.5v17"/><path d="M4 15h4M10 8h4M16 13h4" stroke-width="3.6"/>',
    game: '<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M8 10.2v4.600M5.700 12.5h4.600M15 14.200h.01M18 11h.01"/>',
    folder: '<path d="M3 6h6.5l2 2.5H21V19H3z"/><path d="M3 11.5h18"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 7 8.5 6.5L20.5 7"/>',
    cloud: '<path d="M7 18.5a4 4 0 0 1-.500-8 5.5 5.5 0 0 1 10.6-1 4.5 4.5 0 0 1-.600 9z"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="1.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3M12 14v2.5"/>'
  };
  function icon(name) {
    var s = document.createElement('span');
    s.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.folder) + '</svg>';
    return s.firstChild;
  }
  // One signal per dashboard: Grok is a saw, Claude a layered sine, Gemini two crossing waves.
  var WAVES = {
    grok: [function (x, t) { var p = (x * 3.5 + t) % 1; return (0.5 - p) * 1.5; }, function (x, t) { var p = (x * 7 + t * 2) % 1; return (0.5 - p) * 0.6; }],
    claude: [function (x, t) { return Math.sin(6.283 * (x * 2 + t)) * 0.55 + Math.sin(6.283 * (x * 4 + t * 2)) * 0.22; }, function (x, t) { return Math.sin(6.283 * (x * 2 + t)) * 0.75; }],
    gemini: [function (x, t) { return Math.sin(6.283 * (x * 2.5 + t)) * 0.7; }, function (x, t) { return -Math.sin(6.283 * (x * 2.5 - t)) * 0.7; }]
  };
  function draw(box, t) {
    var fns = WAVES[box.dataset.wave], paths = box.querySelectorAll('path:not(.grid)');
    fns.forEach(function (f, i) {
      var d = '';
      for (var n = 0; n <= 240; n++) d += (n ? 'L' : 'M') + (n / 2.4 * 3).toFixed(1) + ' ' + (50 - f(n / 240, t) * 42).toFixed(1);
      paths[i].setAttribute('d', d);
    });
  }
  function scope(box, trigger) {
    box.innerHTML = '<svg viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true"><path class="grid" d="M0 50H300M75 0V100M150 0V100M225 0V100"/><path/><path/></svg>';
    draw(box, 0.1);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var on = false, t = 0.1, last = 0;
    function step(now) { if (!on) return; t = (t + Math.min(now - last, 50) / 2200) % 1; last = now; draw(box, t); requestAnimationFrame(step); }
    function start() { if (on) return; on = true; last = performance.now(); requestAnimationFrame(step); }
    function stop() { on = false; }
    trigger.addEventListener('pointerenter', start); trigger.addEventListener('pointerleave', stop);
    trigger.addEventListener('focusin', start); trigger.addEventListener('focusout', stop);
  }
  document.querySelectorAll('.scope[data-wave]').forEach(function (b) { scope(b, b.closest('.module, .lead-screen') || b); });
  return { icon: icon };
})();
