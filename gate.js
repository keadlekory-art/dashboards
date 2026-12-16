/*!
 * gate.js: simple client-side password gate for dashboards.korykeadle.com
 *
 * Kory chose a simple password page; it does not need to be airtight. This is a
 * convenience lock only: the page files stay publicly downloadable from the
 * (public) GitHub repo, and anyone technical can get past it. Do not rely on it
 * to protect anything sensitive.
 *
 * Install on every dashboard page (hub index, grok-dashboard index and bots/*.html):
 *   In <head>, BEFORE the stylesheet:
 *     <script src="/gate.js"><\/script>          (root pages and bots/*.html alike;
 *                                               absolute path works because the
 *                                               dashboards site is served at the
 *                                               subdomain root)
 *     <link rel="stylesheet" href="/gate.css">
 *   Optional: add a "Lock" link anywhere: <a href="#" data-gate-lock>Lock</a>
 *
 * Changing the password: put the new password's SHA-256 hex digest (UTF-8, no
 * trailing newline) into PASSWORD_HASH below. Never commit the plaintext.
 *   Linux/macOS:  printf %s 'the password' | sha256sum
 *   Browser console on an https page:
 *     crypto.subtle.digest('SHA-256', new TextEncoder().encode('the password'))
 *       .then(b => console.log([...new Uint8Array(b)].map(x => x.toString(16).padStart(2,'0')).join('')))
 */
(function () {
  'use strict';

  // SHA-256 of the dashboards password chosen by Kory (plaintext intentionally not stored).
  var PASSWORD_HASH = '8e0b6201e7e6b26a5d365336989d0262e00036bc5bc2f6e3eb344ca3b9a06bd7';

  var STORAGE_KEY = 'kk-dashboards-unlocked';
  var REMEMBER = 'local'; // 'local' = stays unlocked on this browser until "Lock"; 'session' = until the tab closes
  var TITLE = "Kory's Dashboards";

  var root = document.documentElement;
  var store = REMEMBER === 'local' ? safeStorage('localStorage') : safeStorage('sessionStorage');

  function safeStorage(name) {
    try { var s = window[name]; s.getItem(STORAGE_KEY); return s; } catch (e) { return null; }
  }
  function isUnlocked() {
    try { return !!store && store.getItem(STORAGE_KEY) === PASSWORD_HASH; } catch (e) { return false; }
  }
  function remember() { try { if (store) store.setItem(STORAGE_KEY, PASSWORD_HASH); } catch (e) {} }
  function forget() {
    ['localStorage', 'sessionStorage'].forEach(function (n) { try { window[n].removeItem(STORAGE_KEY); } catch (e) {} });
  }

  function sha256Hex(text) {
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
      });
    }
    return Promise.resolve(sha256Fallback(text)); // plain http on a LAN, very old browsers
  }

  // Minimal SHA-256 for contexts without crypto.subtle (not a secure context).
  function sha256Fallback(ascii) {
    function rr(n, x) { return (x >>> n) | (x << (32 - n)); }
    var mathPow = Math.pow, maxWord = mathPow(2, 32), result = '', words = [], i, j;
    var asciiBitLength = ascii.length * 8;
    var hash = sha256Fallback.h = sha256Fallback.h || [], k = sha256Fallback.k = sha256Fallback.k || [];
    var primeCounter = k.length, isComposite = {};
    for (var candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += '\x80';
    while (ascii.length % 64 - 56) ascii += '\x00';
    for (i = 0; i < ascii.length; i++) {
      j = ascii.charCodeAt(i);
      if (j >> 8) return '';
      words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words.length] = ((asciiBitLength / maxWord) | 0);
    words[words.length] = (asciiBitLength);
    for (j = 0; j < words.length;) {
      var w = words.slice(j, j += 16), oldHash = hash;
      hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2];
        var a = hash[0], e = hash[4];
        var temp1 = hash[7]
          + (rr(6, e) ^ rr(11, e) ^ rr(25, e))
          + ((e & hash[5]) ^ ((~e) & hash[6]))
          + k[i]
          + (w[i] = (i < 16) ? w[i] : (
            w[i - 16]
            + (rr(7, w15) ^ rr(18, w15) ^ (w15 >>> 3))
            + w[i - 7]
            + (rr(17, w2) ^ rr(19, w2) ^ (w2 >>> 10))
          ) | 0);
        var temp2 = (rr(2, a) ^ rr(13, a) ^ rr(22, a))
          + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (i = 0; i < 8; i++) for (j = 3; j + 1; j--) {
      var b = (hash[i] >> (j * 8)) & 255;
      result += ((b < 16) ? 0 : '') + b.toString(16);
    }
    return result;
  }
  // The fallback hashes bytes as latin-1; encode UTF-8 first so non-ASCII passwords match.
  var _fallback = sha256Fallback;
  sha256Fallback = function (text) {
    var utf8 = unescape(encodeURIComponent(text));
    sha256Fallback.h = _fallback.h; sha256Fallback.k = _fallback.k;
    var out = _fallback(utf8);
    return out;
  };

  function unlock() {
    root.classList.remove('gate-locked');
    var o = document.getElementById('gate-overlay');
    if (o) o.remove();
    var main = document.querySelector('main, body > header');
    if (main && main.focus) { try { main.setAttribute('tabindex', '-1'); main.focus({ preventScroll: true }); } catch (e) {} }
  }

  function lock() { forget(); location.reload(); }

  function buildOverlay() {
    if (document.getElementById('gate-overlay')) return;
    var overlay = document.createElement('div');
    overlay.id = 'gate-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'gate-title');
    overlay.innerHTML =
      '<form class="gate-card" novalidate>' +
        '<div class="gate-lock" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/></svg></div>' +
        '<h1 id="gate-title" class="gate-title"></h1>' +
        '<p class="gate-text">This area is password protected.</p>' +
        '<label class="gate-label" for="gate-password">Password</label>' +
        '<input id="gate-password" class="gate-input" type="password" autocomplete="current-password" required aria-describedby="gate-error">' +
        '<p id="gate-error" class="gate-error" role="alert" hidden>That password didn\u2019t match. Please try again.</p>' +
        '<button class="gate-button" type="submit">Unlock</button>' +
        '<a class="gate-back" href="https://korykeadle.com/">\u2190 Back to korykeadle.com</a>' +
      '</form>';
    overlay.querySelector('.gate-title').textContent = TITLE;
    document.body.appendChild(overlay);

    var form = overlay.querySelector('form');
    var input = overlay.querySelector('#gate-password');
    var error = overlay.querySelector('#gate-error');
    input.focus();
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      sha256Hex(input.value).then(function (hex) {
        if (hex === PASSWORD_HASH) {
          remember();
          unlock();
        } else {
          error.hidden = false;
          input.setAttribute('aria-invalid', 'true');
          input.select();
        }
      });
    });
    input.addEventListener('input', function () { error.hidden = true; input.removeAttribute('aria-invalid'); });
  }

  // Hide page content immediately (before first paint) while locked.
  if (!isUnlocked()) root.classList.add('gate-locked');

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn();
  }
  ready(function () {
    if (isUnlocked()) { root.classList.remove('gate-locked'); }
    else { buildOverlay(); }
    document.addEventListener('click', function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('[data-gate-lock]') : null;
      if (t) { ev.preventDefault(); lock(); }
    });
  });

  // If another tab unlocks/locks, follow along.
  window.addEventListener('storage', function (ev) {
    if (ev.key === STORAGE_KEY) location.reload();
  });
})();
