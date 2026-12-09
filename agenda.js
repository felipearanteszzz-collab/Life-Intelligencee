/* life.intelligence — Agenda (blocos de tempo, estilo Notion + Google Agenda)
   Views: Semana · Hoje · Quadro. Dados em S.agenda (sincroniza pelo mesmo documento do usuário). */
(function () {
  'use strict';
  var HS = 5, HE = 24, HH = 44;            // grade de 05:00 a 24:00, 44px por hora
  var CATS = {
    escola: ['Escola', '#8aa4d6'], estudo: ['Estudo', '#c9b27c'], treino: ['Treino', '#ff5a1f'],
    foco: ['Foco', '#e8e8e4'], lazer: ['Lazer', '#8fbf9f'], sono: ['Sono', '#7c80a0'],
    social: ['Social', '#c98ab0'], outro: ['Outro', '#8a8a84']
  };
  var DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  var V = { view: 'semana', anchor: new Date(), edit: null, timer: null };
  var norm = new WeakSet();

  function S() { return window.S; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function A() {
    var s = S(); if (!s) return null;
    var a = s.agenda = s.agenda || {};
    if (!norm.has(a)) { a.eventos = (a.eventos || []).slice(); a.tarefas = (a.tarefas || []).slice(); a.foco = Object.assign({}, a.foco); norm.add(a); }
    return a;
  }
  function save() { if (typeof window.save === 'function') window.save(); }
  function toast(o) { if (typeof window.showToast === 'function') window.showToast(o); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function pd(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addD(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function mon(d) { var x = new Date(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); x.setHours(0, 0, 0, 0); return x; }
  function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function hm(m) { return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
  function nDays() { return window.innerWidth < 760 ? 3 : 7; }
  function uid() { return Date.now() + Math.floor(Math.random() * 1000); }

  function ocorre(e, dia) {                 // evento ocorre neste dia (string ymd)?
    if ((e.ex || []).indexOf(dia) >= 0) return false;
    if (!e.r) return e.d === dia;
    return dia >= e.d && pd(dia).getDay() === pd(e.d).getDay();
  }
  function doDia(dia) {
    var a = A(); if (!a) return [];
    return a.eventos.filter(function (e) { return ocorre(e, dia); }).sort(function (x, y) { return mins(x.a) - mins(y.a); });
  }

  /* ───────── estilo ───────── */
  var css = '' +
    '.ag-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:16px}' +
    '.ag-seg{display:inline-flex;border:1px solid var(--border);border-radius:10px;overflow:hidden}' +
    '.ag-seg button{background:none;border:none;color:var(--muted);font-family:var(--mono);font-size:.7rem;text-transform:uppercase;letter-spacing:.08em;padding:9px 14px;cursor:pointer}' +
    '.ag-seg button.on{background:var(--text);color:#0a0a0a;font-weight:600}' +
    '.ag-nav{display:flex;gap:6px;align-items:center}' +
    '.ag-nav .btn{padding:8px 12px}' +
    '.ag-range{font-family:var(--mono);font-size:.75rem;color:var(--muted);min-width:120px;text-align:center}' +
    '.ag-cal{border:1px solid var(--border);border-radius:14px;overflow:hidden;background:var(--surface)}' +
    '.ag-head{display:grid;border-bottom:1px solid var(--border)}' +
    '.ag-head div{padding:10px 4px;text-align:center;font-family:var(--mono);font-size:.68rem;text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}' +
    '.ag-head div b{display:block;font-size:1.1rem;color:var(--text);font-weight:500;letter-spacing:-.03em;margin-top:2px}' +
    '.ag-head div.hoje b{color:var(--accent)}' +
    '.ag-body{display:grid;position:relative;max-height:68vh;overflow-y:auto}' +
    '.ag-hours{position:relative}' +
    '.ag-hours span{position:absolute;right:6px;font-family:var(--mono);font-size:.6rem;color:var(--muted);transform:translateY(-50%)}' +
    '.ag-col{position:relative;border-left:1px solid var(--border);cursor:crosshair;' +
    'background-image:linear-gradient(var(--border) 1px,transparent 1px);background-size:100% ' + HH + 'px}' +
    '.ag-col.hoje{background-color:rgba(255,255,255,.02)}' +
    '.ag-ev{position:absolute;border-radius:6px;padding:4px 6px;font-size:.72rem;line-height:1.25;overflow:hidden;cursor:pointer;border-left:3px solid;box-sizing:border-box}' +
    '.ag-ev b{display:block;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.ag-ev small{font-family:var(--mono);font-size:.6rem;opacity:.7}' +
    '.ag-ev.done{opacity:.45}.ag-ev.done b{text-decoration:line-through}' +
    '.ag-now{position:absolute;left:0;right:0;height:0;border-top:1px solid var(--accent);z-index:3;pointer-events:none}' +
    '.ag-now::before{content:"";position:absolute;left:-3px;top:-4px;width:7px;height:7px;border-radius:50%;background:var(--accent)}' +
    '.ag-bal{margin-top:18px}' +
    '.ag-balbar{display:flex;height:8px;border-radius:4px;overflow:hidden;background:var(--border);margin:10px 0}' +
    '.ag-bal-leg{display:flex;flex-wrap:wrap;gap:6px 14px;font-family:var(--mono);font-size:.66rem;color:var(--muted)}' +
    '.ag-bal-leg i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:6px}' +
    '.ag-hoje{display:grid;gap:8px}' +
    '.ag-item{display:flex;gap:12px;align-items:center;padding:14px;border:1px solid var(--border);border-radius:12px;background:var(--surface);border-left:3px solid}' +
    '.ag-item .t{font-family:var(--mono);font-size:.72rem;color:var(--muted);min-width:96px}' +
    '.ag-item .n{flex:1;font-size:.95rem}' +
    '.ag-item.done .n{text-decoration:line-through;color:var(--muted)}' +
    '.ag-item.agora{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent) inset}' +
    '.ag-item .btn{padding:7px 11px;font-size:.72rem}' +
    '.ag-chk{width:22px;height:22px;border:1px solid var(--muted);border-radius:6px;background:none;cursor:pointer;color:transparent;display:grid;place-items:center;padding:0;font-size:.75rem;flex-shrink:0}' +
    '.ag-item.done .ag-chk{background:var(--text);border-color:var(--text);color:#000}' +
    '.ag-board{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}' +
    '.ag-colb{border:1px solid var(--border);border-radius:14px;padding:12px;background:var(--surface);min-height:220px}' +
    '.ag-colb h4{font-family:var(--mono);font-size:.68rem;text-transform:uppercase;letter-spacing:.1em;color:var(--muted);font-weight:500;margin-bottom:10px;display:flex;justify-content:space-between}' +
    '.ag-card{border:1px solid var(--border);border-radius:10px;padding:10px 12px;margin-bottom:8px;background:var(--bg);font-size:.88rem;cursor:grab;display:flex;gap:8px;align-items:center;border-left:3px solid}' +
    '.ag-card span{flex:1}' +
    '.ag-card button{background:none;border:none;color:var(--muted);cursor:pointer;font-size:.85rem;padding:2px 4px}' +
    '.ag-card.done span{text-decoration:line-through;color:var(--muted)}' +
    '.ag-colb input{width:100%;padding:9px 10px;font-size:.84rem;margin-top:4px}' +
    '.ag-colb.over{border-color:var(--text)}' +
    '.ag-chips{display:flex;flex-wrap:wrap;gap:6px}' +
    '.ag-chip{font-family:var(--mono);font-size:.68rem;padding:6px 10px;border:1px solid var(--border);border-radius:999px;cursor:pointer;background:none;color:var(--muted)}' +
    '.ag-chip.on{color:#0a0a0a;border-color:transparent}' +
    '.ag-row2{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}' +
    '#agModal{z-index:10002}' +
    '#agFoco{position:fixed;inset:0;z-index:10003;background:var(--bg);display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center;padding:24px}' +
    '#agFoco.open{display:flex}' +
    '#agFoco .tm{font-family:var(--mono);font-size:clamp(3.4rem,16vw,7rem);font-weight:500;letter-spacing:-.06em;line-height:1}' +
    '#agFoco .tt{font-family:var(--mono);font-size:.72rem;text-transform:uppercase;letter-spacing:.14em;color:var(--muted)}' +
    '#agFoco h2{font-size:1.4rem;font-weight:600;letter-spacing:-.03em}' +
    '@media(max-width:700px){.ag-board{grid-template-columns:1fr}.ag-item .t{min-width:78px}.ag-body{max-height:62vh}}';
  function injectCss() { if (document.getElementById('agCss')) return; var s = document.createElement('style'); s.id = 'agCss'; s.textContent = css; document.head.appendChild(s); }

  /* ───────── render principal ───────── */
  function render() {
    var root = document.getElementById('page-agenda'); if (!root || !A()) return;
    injectCss();
    var h = '<div class="section-hdr"><h2>Agenda</h2></div><div class="ag-bar"><div class="ag-seg">' +
      ['semana', 'hoje', 'quadro'].map(function (v) { return '<button class="' + (V.view === v ? 'on' : '') + '" onclick="AG.view(\'' + v + '\')">' + ({ semana: 'Semana', hoje: 'Hoje', quadro: 'Quadro' })[v] + '</button>'; }).join('') + '</div>';
    if (V.view === 'semana') {
      var n = nDays(), st = n === 7 ? mon(V.anchor) : new Date(V.anchor.getFullYear(), V.anchor.getMonth(), V.anchor.getDate());
      V.start = st;
      h += '<div class="ag-nav"><button class="btn btn-ghost" onclick="AG.nav(-1)">‹</button><span class="ag-range">' + pd(ymd(st)).getDate() + ' ' + ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'][st.getMonth()] + ' – ' + addD(st, n - 1).getDate() + '</span><button class="btn btn-ghost" onclick="AG.nav(1)">›</button><button class="btn btn-ghost" onclick="AG.hojeBtn()">Hoje</button></div>';
    }
    h += '<div class="ag-nav"><button class="btn btn-ghost" onclick="AG.modelo()">Modelos</button><button class="btn" onclick="AG.novo()">+ Bloco</button></div></div>';
    h += V.view === 'semana' ? semana() : V.view === 'hoje' ? hoje() : quadro();
    root.innerHTML = h;
    if (V.view === 'semana') {
      var body = root.querySelector('.ag-body');
      if (body && !V.scrolled) { body.scrollTop = (new Date().getHours() - HS - 1) * HH; V.scrolled = true; }
      bindCols(root);
    }
    if (V.view === 'quadro') bindBoard(root);
  }

  function semana() {
    var n = nDays(), st = V.start, hoje = ymd(new Date()), cols = '44px repeat(' + n + ',1fr)', hh = (HE - HS) * HH, i, d, k;
    var head = '<div class="ag-head" style="grid-template-columns:' + cols + '"><div></div>';
    for (i = 0; i < n; i++) { d = addD(st, i); head += '<div class="' + (ymd(d) === hoje ? 'hoje' : '') + '">' + DIAS[d.getDay()] + '<b>' + d.getDate() + '</b></div>'; }
    head += '</div>';
    var hrs = '<div class="ag-hours" style="height:' + hh + 'px">';
    for (k = HS; k < HE; k++) hrs += '<span style="top:' + (k - HS) * HH + 'px">' + (k === HS ? '' : pad(k) + 'h') + '</span>';
    hrs += '</div>';
    var body = '<div class="ag-body" style="grid-template-columns:' + cols + '">' + hrs, tot = {};
    for (i = 0; i < n; i++) {
      d = addD(st, i); var dia = ymd(d), evs = doDia(dia), lanes = [], cl = 0;
      evs.forEach(function (e) { var a = mins(e.a), b = mins(e.b); if (CATS[e.c]) tot[e.c] = (tot[e.c] || 0) + Math.max(0, b - a); });
      // posicionamento simples de eventos sobrepostos
      var pos = [], end = -1, grupo = [];
      function fecha() { var mx = 0; grupo.forEach(function (g) { mx = Math.max(mx, g.l + 1); }); grupo.forEach(function (g) { g.n = mx; pos.push(g); }); grupo = []; }
      evs.forEach(function (e) {
        var a = mins(e.a), b = mins(e.b);
        if (a >= end && grupo.length) { fecha(); lanes = []; }
        var l = 0; while (lanes[l] !== undefined && lanes[l] > a) l++;
        lanes[l] = b; end = Math.max(end, b); grupo.push({ e: e, l: l });
      });
      if (grupo.length) fecha();
      body += '<div class="ag-col ' + (dia === hoje ? 'hoje' : '') + '" data-dia="' + dia + '" style="height:' + hh + 'px">';
      pos.forEach(function (g) {
        var e = g.e, a = mins(e.a), b = Math.max(mins(e.b), a + 20), cor = (CATS[e.c] || CATS.outro)[1], feito = e.x && e.x[dia];
        body += '<div class="ag-ev ' + (feito ? 'done' : '') + '" data-id="' + e.id + '" data-dia="' + dia + '" style="top:' + ((a - HS * 60) / 60 * HH) + 'px;height:' + ((b - a) / 60 * HH - 2) + 'px;left:calc(' + (g.l / g.n * 100) + '% + 2px);width:calc(' + (100 / g.n) + '% - 4px);background:' + cor + '26;border-color:' + cor + '"><b>' + esc(e.t) + '</b><small>' + e.a + '–' + e.b + (e.r ? ' ↻' : '') + '</small></div>';
      });
      if (dia === hoje) { var now = new Date(), nm = now.getHours() * 60 + now.getMinutes(); if (nm >= HS * 60 && nm < HE * 60) body += '<div class="ag-now" style="top:' + ((nm - HS * 60) / 60 * HH) + 'px"></div>'; }
      body += '</div>';
    }
    body += '</div>';
    // equilíbrio da semana
    var sum = 0; Object.keys(tot).forEach(function (c) { sum += tot[c]; });
    var bal = '<div class="card ag-bal"><div class="card-title">Equilíbrio · período visível</div>';
    if (!sum) bal += '<div class="evo-msg" style="margin-top:8px">Crie blocos para ver como seu tempo está distribuído.</div>';
    else {
      bal += '<div class="ag-balbar">' + Object.keys(tot).map(function (c) { return '<div style="width:' + (tot[c] / sum * 100) + '%;background:' + CATS[c][1] + '"></div>'; }).join('') + '</div><div class="ag-bal-leg">' +
        Object.keys(tot).sort(function (x, y) { return tot[y] - tot[x]; }).map(function (c) { return '<span><i style="background:' + CATS[c][1] + '"></i>' + CATS[c][0] + ' ' + (tot[c] / 60).toFixed(1).replace('.', ',') + 'h</span>'; }).join('') + '</div>' +
        '<div class="evo-msg" style="margin-top:10px">' + dica(tot, sum) + '</div>';
    }
    bal += '</div>';
    return '<div class="ag-cal">' + head + body + '</div>' + bal;
  }
  function dica(t, sum) {
    var dias = nDays(), sono = (t.sono || 0) / dias / 60, estudo = ((t.estudo || 0) + (t.foco || 0)) / 60, lazer = (t.lazer || 0) / 60;
    if (dias === 7 && sono > 0 && sono < 7) return 'Você planejou pouco sono (' + sono.toFixed(1).replace('.', ',') + 'h por dia). Dormir bem rende mais que estudar até tarde.';
    if (!t.treino) return 'Nenhum treino na agenda. Que tal um bloco de 30 minutos?';
    if (!lazer) return 'Sem lazer planejado. Descansar também faz parte da evolução.';
    if (estudo < 1) return 'Pouco tempo de estudo ou foco planejado. Reserve um bloco fixo por dia.';
    return 'Distribuição equilibrada. Mantenha e ajuste conforme a semana pedir.';
  }
  function bindCols(root) {
    root.querySelectorAll('.ag-col').forEach(function (c) {
      c.addEventListener('click', function (ev) {
        if (ev.target.closest('.ag-ev')) return;
        var y = ev.clientY - c.getBoundingClientRect().top, m = Math.round((y / HH * 60 + HS * 60) / 30) * 30;
        AG.novo(c.getAttribute('data-dia'), hm(Math.min(m, 23 * 60)));
      });
    });
    root.querySelectorAll('.ag-ev').forEach(function (e) {
      e.addEventListener('click', function () { AG.abrir(+e.getAttribute('data-id'), e.getAttribute('data-dia')); });
    });
  }

  /* ───────── Hoje ───────── */
  function hoje() {
    var dia = ymd(new Date()), evs = doDia(dia), now = new Date(), nm = now.getHours() * 60 + now.getMinutes(), a = A();
    var feitos = evs.filter(function (e) { return e.x && e.x[dia]; }).length;
    var foco = (a.foco && a.foco[dia]) || 0;
    var h = '<div class="card" style="margin-bottom:16px"><div class="card-title">' + DIAS[now.getDay()] + ', ' + now.getDate() + ' · hoje</div><div style="display:flex;gap:28px;margin-top:10px;flex-wrap:wrap"><div><div class="evo-num" style="font-size:2rem">' + feitos + '<span class="evo-of">/' + evs.length + '</span></div><div class="evo-msg">blocos feitos</div></div><div><div class="evo-num" style="font-size:2rem">' + foco + '<span class="evo-of">min</span></div><div class="evo-msg">de foco</div></div></div></div>';
    if (!evs.length) return h + '<div class="empty" style="padding:30px 0;text-align:center">Nada planejado para hoje. Toque em "+ Bloco" ou aplique um modelo.</div>';
    h += '<div class="ag-hoje">';
    evs.forEach(function (e) {
      var feito = e.x && e.x[dia], agora = mins(e.a) <= nm && nm < mins(e.b), cor = (CATS[e.c] || CATS.outro)[1];
      h += '<div class="ag-item ' + (feito ? 'done' : '') + (agora ? ' agora' : '') + '" style="border-left-color:' + cor + '"><button class="ag-chk" onclick="AG.toggle(' + e.id + ',\'' + dia + '\')">✓</button><span class="t">' + e.a + '–' + e.b + '</span><span class="n">' + esc(e.t) + '</span><button class="btn btn-ghost" onclick="AG.foco(' + e.id + ',\'' + dia + '\')">Foco</button></div>';
    });
    return h + '</div>';
  }

  /* ───────── Quadro (estilo Notion) ───────── */
  var COLS = [['todo', 'A fazer'], ['doing', 'Fazendo'], ['done', 'Feito']];
  function quadro() {
    var a = A(), h = '<div class="ag-board">';
    COLS.forEach(function (c, ci) {
      var its = a.tarefas.filter(function (t) { return t.s === c[0]; });
      h += '<div class="ag-colb" data-s="' + c[0] + '"><h4><span>' + c[1] + '</span><span>' + its.length + '</span></h4>' +
        its.map(function (t) {
          return '<div class="ag-card ' + (t.s === 'done' ? 'done' : '') + '" draggable="true" data-id="' + t.id + '" style="border-left-color:' + (CATS[t.c] || CATS.outro)[1] + '">' +
            (ci > 0 ? '<button onclick="AG.mover(' + t.id + ',-1)">◀</button>' : '') + '<span>' + esc(t.t) + '</span>' +
            (ci < 2 ? '<button onclick="AG.mover(' + t.id + ',1)">▶</button>' : '') + '<button onclick="AG.delTarefa(' + t.id + ')">✕</button></div>';
        }).join('') +
        '<input type="text" maxlength="80" placeholder="+ Nova tarefa" onkeydown="if(event.key===\'Enter\')AG.addTarefa(this,\'' + c[0] + '\')"></div>';
    });
    return h + '</div><div class="evo-msg" style="margin-top:12px">Arraste os cartões entre as colunas (ou use as setas no celular).</div>';
  }
  function bindBoard(root) {
    var drag = null;
    root.querySelectorAll('.ag-card').forEach(function (c) {
      c.addEventListener('dragstart', function () { drag = +c.getAttribute('data-id'); });
    });
    root.querySelectorAll('.ag-colb').forEach(function (col) {
      col.addEventListener('dragover', function (e) { e.preventDefault(); col.classList.add('over'); });
      col.addEventListener('dragleave', function () { col.classList.remove('over'); });
      col.addEventListener('drop', function (e) {
        e.preventDefault(); col.classList.remove('over');
        var t = A().tarefas.find(function (x) { return x.id === drag; });
        if (t) { t.s = col.getAttribute('data-s'); save(); render(); }
      });
    });
  }

  /* ───────── modal de bloco ───────── */
  function ensureModal() {
    if (document.getElementById('agModal')) return;
    var m = document.createElement('div'); m.className = 'modal-overlay'; m.id = 'agModal';
    m.innerHTML = '<div class="modal"><div class="modal-title" id="agMT">Novo bloco</div>' +
      '<div class="field"><label>O que você vai fazer?</label><input type="text" id="agT" maxlength="60" placeholder="Ex: Estudar matemática" style="width:100%;padding:12px"></div>' +
      '<div class="field"><label>Categoria</label><div class="ag-chips" id="agC"></div></div>' +
      '<div class="ag-row2"><div class="field"><label>Dia</label><input type="date" id="agD" style="width:100%;padding:10px"></div><div class="field"><label>Início</label><input type="time" id="agA" style="width:100%;padding:10px"></div><div class="field"><label>Fim</label><input type="time" id="agB" style="width:100%;padding:10px"></div></div>' +
      '<div class="field"><label style="display:flex;gap:8px;align-items:center;margin:0"><input type="checkbox" id="agR" style="width:auto"> Repetir toda semana neste dia</label></div>' +
      '<div class="modal-footer" style="flex-wrap:wrap;gap:8px"><button class="btn btn-ghost" id="agDel" style="display:none" onclick="AG.apagar()">Excluir</button><button class="btn btn-ghost" id="agDel1" style="display:none" onclick="AG.apagar(true)">Só este dia</button><button class="btn btn-ghost" onclick="AG.fechar()">Cancelar</button><button class="btn" onclick="AG.salvar()">Salvar</button></div></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) { if (e.target === m) AG.fechar(); });
    var f = document.createElement('div'); f.id = 'agFoco'; document.body.appendChild(f);
  }
  function chips(sel) {
    document.getElementById('agC').innerHTML = Object.keys(CATS).map(function (k) {
      return '<button type="button" class="ag-chip ' + (k === sel ? 'on' : '') + '" data-c="' + k + '" style="' + (k === sel ? 'background:' + CATS[k][1] : '') + '" onclick="AG.cat(\'' + k + '\')">' + CATS[k][0] + '</button>';
    }).join('');
    V.cat = sel;
  }

  /* ───────── API pública (usada pelos onclick) ───────── */
  var AG = window.AG = {
    render: render,
    view: function (v) { V.view = v; V.scrolled = false; render(); },
    nav: function (dir) { V.anchor = addD(V.start || V.anchor, dir * nDays()); render(); },
    hojeBtn: function () { V.anchor = new Date(); V.scrolled = false; render(); },
    cat: function (k) { chips(k); },
    novo: function (dia, ini) {
      ensureModal(); V.edit = null;
      var a = ini || hm(Math.min(23 * 60, (new Date().getHours() + 1) * 60));
      document.getElementById('agMT').textContent = 'Novo bloco';
      document.getElementById('agT').value = ''; document.getElementById('agD').value = dia || ymd(new Date());
      document.getElementById('agA').value = a; document.getElementById('agB').value = hm(Math.min(24 * 60 - 1, mins(a) + 60));
      document.getElementById('agR').checked = false; document.getElementById('agDel').style.display = 'none'; document.getElementById('agDel1').style.display = 'none';
      chips('estudo'); document.getElementById('agModal').classList.add('open'); document.getElementById('agT').focus();
    },
    abrir: function (id, dia) {
      ensureModal(); var e = A().eventos.find(function (x) { return x.id === id; }); if (!e) return;
      V.edit = { id: id, dia: dia };
      document.getElementById('agMT').textContent = 'Editar bloco';
      document.getElementById('agT').value = e.t; document.getElementById('agD').value = e.d;
      document.getElementById('agA').value = e.a; document.getElementById('agB').value = e.b; document.getElementById('agR').checked = !!e.r;
      document.getElementById('agDel').style.display = ''; document.getElementById('agDel1').style.display = e.r ? '' : 'none';
      chips(e.c); document.getElementById('agModal').classList.add('open');
    },
    fechar: function () { var m = document.getElementById('agModal'); if (m) m.classList.remove('open'); },
    salvar: function () {
      var t = document.getElementById('agT').value.trim(), d = document.getElementById('agD').value, a = document.getElementById('agA').value, b = document.getElementById('agB').value;
      if (!t || !d || !a || !b) return toast({ icon: '⚠️', label: 'Faltou algo', title: 'Preencha título, dia e horários', sub: '' });
      if (mins(b) <= mins(a)) return toast({ icon: '⚠️', label: 'Horário', title: 'O fim precisa ser depois do início', sub: '' });
      var ag = A(), r = document.getElementById('agR').checked;
      if (V.edit) { var e = ag.eventos.find(function (x) { return x.id === V.edit.id; }); if (e) { e.t = t; e.c = V.cat; e.d = d; e.a = a; e.b = b; e.r = r; } }
      else ag.eventos.push({ id: uid(), t: t, c: V.cat, d: d, a: a, b: b, r: r, x: {}, ex: [] });
      save(); AG.fechar(); render();
    },
    apagar: function (soEste) {
      var ag = A(), e = ag.eventos.find(function (x) { return x.id === V.edit.id; }); if (!e) return AG.fechar();
      if (soEste) { e.ex = (e.ex || []).concat([V.edit.dia]); }
      else { if (!confirm('Excluir este bloco' + (e.r ? ' e todas as repetições' : '') + '?')) return; ag.eventos = ag.eventos.filter(function (x) { return x.id !== e.id; }); }
      save(); AG.fechar(); render();
    },
    toggle: function (id, dia) {
      var e = A().eventos.find(function (x) { return x.id === id; }); if (!e) return;
      e.x = e.x || {}; if (e.x[dia]) delete e.x[dia]; else e.x[dia] = 1; save(); render();
    },
    /* tarefas (quadro) */
    addTarefa: function (inp, s) { var v = inp.value.trim(); if (!v) return; A().tarefas.push({ id: uid(), t: v, s: s, c: 'outro' }); save(); render(); },
    mover: function (id, dir) {
      var t = A().tarefas.find(function (x) { return x.id === id; }); if (!t) return;
      var i = COLS.map(function (c) { return c[0]; }).indexOf(t.s) + dir; if (i < 0 || i > 2) return; t.s = COLS[i][0]; save(); render();
    },
    delTarefa: function (id) { var a = A(); a.tarefas = a.tarefas.filter(function (x) { return x.id !== id; }); save(); render(); },
    /* modelos de rotina */
    modelo: function () {
      var op = prompt('Escolha um modelo (digite o número):\n1 = Dia de escola (seg a sex)\n2 = Rotina de estudo (seg a sex)\n3 = Treino 3x por semana');
      var seg = [1, 2, 3, 4, 5], nome = { 1: 'Dia de escola', 2: 'Rotina de estudo', 3: 'Treino 3x' }[op]; if (!nome) return;
      var L = { 1: [['Acordar e se arrumar', 'outro', seg, '06:30', '07:15'], ['Escola', 'escola', seg, '07:30', '12:30'], ['Estudo em casa', 'estudo', seg, '15:00', '16:30'], ['Treino', 'treino', [1, 3, 5], '17:30', '18:30'], ['Lazer', 'lazer', seg, '19:30', '21:00'], ['Dormir', 'sono', [0, 1, 2, 3, 4], '22:30', '23:59']],
        2: [['Foco profundo', 'foco', seg, '14:00', '15:00'], ['Revisão', 'estudo', seg, '15:15', '16:15'], ['Leitura', 'estudo', seg, '20:00', '20:30']],
        3: [['Treino', 'treino', [1, 3, 5], '18:00', '19:00']] }[op];
      var base = mon(new Date()), ag = A();
      L.forEach(function (l) { l[2].forEach(function (dw) { ag.eventos.push({ id: uid(), t: l[0], c: l[1], d: ymd(addD(base, (dw + 6) % 7)), a: l[3], b: l[4], r: true, x: {}, ex: [] }); }); });
      save(); render(); toast({ icon: '🗓️', label: 'Modelo aplicado', title: nome, sub: 'Edite qualquer bloco clicando nele' });
    },
    /* modo foco */
    foco: function (id, dia) {
      ensureModal(); var e = A().eventos.find(function (x) { return x.id === id; }); if (!e) return;
      var dur = Math.max(5, Math.min(120, mins(e.b) - mins(e.a))), fim = Date.now() + dur * 60000, el = document.getElementById('agFoco'), ini = Date.now(), pausado = null;
      el.innerHTML = '<div class="tt">modo foco</div><h2>' + esc(e.t) + '</h2><div class="tm" id="agTm"></div><div style="display:flex;gap:10px"><button class="btn btn-ghost" id="agP">Pausar</button><button class="btn" id="agX">Encerrar</button></div>';
      el.classList.add('open');
      function tick() {
        var rest = Math.max(0, fim - Date.now()), s = Math.ceil(rest / 1000);
        document.getElementById('agTm').textContent = pad(Math.floor(s / 60)) + ':' + pad(s % 60);
        if (rest <= 0) fecha(true);
      }
      function fecha(ok) {
        clearInterval(V.timer); V.timer = null; el.classList.remove('open');
        var gasto = Math.round(((pausado ? pausado.t : Date.now()) - ini - (V.paus || 0)) / 60000), ag = A();
        ag.foco[dia] = (ag.foco[dia] || 0) + Math.max(0, gasto);
        if (ok) { e.x = e.x || {}; e.x[dia] = 1; }
        save(); render(); toast({ icon: ok ? '🔥' : '⏹️', label: ok ? 'Foco concluído' : 'Foco encerrado', title: gasto + ' min registrados', sub: ok ? 'Bloco marcado como feito' : '' });
      }
      V.paus = 0;
      document.getElementById('agP').onclick = function () {
        if (pausado) { var d = Date.now() - pausado.t; V.paus += d; fim += d; pausado = null; this.textContent = 'Pausar'; }
        else { pausado = { t: Date.now() }; this.textContent = 'Continuar'; }
      };
      document.getElementById('agX').onclick = function () { fecha(false); };
      V.timer = setInterval(function () { if (!pausado) tick(); }, 500); tick();
    }
  };
  window.renderAgenda = render;
  window.addEventListener('resize', function () { if (document.getElementById('page-agenda') && document.getElementById('page-agenda').classList.contains('active')) render(); });
  document.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('.tab'); if (t && /agenda/.test(t.getAttribute('onclick') || '')) setTimeout(function () { V.scrolled = false; render(); }, 30); });
  setInterval(function () { var p = document.getElementById('page-agenda'); if (p && p.classList.contains('active') && V.view !== 'quadro' && !document.getElementById('agModal').classList.contains('open')) render(); }, 60000);
  if (S()) render();
})();
