// 国西Monsters 軽いページ共通
// ▼ スプレッドシートのWebアプリURL（URLが変わったときだけ書きかえる）
var GAS = 'https://script.google.com/macros/s/AKfycbzWKxTzp-gFCTlm5i-hG02nMi_izvL6k5xKX6Kkl_a-sBGoyK1wJoWLtrCyrT1owAv1WA/exec';
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function toast(t) { var e = $('toast'); if (!e) return; e.textContent = t; e.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(function () { e.style.display = 'none'; }, 1800); }
function api(params) {
  var q = 'mode=api&t=' + Date.now();
  Object.keys(params).forEach(function (k) { q += '&' + k + '=' + encodeURIComponent(params[k]); });
  return fetch(GAS + '?' + q).then(function (r) { return r.json(); }).then(function (d) { if (d && d.error) throw new Error(d.error); return d; });
}
function cacheGet(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
function cacheSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
var STAFF = new URLSearchParams(location.search).get('v') === 's' || /(^|\/)(staff|staffview)\.html$/.test(location.pathname);
function nav(active) {
  var fast = { schedule: './', attend: 'attend.html', duty: 'duty.html', check: 'check.html', photo: 'photo.html', ride: 'ride.html', officer: 'officer.html', staff: 'staff.html', attendview: 'attendview.html', staffview: 'staffview.html' };
  var items = STAFF
    ? [['staff', 'スタッフ可否'], ['attendview', '出欠一覧'], ['staffview', 'スタッフ予定'], ['schedule', '予定表']]
    : [['schedule', '予定表'], ['attend', '出欠連絡'], ['attendview', '出欠一覧'], ['duty', '当番希望'], ['check', '当日出席簿'], ['photo', '写真登録'], ['ride', '配車希望'], ['officer', '係用ページ']];
  var links = items.map(function (it) {
    var href = fast[it[0]] ? fast[it[0]] + (STAFF ? '?v=s' : '') : GAS + '?mode=' + it[0] + (STAFF ? '&v=s' : '');
    return '<a' + (it[0] === active ? ' class="on"' : '') + ' href="' + href + '">' + it[1] + '</a>';
  }).join('');
  // サイドバー（左から出るメニュー）。上の横並びタブは使わない（2026-12-22）
  if (!document.getElementById('kmSideCss')) {
    var st = document.createElement('style'); st.id = 'kmSideCss';
    st.textContent = '#nav{display:none}' +
      '#kmMenuBtn{position:fixed;left:14px;top:calc(12px + env(safe-area-inset-top));z-index:70;background:linear-gradient(180deg,#fff0a6,#ffce1f 55%,#f2b800);color:#121000;border:0;border-radius:999px;padding:11px 18px;font-size:15px;font-weight:900;box-shadow:0 8px 22px rgba(0,0,0,.5);cursor:pointer;font-family:inherit}' +
      '#kmSideBg{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:71;display:none}' +
      '#kmSide{position:fixed;left:0;top:0;bottom:0;width:min(300px,82vw);background:#101010;border-right:1px solid rgba(255,206,31,.4);z-index:72;transform:translateX(-105%);transition:transform .22s;padding:calc(20px + env(safe-area-inset-top)) 18px 24px;box-sizing:border-box;overflow-y:auto}' +
      '#kmSide.open{transform:none}' +
      '#kmSide h2{color:#ffce1f;font-size:20px;margin:0 0 18px}' +
      '#kmSide a{display:block;text-decoration:none;color:#f4f1e8;font-size:19px;font-weight:700;padding:16px 14px;border-radius:14px;margin-bottom:8px;background:#1b1b1b;border:1px solid rgba(255,255,255,.1)}' +
      '#kmSide a.on{background:linear-gradient(180deg,#fff0a6,#ffce1f 55%,#f2b800);color:#121000}';
    document.head.appendChild(st);
    var btn = document.createElement('button'); btn.id = 'kmMenuBtn'; btn.type = 'button'; btn.textContent = '☰ メニュー';
    var bg = document.createElement('div'); bg.id = 'kmSideBg';
    var side = document.createElement('aside'); side.id = 'kmSide';
    side.innerHTML = '<h2>国西Monsters</h2>' + links;
    document.body.appendChild(btn); document.body.appendChild(bg); document.body.appendChild(side);
    function close() { side.classList.remove('open'); bg.style.display = 'none'; }
    btn.onclick = function () { side.classList.add('open'); bg.style.display = 'block'; };
    bg.onclick = close;
  } else {
    document.getElementById('kmSide').innerHTML = '<h2>国西Monsters</h2>' + links;
  }
}
