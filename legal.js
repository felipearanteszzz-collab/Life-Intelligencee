/* life.intelligence — textos legais (LGPD/CDC), aviso de armazenamento e acessibilidade (teclado, leitores de tela)
   Dados do responsável: preencha LEGAL abaixo quando definir (pessoa física ou CNPJ). Enquanto vazio, o app mostra "a definir". */
(function () {
  'use strict';
  var LEGAL = {
    nome: '',        // nome completo ou razão social
    documento: '',   // CNPJ (ou deixe vazio se pessoa física; o CPF não é exibido)
    cidadeUF: '',    // ex.: "São Paulo/SP"
    versao: '12/12/2026'
  };
  var CONTATO = 'pelo formulário <b>Fale conosco</b>, na aba Config do app (tipo: Dúvida ou suporte / Excluir minha conta e dados)';
  function resp() {
    var n = LEGAL.nome ? LEGAL.nome : '<i>a definir pelo titular do app, informado aqui antes do lançamento comercial</i>';
    var d = LEGAL.documento ? ' (CNPJ ' + LEGAL.documento + ')' : '';
    var c = LEGAL.cidadeUF ? ', ' + LEGAL.cidadeUF : '';
    return n + d + c;
  }

  function termos() {
    return '<div class="modal-title">Termos de Uso</div><p>Versão de ' + LEGAL.versao + '.</p>' +
      '<h3>1. O que é o app</h3><p>O Life Intelligence é uma ferramenta de organização pessoal (finanças, hábitos, rotina, agenda, treino, diário e notas). Ele não é consultoria financeira, médica, nutricional nem psicológica, e não promete resultados: o que você alcança depende das suas escolhas. Decisões sobre dinheiro, treino e saúde são suas; em caso de dúvida, procure um profissional.</p>' +
      '<h3>2. Responsável pelo serviço</h3><p>' + resp() + '. Contato: ' + CONTATO + '.</p>' +
      '<h3>3. Conta e idade</h3><p>Você é responsável pelos dados que registra e pela segurança do seu acesso. Menores de 18 anos só podem usar o app com autorização de pai, mãe ou responsável legal, que deve acompanhar o uso. Não é permitido o uso por menores de 12 anos.</p>' +
      '<h3>4. Planos e cobrança</h3><ul><li>Plano Essencial: gratuito, com limites de uso.</li><li>Plano Pro: pago, nas modalidades mensal, trimestral e anual, com acesso completo.</li><li>Todo novo cadastro recebe 7 dias de teste do Pro, sem custo e sem pedir cartão.</li><li>Valores, forma de pagamento e condições são os exibidos na aba Planos antes da compra. Você só é cobrado depois de confirmar a compra.</li><li>Cancelamento: a qualquer momento; o acesso Pro segue até o fim do período já pago.</li><li>Arrependimento e reembolso: veja a <a href="#" data-legal="modalReembolso">Política de Reembolso</a>.</li></ul>' +
      '<h3>5. Uso aceitável</h3><p>Não use o app para fins ilegais, para tentar acessar dados de outras pessoas ou para prejudicar o serviço. Contas que violem isso podem ser suspensas.</p>' +
      '<h3>6. Seu conteúdo</h3><p>Tudo o que você registra continua sendo seu. Usamos esse conteúdo apenas para operar o app, conforme a <a href="#" data-legal="modalPrivacidade">Política de Privacidade</a>.</p>' +
      '<h3>7. Propriedade intelectual</h3><p>O app, sua marca e seu código pertencem ao responsável pelo serviço. Fontes e bibliotecas de terceiros seguem as respectivas licenças.</p>' +
      '<h3>8. Disponibilidade e responsabilidade</h3><p>Trabalhamos para manter o app estável e seus dados protegidos, mas o serviço pode ter interrupções. Mantenha o backup em dia (botão Backup). Isto não limita direitos que a lei, inclusive o Código de Defesa do Consumidor, garante a você.</p>' +
      '<h3>9. Mudanças</h3><p>Podemos atualizar estes termos e os planos. Mudanças relevantes serão avisadas no app antes de valerem, e você poderá cancelar se não concordar.</p>' +
      '<h3>10. Lei e foro</h3><p>Aplica-se a lei brasileira, com foro no domicílio do consumidor.</p>' +
      '<div class="modal-footer"><button class="btn" data-close>Fechar</button></div>';
  }
  function privacidade() {
    return '<div class="modal-title">Política de Privacidade</div><p>Versão de ' + LEGAL.versao + ', conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018, LGPD).</p>' +
      '<h3>1. Quem é o controlador</h3><p>' + resp() + '. Canal de privacidade (titulares e encarregado): ' + CONTATO + '.</p>' +
      '<h3>2. Dados que tratamos</h3><ul><li><b>Cadastro:</b> nome, e-mail e, no login com Google, foto de perfil.</li><li><b>Conteúdo que você cria:</b> renda, despesas, dívidas, hábitos, treinos, rotina, agenda, reuniões, lembretes, diário e notas.</li><li><b>Mensagens ao suporte:</b> o que você escreve em Fale conosco, com seu e-mail e nome.</li><li><b>Dados técnicos de acesso</b> (como endereço IP) gerados pelos provedores de hospedagem e autenticação.</li></ul>' +
      '<p>Coletamos só o necessário para o app funcionar. Não pedimos CPF, endereço, telefone, localização nem acessamos contatos, câmera ou microfone.</p>' +
      '<h3>3. Dados sensíveis</h3><p>Diário, humor, treino e notas podem revelar informações de saúde ou da sua vida íntima. Você decide o que escrever; ao criar a conta e usar essas áreas, você consente com o tratamento desse conteúdo, apenas para guardar e mostrar a você. Pode retirar o consentimento excluindo o conteúdo ou a conta.</p>' +
      '<h3>4. Para que usamos e base legal</h3><ul><li>Criar a conta, operar o app e sincronizar entre aparelhos (execução do contrato).</li><li>Liberar e cobrar o plano contratado (execução do contrato e obrigação legal).</li><li>Dar suporte e atender pedidos de titulares (execução do contrato e obrigação legal).</li><li>Segurança e prevenção a fraudes (legítimo interesse).</li><li>Avisos do app, como lembretes e plano expirando (execução do contrato). Notificações do aparelho só com a sua permissão.</li></ul><p>Não vendemos seus dados, não fazemos perfil para publicidade e não usamos ferramentas de análise ou rastreamento de terceiros.</p>' +
      '<h3>5. Com quem compartilhamos</h3><ul><li><b>Google (Firebase Authentication e Cloud Firestore):</b> login e armazenamento dos seus dados.</li><li><b>Google Fonts:</b> o carregamento da fonte do app envia seu IP ao Google.</li><li><b>GitHub Pages (Microsoft/GitHub):</b> hospedagem do site; recebe dados de acesso como o IP.</li><li><b>Processador de pagamento:</b> quando os planos pagos forem ativados, ele será informado aqui antes da primeira cobrança.</li><li>Autoridades, se a lei exigir.</li></ul>' +
      '<h3>6. Transferência internacional</h3><p>Esses provedores podem processar dados fora do Brasil, inclusive nos Estados Unidos, com salvaguardas contratuais previstas na LGPD (art. 33).</p>' +
      '<h3>7. Cookies e armazenamento no aparelho</h3><p>Não usamos cookies de publicidade nem de análise. Guardamos no seu navegador apenas o essencial: sessão de login, cópia local dos dados para funcionar offline, idioma e preferências. Veja a <a href="#" data-legal="modalCookies">Política de Cookies</a>.</p>' +
      '<h3>8. Seus direitos (art. 18)</h3><p>Você pode pedir confirmação e acesso, correção, anonimização ou exclusão, portabilidade, informação sobre compartilhamento, e revogar o consentimento. Peça ' + CONTATO + '. O botão Backup exporta seus dados. Se não resolvermos, você pode reclamar à ANPD (gov.br/anpd).</p>' +
      '<h3>9. Menores de idade</h3><p>Adolescentes de 12 a 17 anos só usam o app com consentimento e acompanhamento de pai, mãe ou responsável, que você declara ter ao criar a conta. Tratamos esses dados no melhor interesse do adolescente, sem publicidade direcionada. Responsáveis podem pedir acesso e exclusão pelo mesmo canal.</p>' +
      '<h3>10. Retenção e exclusão</h3><p>Mantemos os dados enquanto a conta existir. Ao pedir exclusão, apagamos a conta e o conteúdo, salvo o que a lei exigir guardar (por exemplo, registros de cobrança), e removemos cópias de segurança em ciclo regular.</p>' +
      '<h3>11. Segurança e incidentes</h3><p>Cada conta só lê e grava os próprios dados (regras de acesso no banco), a conexão é criptografada e o acesso administrativo é restrito. Nenhum sistema é totalmente imune; se houver incidente que possa causar dano relevante, avisaremos você e a ANPD, como a lei prevê.</p>' +
      '<h3>12. Alterações</h3><p>Mudanças relevantes serão avisadas no app, com a nova data de versão.</p>' +
      '<div class="modal-footer"><button class="btn" data-close>Fechar</button></div>';
  }
  function reembolso() {
    return '<div class="modal-title">Política de Reembolso</div><p>Versão de ' + LEGAL.versao + '. Vale para o Plano Pro (mensal, trimestral e anual).</p>' +
      '<h3>1. Arrependimento em 7 dias</h3><p>Em compras feitas pela internet, você pode desistir em até 7 dias corridos a partir da contratação (art. 49 do Código de Defesa do Consumidor) e receber de volta o valor integral pago, sem precisar dar motivo.</p>' +
      '<h3>2. Depois dos 7 dias</h3><p>Você pode cancelar quando quiser para não ser cobrado nos próximos períodos. O Pro continua ativo até o fim do período já pago. Não há reembolso proporcional de período já usado, salvo quando a lei ou um erro nosso exigir.</p>' +
      '<h3>3. Cobrança errada ou em duplicidade</h3><p>Se for cobrado a mais, em duplicidade ou sem contratar, devolvemos o valor indevido.</p>' +
      '<h3>4. Como pedir</h3><p>Peça ' + CONTATO + ', informando o e-mail da conta. Respondemos em até 10 dias corridos e o estorno segue o prazo do meio de pagamento (cartão ou outro).</p>' +
      '<h3>5. Teste grátis</h3><p>Os 7 dias de teste do Pro não têm custo; nada é cobrado ao fim do teste sem que você contrate um plano.</p>' +
      '<div class="modal-footer"><button class="btn" data-close>Fechar</button></div>';
  }
  function cookies() {
    return '<div class="modal-title">Cookies e armazenamento</div><p>Versão de ' + LEGAL.versao + '.</p>' +
      '<h3>O que usamos</h3><ul><li><b>Essenciais:</b> sessão de login (Firebase), cópia local dos seus dados para uso offline, idioma escolhido, preferência de avisos e este aviso já lido. Sem eles o app não funciona.</li><li><b>Cache do app (service worker):</b> guarda os arquivos para abrir mais rápido e offline.</li></ul>' +
      '<h3>O que não usamos</h3><p>Cookies de publicidade, Google Analytics, pixels de rastreamento ou qualquer ferramenta de análise de terceiros. Por isso não pedimos consentimento para cookies não essenciais: não há nenhum. Se um dia adicionarmos, pediremos seu consentimento antes e atualizaremos esta política.</p>' +
      '<h3>Terceiros ao abrir o site</h3><p>A fonte (Google Fonts) é carregada dos servidores do Google, que recebem seu IP. Detalhes na <a href="#" data-legal="modalPrivacidade">Política de Privacidade</a>.</p>' +
      '<h3>Como apagar</h3><p>Nas configurações do navegador, limpe os dados do site. Isso também desconecta você do app neste aparelho.</p>' +
      '<div class="modal-footer"><button class="btn" data-close>Fechar</button></div>';
  }

  function mk(id, html) {
    var o = document.getElementById(id);
    if (!o) { o = document.createElement('div'); o.className = 'modal-overlay'; o.id = id; o.innerHTML = '<div class="modal legal"></div>'; document.body.appendChild(o); }
    o.querySelector('.modal').innerHTML = html;
    o.style.zIndex = 10001;
  }
  function build() { mk('modalTermos', termos()); mk('modalPrivacidade', privacidade()); mk('modalReembolso', reembolso()); mk('modalCookies', cookies()); }

  function openL(id) { if (typeof window.openModal === 'function') window.openModal(id); else document.getElementById(id).classList.add('open'); }

  /* links legais extras perto de "Termos · Privacidade" */
  function addLinks() {
    document.querySelectorAll('.auth-nota').forEach(function (n) {
      if (n.querySelector('[data-legal-extra]')) return;
      var s = document.createElement('span'); s.setAttribute('data-legal-extra', '');
      s.innerHTML = ' · <a href="#" data-legal="modalReembolso">Reembolso</a> · <a href="#" data-legal="modalCookies">Cookies</a>';
      n.appendChild(s);
    });
    var cfg = document.getElementById('page-config');
    if (cfg && !document.getElementById('liLegalRow')) {
      var r = document.createElement('div'); r.id = 'liLegalRow'; r.className = 'auth-nota'; r.style.cssText = 'margin:18px 0;text-align:center';
      r.innerHTML = '<a href="#" data-legal="modalTermos">Termos de Uso</a> · <a href="#" data-legal="modalPrivacidade">Privacidade</a> · <a href="#" data-legal="modalReembolso">Reembolso</a> · <a href="#" data-legal="modalCookies">Cookies</a>';
      cfg.appendChild(r);
    }
  }

  /* aviso de armazenamento (informativo: não há cookies não essenciais) */
  function banner() {
    try { if (localStorage.getItem('li_ck_ok')) return; } catch (e) {}
    if (document.getElementById('liCk')) return;
    var b = document.createElement('div'); b.id = 'liCk'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Aviso de cookies');
    b.innerHTML = '<span>Usamos só armazenamento essencial (login, dados offline, idioma). <b>Sem anúncios nem rastreamento.</b> <a href="#" data-legal="modalCookies">Saiba mais</a></span><button type="button" id="liCkOk">Entendi</button>';
    document.body.appendChild(b);
    document.getElementById('liCkOk').addEventListener('click', function () { try { localStorage.setItem('li_ck_ok', '1'); } catch (e) {} b.remove(); });
  }

  /* acessibilidade */
  function css() {
    var s = document.createElement('style');
    s.textContent = '.li-skip{position:fixed;left:8px;top:-60px;z-index:10050;background:#f2f2ee;color:#0a0a0a;padding:10px 14px;border-radius:8px;font-weight:600;text-decoration:none}.li-skip:focus{top:8px}' +
      '#liCk{position:fixed;left:50%;transform:translateX(-50%);bottom:68px;z-index:9989;width:min(560px,calc(100vw - 24px));display:flex;gap:12px;align-items:center;justify-content:space-between;background:#0e0e0e;color:#f2f2ee;border:1px solid rgba(255,255,255,.2);border-radius:12px;padding:12px 14px;font-size:.8rem;line-height:1.4}' +
      '#liCk a{color:#f2f2ee;text-decoration:underline}#liCk button{flex:none;padding:9px 14px;border-radius:9px;border:none;background:#f2f2ee;color:#0a0a0a;font-weight:600;font-family:inherit;cursor:pointer}' +
      '@media(max-width:600px){#liCk{bottom:128px}}' +
      '.auth-nota a,.modal.legal a,.auth-aceite a{color:inherit;text-decoration:underline;cursor:pointer}' +
      'a:focus-visible,button:focus-visible,[role=button]:focus-visible,[tabindex]:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid #f2f2ee;outline-offset:2px}' +
      '@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}';
    document.head.appendChild(s);
  }
  var NATIVE = /^(A|BUTTON|INPUT|SELECT|TEXTAREA|SUMMARY|LABEL|OPTION)$/;
  function enhance(root) {
    (root.querySelectorAll ? root.querySelectorAll('[onclick]') : []).forEach(function (el) {
      if (el.hasAttribute('data-a11y')) return; el.setAttribute('data-a11y', '1');
      if (el.tagName === 'A' && el.getAttribute('href')) return;
      if (NATIVE.test(el.tagName) && el.tagName !== 'A') return;
      if (!el.hasAttribute('role')) el.setAttribute('role', 'button');
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
    });
    (root.querySelectorAll ? root.querySelectorAll('button:not([aria-label]),[role=button]:not([aria-label])') : []).forEach(function (el) {
      if (!el.textContent.trim() && !el.querySelector('img[alt]')) el.setAttribute('aria-label', el.getAttribute('title') || el.id || 'Botão');
    });
    (root.querySelectorAll ? root.querySelectorAll('input:not([type=hidden]):not([aria-label]),textarea:not([aria-label]),select:not([aria-label])') : []).forEach(function (el) {
      var has = el.id && document.querySelector('label[for="' + el.id + '"]');
      if (!has && !el.closest('label') && !el.getAttribute('aria-labelledby')) { var t = el.getAttribute('placeholder') || el.getAttribute('title'); if (t) el.setAttribute('aria-label', t); }
    });
    (root.querySelectorAll ? root.querySelectorAll('.modal-overlay:not([data-dlg])') : []).forEach(function (o) {
      o.setAttribute('data-dlg', '1'); var m = o.querySelector('.modal') || o; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
      var t = o.querySelector('.modal-title'); if (t) { if (!t.id) t.id = o.id + 'T'; m.setAttribute('aria-labelledby', t.id); }
      new MutationObserver(function () { if (o.classList.contains('open')) onOpen(o); else onClose(o); }).observe(o, { attributes: true, attributeFilter: ['class'] });
    });
  }
  var last = null, openEl = null;
  function focusables(o) { return [].slice.call(o.querySelectorAll('a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"])')).filter(function (e) { return !e.disabled && e.offsetParent !== null; }); }
  function onOpen(o) { if (openEl === o) return; openEl = o; last = document.activeElement; setTimeout(function () { var f = focusables(o)[0]; (f || o).focus && (f || o).focus(); }, 30); }
  function onClose(o) { if (openEl !== o) return; openEl = null; if (last && last.focus) try { last.focus(); } catch (e) {} }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-legal]');
    if (a) { e.preventDefault(); var cur = a.closest('.modal-overlay'); if (cur) cur.classList.remove('open'); openL(a.getAttribute('data-legal')); return; }
    var c = e.target.closest && e.target.closest('[data-close]');
    if (c) { var o = c.closest('.modal-overlay'); if (o) o.classList.remove('open'); }
  });
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if ((e.key === 'Enter' || e.key === ' ') && t && t.getAttribute && t.getAttribute('role') === 'button' && !NATIVE.test(t.tagName)) { e.preventDefault(); t.click(); return; }
    if ((e.key === 'Enter' || e.key === ' ') && t && t.tagName === 'A' && t.getAttribute('role') === 'button') { e.preventDefault(); t.click(); return; }
    if (e.key === 'Escape') { var o = document.querySelector('.modal-overlay.open'); if (o) { o.classList.remove('open'); } }
    if (e.key === 'Tab' && openEl) {
      var f = focusables(openEl); if (!f.length) return;
      var first = f[0], lastE = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastE.focus(); }
      else if (!e.shiftKey && document.activeElement === lastE) { e.preventDefault(); first.focus(); }
    }
  });

  function init() {
    css(); build(); addLinks(); banner(); enhance(document);
    var m = document.querySelector('main'); if (m) { if (!m.id) m.id = 'liMain'; m.setAttribute('tabindex', '-1'); }
    if (!document.querySelector('.li-skip')) { var k = document.createElement('a'); k.className = 'li-skip'; k.href = '#' + (m ? m.id : 'liMain'); k.textContent = 'Pular para o conteúdo'; k.setAttribute('data-notr', ''); document.body.insertBefore(k, document.body.firstChild); }
    var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { enhance(document); addLinks(); }, 150); }).observe(document.body, { childList: true, subtree: true });
  }
  window.LILegal = { cfg: LEGAL, open: openL };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
