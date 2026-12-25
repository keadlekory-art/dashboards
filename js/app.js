// Home page. Everything except Personal comes from dashboards.json.
(function () {
  'use strict';
  var PERSONAL_KEY = 'kk-personal-links';
  var state = { data: null, category: 'All', query: '', editing: false };
  var $ = function (id) { return document.getElementById(id); };

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function link(url, attrs, children) {
    var ext = true;
    try { ext = new URL(url, location.href).origin !== location.origin; } catch (e) {}
    attrs.href = url;
    if (ext) { attrs.target = '_blank'; attrs.rel = 'noopener noreferrer'; }
    return el('a', attrs, children);
  }

  // Clock
  function tick() {
    var d = new Date();
    $('clock').textContent = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    $('date').textContent = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    setTimeout(tick, 60050 - (Date.now() % 60000));
  }
  tick();

  // Screen readout: says what the pad under your finger or cursor does
  var idle = $('readout').innerHTML;
  function explain(node, name, text) {
    function show() { $('readout').replaceChildren(el('strong', { text: name }), document.createTextNode('  ' + text)); }
    function hide() { $('readout').innerHTML = idle; }
    node.addEventListener('pointerenter', show); node.addEventListener('focus', show);
    node.addEventListener('pointerleave', hide); node.addEventListener('blur', hide);
  }
  function pad(p, number) {
    var name = el('span', { 'class': 'name' }, [el('span', { text: p.name }), number ? el('kbd', { 'aria-hidden': 'true', text: String(number) }) : null]);
    var a = link(p.url, { style: '--c:' + (p.color || '#5fd6b0') }, [
      el('span', { 'class': 'row' }, [Panel.icon(p.icon), el('span', { 'class': 'led' })]), name
    ]);
    explain(a, p.name, p.description || '');
    return el('li', { 'class': 'pad' }, [a]);
  }

  // Personal links live in this browser only. The site's code is public, so they are never written to it.
  function safeUrl(u) {
    try { var x = new URL(/^[a-z][a-z0-9+.-]*:/i.test(u) ? u : 'https://' + u); return x.protocol === 'https:' && x.hostname.indexOf('.') > 0 ? x.href : null; } catch (e) { return null; }
  }
  function clean(list) {
    return (Array.isArray(list) ? list : []).map(function (p) {
      var u = p && typeof p.url === 'string' && safeUrl(p.url), n = p && String(p.name || '').trim().slice(0, 40);
      return u && n ? { name: n, url: u } : null;
    }).filter(Boolean).slice(0, 12);
  }
  function load() { try { return clean(JSON.parse(localStorage.getItem(PERSONAL_KEY))); } catch (e) { return []; } }
  function save(list) { try { localStorage.setItem(PERSONAL_KEY, JSON.stringify(list)); return true; } catch (e) { return false; } }
  function host(u) { return new URL(u).hostname.replace(/^www\./, ''); }
  function renderPersonal() {
    var list = load(), box = $('personal-pads');
    if (!list.length) state.editing = false;
    box.replaceChildren.apply(box, list.map(function (p, i) {
      var li = pad({ name: p.name, url: p.url, icon: 'lock', description: 'Opens ' + host(p.url) });
      if (state.editing) {
        var b = el('button', { type: 'button', 'class': 'remove', 'aria-label': 'Remove ' + p.name, text: 'Remove' });
        b.addEventListener('click', function () { list.splice(i, 1); save(list); renderPersonal(); });
        li.appendChild(b);
      }
      return li;
    }));
    $('personal-edit').hidden = !list.length;
    $('personal-edit').textContent = state.editing ? 'Done' : 'Edit';
    $('personal-note').textContent = list.length ? 'Saved in this browser only.' : 'Add your bank, retirement or other private links. They are saved in this browser only.';
  }
  $('personal-edit').addEventListener('click', function () { state.editing = !state.editing; renderPersonal(); });
  var addBox = $('add-dialog');
  $('personal-add').addEventListener('click', function () { $('add-form').reset(); $('add-error').hidden = true; addBox.showModal(); });
  $('add-cancel').addEventListener('click', function () { addBox.close(); });
  $('add-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var item = clean([{ name: $('add-name').value, url: $('add-url').value.trim() }])[0];
    if (!item) { $('add-error').textContent = 'Enter a name and a full web address, such as https://example.com.'; $('add-error').hidden = false; return; }
    if (!save(load().concat(item))) { $('add-error').textContent = 'This browser is blocking storage, so the link could not be saved.'; $('add-error').hidden = false; return; }
    addBox.close(); renderPersonal();
  });

  // One-tap setup: /#personal=[{"name","url"}]. The part after # never reaches the server. Always asks first.
  function offerSetup() {
    if (location.hash.indexOf('#personal=') !== 0) return;
    var list = [];
    try { list = clean(JSON.parse(decodeURIComponent(location.hash.slice(10)))); } catch (e) {}
    history.replaceState(null, '', location.pathname);
    var have = load().map(function (p) { return p.url; });
    list = list.filter(function (p) { return have.indexOf(p.url) < 0; });
    if (!list.length) return;
    var dl = $('setup-list');
    dl.replaceChildren();
    list.forEach(function (p) { dl.append(el('dt', { text: p.name }), el('dd', { text: p.url })); });
    $('setup-save').onclick = function () { save(load().concat(list)); $('setup-dialog').close(); renderPersonal(); $('personal').scrollIntoView({ block: 'center' }); };
    $('setup-cancel').onclick = function () { $('setup-dialog').close(); };
    $('setup-dialog').showModal();
  }
  function whenUnlocked(fn) {
    var root = document.documentElement;
    if (!root.classList.contains('gate-locked')) return fn();
    var mo = new MutationObserver(function () { if (!root.classList.contains('gate-locked')) { mo.disconnect(); fn(); } });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
  }
  renderPersonal();
  whenUnlocked(offerSetup);
  window.addEventListener('hashchange', function () { whenUnlocked(offerSetup); });

  // Library
  function matches(d) {
    if (state.category !== 'All' && d.category !== state.category) return false;
    var hay = [d.name, d.description, d.category, d.bot].join(' ').toLowerCase();
    return state.query.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }
  function categories() {
    var ids = (state.data.categories || []).map(function (c) { return c.id; });
    state.data.dashboards.forEach(function (d) { if (ids.indexOf(d.category) === -1) ids.push(d.category); });
    return ids;
  }
  function renderLibrary() {
    var root = $('content'), shown = 0;
    root.textContent = '';
    categories().forEach(function (cat) {
      var items = state.data.dashboards.filter(function (d) { return d.category === cat && matches(d); });
      if (!items.length) return;
      items.sort(function (a, b) { return (b.updated || '').localeCompare(a.updated || ''); });
      shown += items.length;
      var info = (state.data.categories || []).filter(function (c) { return c.id === cat; })[0];
      root.appendChild(el('section', { 'class': 'group' }, [
        el('h3', { text: cat }),
        info && info.description ? el('p', { 'class': 'group-desc', text: info.description }) : null,
        el('ul', { 'class': 'files' }, items.map(function (d) {
          return el('li', {}, [link(d.url, {}, [el('span', { 'class': 'fname', text: d.name }), el('span', { text: d.description || '' }), d.access === 'private' ? el('span', { text: 'Needs sign-in' }) : null])]);
        }))
      ]));
    });
    if (!shown) root.appendChild(el('p', { 'class': 'empty', text: 'Nothing matches. Try another word, or choose All.' }));
    $('count').textContent = shown + ' of ' + state.data.dashboards.length + ' shown';
  }
  function renderChips() {
    $('chips').replaceChildren.apply($('chips'), ['All'].concat(categories()).map(function (c) {
      var b = el('button', { 'class': 'chip', type: 'button', 'aria-pressed': String(c === state.category), text: c });
      b.addEventListener('click', function () { state.category = c; renderChips(); renderLibrary(); });
      return b;
    }));
  }

  $('year').textContent = new Date().getFullYear();
  fetch('/dashboards.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error('error ' + r.status); return r.json(); })
    .then(function (data) {
      state.data = data;
      var pads = data.pads || [];
      $('tool-pads').replaceChildren.apply($('tool-pads'), pads.map(function (p, i) { return pad(p, i < 9 ? i + 1 : 0); }));
      $('file-pads').replaceChildren.apply($('file-pads'), (data.files || []).map(function (p) { return pad(p); }));
      renderChips(); renderLibrary();
      $('search').addEventListener('input', function () { state.query = this.value.trim(); renderLibrary(); });
      document.addEventListener('keydown', function (e) {
        if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || document.documentElement.classList.contains('gate-locked')) return;
        if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
        if (e.key === '/') { e.preventDefault(); $('q').focus(); }
        else if (/^[1-9]$/.test(e.key) && pads[e.key - 1]) $('tool-pads').children[e.key - 1].firstChild.click();
      });
    })
    .catch(function (err) { $('content').appendChild(el('p', { 'class': 'empty', text: 'The dashboard list did not load (' + err.message + '). Refresh the page to try again.' })); });
})();
