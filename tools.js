/* Crypto Address Safety Tools — poisoning checker + address validator.
 * Everything runs in the visitor's browser. No request is ever sent, nothing is stored or uploaded.
 * UI strings come from window.HLA_TOOL (set in the page). MIT licensed.
 * Original author: wanyilianghua — https://www.hexlucky.com */
(function () {
  var T = window.HLA_TOOL || {}, $ = function (id) { return document.getElementById(id); };
  function X(k) { return (T.xs && T.xs[k]) || {}; }
  function R(id) { var b = $(id); return (b && b.closest('.tool') && b.closest('.tool').querySelector('.tres')) || null; }
  var B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }
  function say(el, cls, html) { if (!el) return; el.className = 'tres ' + cls; el.innerHTML = html; el.style.display = 'block'; }
  function clean(v) { return String(v || '').replace(/\s+/g, ''); }
  function kind(a) {
    if (/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(a)) return 'tron';
    if (/^0x[0-9a-fA-F]{40}$/.test(a)) return 'eth';
    return '';
  }
  function b58decode(s) {
    var n = BigInt(0);
    for (var i = 0; i < s.length; i++) { var d = B58.indexOf(s[i]); if (d < 0) return null; n = n * BigInt(58) + BigInt(d); }
    var hex = n.toString(16); if (hex.length % 2) hex = '0' + hex;
    var out = []; for (var j = 0; j < hex.length; j += 2) out.push(parseInt(hex.substr(j, 2), 16));
    for (var k = 0; k < s.length && s[k] === '1'; k++) out.unshift(0);
    return new Uint8Array(out);
  }
  function tronValid(a) {
    var b = b58decode(a);
    if (!b || b.length !== 25 || b[0] !== 0x41 || !window.crypto || !crypto.subtle) return Promise.resolve(false);
    var body = b.slice(0, 21), sum = b.slice(21);
    return crypto.subtle.digest('SHA-256', body).then(function (h1) { return crypto.subtle.digest('SHA-256', h1); }).then(function (h2) {
      h2 = new Uint8Array(h2); for (var i = 0; i < 4; i++) if (h2[i] !== sum[i]) return false; return true;
    });
  }

  /* 1) Address poisoning checker: compares only the two addresses the visitor provides. */
  var pb = $('t-poison-btn');
  if (pb) pb.onclick = function () {
    var a = clean($('t-a').value), b = clean($('t-b').value), r = R('t-poison-btn'), x = X('address-poisoning-check');
    if (!a || !b) return say(r, 'warn', esc(x.empty));
    var ka = kind(a), kb = kind(b), ci = ka === 'eth' && kb === 'eth';
    var A = ci ? a.toLowerCase() : a, Bb = ci ? b.toLowerCase() : b;
    if (A === Bb) return say(r, 'ok', esc(x.same));
    var p = 0; while (p < A.length && p < Bb.length && A[p] === Bb[p]) p++;
    var s = 0; while (s < A.length - p && s < Bb.length - p && A[A.length - 1 - s] === Bb[Bb.length - 1 - s]) s++;
    var pre = ka === 'eth' ? 2 : 1;                 /* T or 0x prefix always matches, don't count it */
    var pp = Math.max(0, p - pre);
    function mark(v, V, W) {
      var h = ''; for (var i = 0; i < v.length; i++) h += (V[i] === W[i]) ? esc(v[i]) : '<b class="tdiff">' + esc(v[i]) + '</b>'; return h;
    }
    var view = '<div class="tcmp"><code>' + mark(a, A, Bb) + '</code><code>' + mark(b, Bb, A) + '</code></div>';
    var note = (ka && kb && ka !== kb) ? '<p>' + esc(x.chain) + '</p>' : '';
    if (pp + s >= 6 && pp >= 2 && s >= 3) return say(r, 'bad', esc(fmt(x.poison, { p: pp, s: s })) + view + note);
    say(r, 'warn', esc(x.diff) + view + note);
  };

  /* 2) Address validator */
  var cb = $('t-check-btn');
  if (cb) cb.onclick = function () {
    var a = clean($('t-addr').value), r = R('t-check-btn'), x = X('address-checker');
    if (!a) return say(r, 'warn', esc(x.empty));
    if (/^T/.test(a) && a.length === 34) return tronValid(a).then(function (ok) { say(r, ok ? 'ok' : 'bad', esc(ok ? x.tron_ok : x.tron_bad)); });
    if (kind(a) === 'eth') return say(r, 'ok', esc(x.eth_ok) + (/[a-f]/.test(a.slice(2)) && /[A-F]/.test(a.slice(2)) ? '<br><small>' + esc(x.eth_note) + '</small>' : ''));
    say(r, 'bad', esc(x.bad));
  };
})();
