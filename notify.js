/* life.intelligence — central de avisos (reuniões, agenda, lembretes, plano)
   Funciona com o app aberto (aba ou app instalado). Aviso com o celular bloqueado exige push de servidor (próxima etapa). */
(function () {
  'use strict';
  var KEY_LIST = 'li_notif_list', KEY_SEEN = 'li_notif_seen', KEY_ON = 'li_notif_on';
  var T = {
    pt: { bell: 'Avisos', none: 'Nenhum aviso por enquanto.', enable: 'Ativar notificações no aparelho', on: 'Notificações ativas', blocked: 'Bloqueadas no navegador. Libere nas configurações do site.', unsupported: 'Este navegador não suporta notificações.', clear: 'Limpar',
      meet: 'Reunião em {m} min', meet0: 'Reunião agora', agenda: 'Começa em {m} min', agenda0: 'Começa agora', rem: 'Lembretes de hoje', remSub: '{n} pendente(s)', planSoon: 'Seu Pro termina em {d} dia(s)', planToday: 'Seu Pro termina hoje', planEnd: 'Seu Pro terminou', trialSoon: 'Seu teste Pro termina em {d} dia(s)', trialEnd: 'Seu teste Pro terminou', planSub: 'Veja os planos para continuar com tudo liberado.', test: 'Teste de notificação', testSub: 'Tudo certo! Você vai receber os avisos assim.' },
    en: { bell: 'Alerts', none: 'No alerts yet.', enable: 'Turn on device notifications', on: 'Notifications on', blocked: 'Blocked in the browser. Allow them in site settings.', unsupported: 'This browser does not support notifications.', clear: 'Clear',
      meet: 'Meeting in {m} min', meet0: 'Meeting now', agenda: 'Starts in {m} min', agenda0: 'Starting now', rem: 'Today\'s reminders', remSub: '{n} pending', planSoon: 'Your Pro ends in {d} day(s)', planToday: 'Your Pro ends today', planEnd: 'Your Pro has ended', trialSoon: 'Your Pro trial ends in {d} day(s)', trialEnd: 'Your Pro trial has ended', planSub: 'See the plans to keep everything unlocked.', test: 'Test notification', testSub: 'All set! This is how alerts will look.' },
    es: { bell: 'Avisos', none: 'Aún no hay avisos.', enable: 'Activar notificaciones en el dispositivo', on: 'Notificaciones activas', blocked: 'Bloqueadas en el navegador. Permítelas en los ajustes del sitio.', unsupported: 'Este navegador no admite notificaciones.', clear: 'Borrar',
      meet: 'Reunión en {m} min', meet0: 'Reunión ahora', agenda: 'Empieza en {m} min', agenda0: 'Empieza ahora', rem: 'Recordatorios de hoy', remSub: '{n} pendiente(s)', planSoon: 'Tu Pro termina en {d} día(s)', planToday: 'Tu Pro termina hoy', planEnd: 'Tu Pro terminó', trialSoon: 'Tu prueba Pro termina en {d} día(s)', trialEnd: 'Tu prueba Pro terminó', planSub: 'Mira los planes para seguir con todo desbloqueado.', test: 'Notificación de prueba', testSub: '¡Listo! Así verás los avisos.' },
    fr: { bell: 'Alertes', none: 'Aucune alerte pour le moment.', enable: 'Activer les notifications sur l\'appareil', on: 'Notifications activées', blocked: 'Bloquées dans le navigateur. Autorisez-les dans les réglages du site.', unsupported: 'Ce navigateur ne gère pas les notifications.', clear: 'Effacer',
      meet: 'Réunion dans {m} min', meet0: 'Réunion maintenant', agenda: 'Commence dans {m} min', agenda0: 'Commence maintenant', rem: 'Rappels du jour', remSub: '{n} en attente', planSoon: 'Votre Pro se termine dans {d} jour(s)', planToday: 'Votre Pro se termine aujourd\'hui', planEnd: 'Votre Pro est terminé', trialSoon: 'Votre essai Pro se termine dans {d} jour(s)', trialEnd: 'Votre essai Pro est terminé', planSub: 'Voyez les forfaits pour tout garder débloqué.', test: 'Notification de test', testSub: 'Parfait ! Voici à quoi ressembleront les alertes.' },
    it: { bell: 'Avvisi', none: 'Ancora nessun avviso.', enable: 'Attiva le notifiche sul dispositivo', on: 'Notifiche attive', blocked: 'Bloccate nel browser. Consentile nelle impostazioni del sito.', unsupported: 'Questo browser non supporta le notifiche.', clear: 'Cancella',
      meet: 'Riunione tra {m} min', meet0: 'Riunione adesso', agenda: 'Inizia tra {m} min', agenda0: 'Inizia adesso', rem: 'Promemoria di oggi', remSub: '{n} in sospeso', planSoon: 'Il tuo Pro termina tra {d} giorno/i', planToday: 'Il tuo Pro termina oggi', planEnd: 'Il tuo Pro è terminato', trialSoon: 'La tua prova Pro termina tra {d} giorno/i', trialEnd: 'La tua prova Pro è terminata', planSub: 'Guarda i piani per mantenere tutto sbloccato.', test: 'Notifica di prova', testSub: 'Fatto! Gli avvisi appariranno così.' }
  };
  function L() { var l = (window.LI18N && window.LI18N.get && window.LI18N.get()) || 'pt'; return T[l] || T.pt; }
  function f(s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o && o[k] != null ? o[k] : ''; }); }
  function jget(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function jset(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function pad(n) { return String(n).padStart(2, '0'); }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function mins(t) { var p = String(t || '').split(':'); return (+p[0]) * 60 + (+p[1] || 0); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ───────── entrega ───────── */
  function systemNotify(title, body, tag) {
    if (!('Notification' in window) || Notification.permission !== 'granted' || !jget(KEY_ON, true)) return;
    var opts = { body: body || '', tag: tag, icon: 'icon-192.png', badge: 'icon-192.png' };
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
        navigator.serviceWorker.getRegistration().then(function (r) { if (r && r.showNotification) r.showNotification(title, opts); else new Notification(title, opts); }).catch(function () { try { new Notification(title, opts); } catch (e) {} });
      } else new Notification(title, opts);
    } catch (e) {}
  }
  function push(id, icon, title, sub) {
    var seen = jget(KEY_SEEN, {}); if (seen[id]) return; seen[id] = Date.now();
    var cut = Date.now() - 3 * 864e5; Object.keys(seen).forEach(function (k) { if (seen[k] < cut) delete seen[k]; });
    jset(KEY_SEEN, seen);
    var list = jget(KEY_LIST, []); list.unshift({ id: id, i: icon, t: title, s: sub || '', at: Date.now(), r: 0 }); jset(KEY_LIST, list.slice(0, 40));
    if (typeof window.showToast === 'function') { try { window.showToast({ icon: icon, label: L().bell, title: title, sub: sub || '', dur: 6000 }); } catch (e) {} }
    systemNotify(title, sub, id);
    badge(); if (open) panel();
  }

  /* ───────── regras ───────── */
  function check() {
    var S = window.S; if (!S) return;
    var now = new Date(), nm = now.getHours() * 60 + now.getMinutes(), hoje = ymd(now), tx = L();
    // reuniões: 30 min antes e na hora
    (S.reunioes || []).forEach(function (r) {
      if (r.data !== hoje || !r.hora) return;
      var d = mins(r.hora) - nm;
      if (d <= 30 && d > 0) push('m30-' + r.id + '-' + hoje, '📅', f(tx.meet, { m: d }) + ' · ' + r.titulo, r.local || '');
      else if (d <= 0 && d > -5) push('m0-' + r.id + '-' + hoje, '📅', tx.meet0 + ' · ' + r.titulo, r.local || '');
    });
    // agenda: 10 min antes
    var ev = (S.agenda && S.agenda.eventos) || [], dow = now.getDay();
    ev.forEach(function (e) {
      if ((e.ex || []).indexOf(hoje) >= 0) return;
      var ocorre = e.r ? (hoje >= e.d && new Date(e.d + 'T12:00').getDay() === dow) : e.d === hoje;
      if (!ocorre || (e.x && e.x[hoje])) return;
      var d = mins(e.a) - nm;
      if (d <= 10 && d > 0) push('a10-' + e.id + '-' + hoje, '🗓️', f(tx.agenda, { m: d }) + ' · ' + e.t, e.a + '–' + e.b);
      else if (d <= 0 && d > -3) push('a0-' + e.id + '-' + hoje, '🗓️', tx.agenda0 + ' · ' + e.t, e.a + '–' + e.b);
    });
    // lembretes de hoje: uma vez, depois das 8h
    if (nm >= 8 * 60) {
      var pend = (S.lembretes || []).filter(function (l) { return !l.feito && l.data === hoje; });
      if (pend.length) push('rem-' + hoje, '⏰', tx.rem, f(tx.remSub, { n: pend.length }) + ' · ' + pend.slice(0, 2).map(function (l) { return l.text; }).join(', '));
    }
    // plano
    var p = window.liPlano && window.liPlano();
    if (p) {
      var dd;
      if (p.ate > Date.now()) { dd = Math.ceil((p.ate - Date.now()) / 864e5); if (dd <= 3) push('plan-' + hoje, '⭐', dd <= 1 ? tx.planToday : f(tx.planSoon, { d: dd }), tx.planSub); }
      else if (p.trial > 0) { if (p.trial <= 2) push('trial-' + hoje, '⭐', f(tx.trialSoon, { d: p.trial }), tx.planSub); }
      else if (p.expirou) push((p.tipo ? 'end-plan' : 'end-trial'), '⭐', p.tipo ? tx.planEnd : tx.trialEnd, tx.planSub);
    }
  }

  /* ───────── interface ───────── */
  var open = false;
  function ui() {
    if (document.getElementById('liBell')) return;
    var st = document.createElement('style');
    st.textContent = '#liBell{position:fixed;right:12px;bottom:12px;z-index:9991;width:46px;height:46px;border-radius:50%;border:1px solid var(--border,rgba(255,255,255,.1));background:var(--surface,#0e0e0e);color:var(--text,#f2f2ee);font-size:1.1rem;cursor:pointer;display:grid;place-items:center}' +
      '#liBell .n{position:absolute;top:-3px;right:-3px;min-width:18px;height:18px;border-radius:9px;background:var(--accent,#ff5a1f);color:#fff;font-family:var(--mono,monospace);font-size:.62rem;display:none;place-items:center;padding:0 4px}' +
      '#liPanel{position:fixed;right:12px;bottom:66px;z-index:9992;width:min(360px,calc(100vw - 24px));max-height:60vh;overflow:auto;background:var(--surface,#0e0e0e);border:1px solid var(--border,rgba(255,255,255,.1));border-radius:14px;display:none;padding:12px}' +
      '#liPanel.open{display:block}#liPanel h4{font-family:var(--mono,monospace);font-size:.68rem;text-transform:uppercase;letter-spacing:.1em;color:var(--muted,#80807b);font-weight:500;display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}' +
      '#liPanel h4 button{background:none;border:none;color:var(--muted,#80807b);cursor:pointer;font-family:inherit;font-size:inherit;text-transform:inherit}' +
      '.li-n{display:flex;gap:10px;padding:10px 0;border-top:1px solid var(--border,rgba(255,255,255,.1));font-size:.84rem}.li-n b{display:block;font-weight:600}.li-n small{color:var(--muted,#80807b);font-size:.72rem}.li-n.new b::after{content:" •";color:var(--accent,#ff5a1f)}' +
      '.li-perm{font-size:.74rem;color:var(--muted,#80807b);margin:8px 0}.li-perm button{margin-top:6px;width:100%;padding:10px;border-radius:10px;border:1px solid var(--border,rgba(255,255,255,.1));background:var(--text,#f2f2ee);color:#0a0a0a;font-family:inherit;font-weight:600;cursor:pointer}' +
      '@media(max-width:600px){#liBell{bottom:72px}#liPanel{bottom:126px}}';
    document.head.appendChild(st);
    var b = document.createElement('button'); b.id = 'liBell'; b.setAttribute('aria-label', 'Alerts'); b.setAttribute('data-notr', ''); b.innerHTML = '🔔<span class="n"></span>';
    var p = document.createElement('div'); p.id = 'liPanel'; p.setAttribute('data-notr', '');
    document.body.appendChild(b); document.body.appendChild(p);
    b.addEventListener('click', function () { open = !open; p.classList.toggle('open', open); if (open) { panel(); markRead(); } });
    document.addEventListener('click', function (e) { if (open && !e.target.closest('#liPanel') && !e.target.closest('#liBell')) { open = false; p.classList.remove('open'); } });
  }
  function badge() {
    var n = jget(KEY_LIST, []).filter(function (x) { return !x.r; }).length, el = document.querySelector('#liBell .n');
    if (el) { el.textContent = n > 9 ? '9+' : n; el.style.display = n ? 'grid' : 'none'; }
  }
  function markRead() { var l = jget(KEY_LIST, []); l.forEach(function (x) { x.r = 1; }); jset(KEY_LIST, l); setTimeout(badge, 0); }
  function ago(t) { var m = Math.round((Date.now() - t) / 60000); if (m < 1) return '•'; if (m < 60) return m + ' min'; if (m < 1440) return Math.round(m / 60) + ' h'; return Math.round(m / 1440) + ' d'; }
  function panel() {
    var p = document.getElementById('liPanel'); if (!p) return; var tx = L(), list = jget(KEY_LIST, []);
    var perm = '';
    if (!('Notification' in window)) perm = '<div class="li-perm">' + tx.unsupported + '</div>';
    else if (Notification.permission === 'granted') perm = '<div class="li-perm">✓ ' + tx.on + '</div>';
    else if (Notification.permission === 'denied') perm = '<div class="li-perm">' + tx.blocked + '</div>';
    else perm = '<div class="li-perm"><button onclick="LINotif.enable()">🔔 ' + tx.enable + '</button></div>';
    p.innerHTML = '<h4><span>' + tx.bell + '</span><button onclick="LINotif.clear()">' + tx.clear + '</button></h4>' + perm +
      (list.length ? list.map(function (x) { return '<div class="li-n ' + (x.r ? '' : 'new') + '"><span>' + x.i + '</span><div><b>' + esc(x.t) + '</b><small>' + esc(x.s) + ' · ' + ago(x.at) + '</small></div></div>'; }).join('') : '<div class="li-perm">' + tx.none + '</div>');
  }
  window.LINotif = {
    enable: function () {
      if (!('Notification' in window)) return panel();
      Notification.requestPermission().then(function (r) {
        if (r === 'granted') { jset(KEY_ON, true); systemNotify(L().test, L().testSub, 'li-test'); }
        panel();
      });
    },
    clear: function () { jset(KEY_LIST, []); badge(); panel(); },
    check: check
  };

  function init() { ui(); badge(); setTimeout(check, 2500); setInterval(check, 30000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
