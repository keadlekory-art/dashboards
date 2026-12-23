// Notes. Drafts are kept in this browser; "Save to Google Drive" turns one into a Google Doc.
(function () {
  'use strict';
  // OAuth client ID (Google Cloud, "Web application"). It is public by design, not a secret.
  // While this is empty, the save button copies the note and opens a new Google Doc to paste it into.
  var CLIENT_ID = '';
  var SCOPE = 'https://www.googleapis.com/auth/drive.file'; // only files this page created
  var FOLDER = 'Dashboard Notes';
  var DOC = 'application/vnd.google-apps.document', DIR = 'application/vnd.google-apps.folder';
  var KEY = 'kk-notes';
  var $ = function (id) { return document.getElementById(id); };
  var title = $('note-title'), body = $('note-body'), saveBtn = $('note-save'), statusEl = $('note-status');
  var openId = null, token = null, tokenEnds = 0, busy = false;

  function all() { try { var l = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
  function store(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); return true; } catch (e) { return false; } }
  function find(id) { return all().filter(function (n) { return n.id === id; })[0]; }
  function put(id, changes) {
    var list = all(), n = list.filter(function (x) { return x.id === id; })[0];
    if (!n) { n = { id: id }; list.push(n); }
    Object.keys(changes).forEach(function (k) { n[k] = changes[k]; });
    return store(list);
  }
  function nameOf(n) {
    return (n.title || '').trim() || (n.body || '').trim().split('\n')[0].slice(0, 60) ||
      'Note ' + new Date(n.updated || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
  function say(text, url, bad) {
    statusEl.textContent = text;
    statusEl.classList.toggle('bad', !!bad);
    if (url) {
      var a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = 'Open it';
      statusEl.append(' ', a);
    }
  }
  function describe() {
    var n = openId && find(openId);
    if (!n) say('Notes are kept in this browser as you type.');
    else if (n.driveId && n.savedAt === n.updated) say('Saved to Google Drive.', n.url);
    else if (n.driveId) say('Changed since you last saved to Google Drive.', n.url);
    else say('Kept in this browser. Not in Google Drive yet.');
  }
  function renderList() {
    var list = all().sort(function (a, b) { return (b.updated || 0) - (a.updated || 0); });
    $('note-list').replaceChildren.apply($('note-list'), list.map(function (n) {
      var li = document.createElement('li'), b = document.createElement('button'), s = document.createElement('span');
      b.type = 'button'; b.textContent = nameOf(n);
      if (n.id === openId) b.setAttribute('aria-current', 'true');
      s.textContent = new Date(n.updated).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
        (n.driveId ? (n.savedAt === n.updated ? ', in Drive' : ', changed since saving') : ', this browser only');
      b.append(s);
      b.addEventListener('click', function () { show(n.id); });
      li.append(b);
      return li;
    }));
    $('note-empty').hidden = !!list.length;
    $('note-delete').hidden = !openId;
  }
  function show(id) {
    var n = id && find(id);
    openId = n ? id : null;
    title.value = n ? n.title || '' : ''; body.value = n ? n.body || '' : '';
    renderList(); describe();
  }
  function edited() {
    if (!openId) {
      if (!title.value.trim() && !body.value.trim()) return;
      openId = 'n' + Date.now();
    }
    var ok = put(openId, { title: title.value, body: body.value, updated: Date.now() });
    renderList();
    if (ok) { if (!busy) describe(); }
    else say('This browser is blocking storage, so save to Google Drive before you leave the page.', null, true);
  }
  title.addEventListener('input', edited);
  body.addEventListener('input', edited);
  $('note-new').addEventListener('click', function () { show(null); title.focus(); });
  $('note-delete').addEventListener('click', function () {
    var n = find(openId);
    if (!n || busy) return;
    if (!confirm('Delete "' + nameOf(n) + '" from this browser?' + (n.driveId ? ' The copy in Google Drive stays.' : ' It is not in Google Drive, so this cannot be undone.'))) return;
    store(all().filter(function (x) { return x.id !== n.id; }));
    show(null);
  });
  // Another tab changed the notes
  window.addEventListener('storage', function (e) {
    if (e.key !== KEY) return;
    if (openId && document.activeElement !== body && document.activeElement !== title) show(openId); else renderList();
  });

  // Google sign-in and Drive
  function loadGoogle() {
    var s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
    document.head.appendChild(s);
  }
  function signIn() {
    if (token && Date.now() < tokenEnds) return Promise.resolve();
    return new Promise(function (resolve, reject) {
      if (!window.google || !google.accounts) return reject(new Error('Google sign-in has not loaded. Check your connection or ad blocker, then refresh the page.'));
      google.accounts.oauth2.initTokenClient({
        client_id: CLIENT_ID, scope: SCOPE,
        callback: function (r) {
          if (r.error || !google.accounts.oauth2.hasGrantedAllScopes(r, SCOPE)) return reject(new Error('Google Drive access was not allowed.'));
          token = r.access_token; tokenEnds = Date.now() + (r.expires_in - 60) * 1000;
          resolve();
        },
        error_callback: function (e) {
          reject(new Error(e.type === 'popup_failed_to_open' ? 'The Google sign-in window was blocked. Allow pop-ups for this site and try again.' : 'Google sign-in was closed before it finished.'));
        }
      }).requestAccessToken({ prompt: '' });
    });
  }
  function api(method, path, data, type) {
    return fetch('https://www.googleapis.com' + path, {
      method: method, body: data,
      headers: Object.assign({ Authorization: 'Bearer ' + token }, data ? { 'Content-Type': type || 'application/json' } : {})
    }).then(function (r) {
      if (r.ok) return r.json();
      if (r.status === 401) token = null;
      var err = new Error(r.status === 401 ? 'Your Google sign-in ran out. Save again to sign back in.' : 'Google Drive answered with error ' + r.status + '.');
      err.status = r.status;
      throw err;
    });
  }
  function folder() {
    var q = "name='" + FOLDER + "' and mimeType='" + DIR + "' and trashed=false";
    return api('GET', '/drive/v3/files?fields=files(id)&q=' + encodeURIComponent(q)).then(function (r) {
      return r.files.length ? r.files[0].id : api('POST', '/drive/v3/files?fields=id', JSON.stringify({ name: FOLDER, mimeType: DIR })).then(function (f) { return f.id; });
    });
  }
  function upload(method, id, meta, text) {
    var cut = 'note' + Math.random().toString(36).slice(2) + Date.now();
    var data = '--' + cut + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + JSON.stringify(meta) +
      '\r\n--' + cut + '\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n' + text + '\r\n--' + cut + '--';
    return api(method, '/upload/drive/v3/files' + (id ? '/' + encodeURIComponent(id) : '') + '?uploadType=multipart&fields=id,webViewLink,modifiedTime', data, 'multipart/related; boundary=' + cut);
  }
  // 'update' the same Doc, or make a 'new' one if it is gone, or a 'copy' if it was edited in Google Docs
  function plan(n) {
    if (!n.driveId) return Promise.resolve('new');
    return api('GET', '/drive/v3/files/' + encodeURIComponent(n.driveId) + '?fields=modifiedTime,trashed').then(function (f) {
      if (f.trashed) return 'new';
      return Date.parse(f.modifiedTime) - Date.parse(n.driveTime) > 15000 ? 'copy' : 'update';
    }, function (e) { if (e.status === 404) return 'new'; throw e; });
  }
  function saveToDrive(n) {
    var how;
    busy = true; saveBtn.disabled = true; say('Saving to Google Drive…');
    return signIn().then(function () { return plan(n); }).then(function (h) {
      how = h;
      if (how === 'update') return upload('PATCH', n.driveId, { name: nameOf(n) }, n.body || '');
      return folder().then(function (dir) {
        return upload('POST', null, { name: nameOf(n) + (how === 'copy' ? ' (dashboard copy)' : ''), mimeType: DOC, parents: [dir] }, n.body || '');
      });
    }).then(function (f) {
      if (find(n.id)) put(n.id, { driveId: f.id, url: f.webViewLink, driveTime: f.modifiedTime, savedAt: n.updated });
      renderList();
      if (openId !== n.id) describe();
      else if (how === 'copy') say('The Google Doc had been edited, so this was saved as a separate copy.', f.webViewLink);
      else describe();
    }).catch(function (e) {
      say((e instanceof TypeError ? 'Could not reach Google Drive.' : e.message) + ' Your note is still in this browser.', null, true);
    }).then(function () { busy = false; saveBtn.disabled = false; });
  }
  function copyToDoc(n) {
    var copied = false, a = document.activeElement;
    body.focus(); body.select();
    try { copied = document.execCommand('copy'); } catch (e) {}
    body.setSelectionRange(body.value.length, body.value.length); if (a) a.focus();
    if (!copied) return say('This browser would not copy the note. Select the text and copy it yourself.', null, true);
    window.open('https://docs.google.com/document/create?title=' + encodeURIComponent(nameOf(n)), '_blank', 'noopener');
    say('Note copied. Paste it into the new Google Doc that just opened.');
  }
  saveBtn.addEventListener('click', function () {
    var n = openId && find(openId);
    if (!n && (title.value.trim() || body.value.trim())) n = { id: openId || 'n' + Date.now(), title: title.value, body: body.value, updated: Date.now() };
    if (busy) return;
    if (!n || !(n.body || '').trim()) { say('Write something first, then save.', null, true); body.focus(); return; }
    if (CLIENT_ID) saveToDrive(n); else copyToDoc(n);
  });

  if (CLIENT_ID) loadGoogle(); else saveBtn.textContent = 'Copy to a Google Doc';
  var latest = all().sort(function (a, b) { return (b.updated || 0) - (a.updated || 0); })[0];
  show(latest ? latest.id : null);
})();
