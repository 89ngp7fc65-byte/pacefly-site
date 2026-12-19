/* PaceFly · Consentimento de cookies (LGPD) + Google Consent Mode v2
   ------------------------------------------------------------------
   O script inline no <head> de cada pagina (ANTES da tag do GA que o
   Netlify injeta) define o consentimento padrao do Analytics como negado
   (gtag('consent','default',{...:'denied'})). Este arquivo cuida do
   banner, da escolha do visitante, de conceder/revogar o consentimento
   via gtag('consent','update',...) e do link de privacidade no rodape.

   GA: G-V8G0SJSVRF. Cookies gravados pelo GA quando concedido: _ga,
   _ga_V8G0SJSVRF. Escolha guardada em
   localStorage['pf_cookie_consent'] = 'accepted' | 'rejected'.
   Enquanto nao houver escolha (ou se for recusada), o consentimento
   fica negado: o GA4 so recebe sinais anonimos sem cookie (ping de
   modelagem do Consent Mode), nunca usa _ga/_ga_V8G0SJSVRF. Num site do
   porte da PaceFly esses sinais nao aparecem nos relatorios (a modelagem
   do GA4 exige volume minimo diario), por isso o GA4 subconta a audiencia:
   o numero real vem do contador sem cookies (fim deste arquivo) e do
   Search Console.

   Aceitar NAO recarrega a pagina desde 19/12/2026 (ver aceitar()).
*/
(function () {
  var GA_ID = 'G-V8G0SJSVRF';
  var CHAVE = 'pf_cookie_consent';
  var LINK_POLITICA = 'privacidade.html';

  /* ler()/gravar(): tenta localStorage primeiro; se o navegador bloquear
     (modo privado, config. de privacidade, extensao de bloqueio etc. —
     nesse caso localStorage.setItem lanca erro, silenciosamente ignorado
     antes), cai para um cookie proprio. Sem esse reforco, a escolha do
     visitante as vezes nao era salva de jeito nenhum e o banner voltava a
     aparecer a cada navegacao (toda vez que ele clicava num link do rodape
     ou na logo), mesmo ja tendo clicado em Aceitar/Recusar antes. */
  function lerCookie() {
    var m = document.cookie.match(new RegExp('(?:^|; )' + CHAVE + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : null;
  }
  function gravarCookie(v) {
    try {
      var exp = new Date();
      exp.setFullYear(exp.getFullYear() + 1);
      document.cookie = CHAVE + '=' + encodeURIComponent(v) + '; expires=' + exp.toUTCString() + '; path=/; SameSite=Lax';
    } catch (e) {}
  }
  function ler() {
    try { var v = localStorage.getItem(CHAVE); if (v) { return v; } } catch (e) {}
    return lerCookie();
  }
  function gravar(v) {
    try { localStorage.setItem(CHAVE, v); } catch (e) {}
    gravarCookie(v);
  }

  function apagarCookiesGA() {
    var nomes = ['_ga', '_ga_' + GA_ID.replace('G-', ''), '_gid', '_gat'];
    var host = location.hostname;
    var dominios = ['', host, '.' + host];
    var partes = host.split('.');
    if (partes.length > 2) { dominios.push('.' + partes.slice(-2).join('.')); }
    nomes.forEach(function (n) {
      dominios.forEach(function (d) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  var el = null;
  function esconder() { if (el) { el.style.display = 'none'; } }

  function concederConsentimento() {
    try { if (typeof gtag === 'function') { gtag('consent', 'update', { analytics_storage: 'granted' }); } } catch (e) {}
  }

  function revogarConsentimento() {
    try {
      if (typeof gtag === 'function') {
        gtag('consent', 'update', {
          analytics_storage: 'denied', ad_storage: 'denied',
          ad_user_data: 'denied', ad_personalization: 'denied'
        });
      }
    } catch (e) {}
  }

  /* Ultimo page_view desta carga de pagina, se ja saiu (com consentimento
     negado, ou seja, como sinal sem cookie). Paginas com send_page_view:false
     (evento, prova, historico, noticia, dica) mandam o page_view manualmente
     via pfPageView quando o conteudo termina de montar; as demais mandam o
     automatico do gtag('config') injetado pelo Netlify. Devolve os
     parametros a reenviar, ou null se a pagina ainda nao contou a visita
     (nesse caso o pfPageView vai sair depois, ja com consentimento). */
  function pageViewParaReenviar() {
    var dl = window.dataLayer || [];
    var autoDesligado = false, ultimoManual = null;
    for (var i = 0; i < dl.length; i++) {
      var a = dl[i];
      if (!a) { continue; }
      if (a[0] === 'set' && a[1] && a[1].send_page_view === false) { autoDesligado = true; }
      if (a[0] === 'event' && a[1] === 'page_view') { ultimoManual = a[2] || {}; }
    }
    if (autoDesligado) { return ultimoManual; }
    return { page_title: document.title, page_location: location.href };
  }

  function aceitar() {
    gravar('accepted');
    concederConsentimento();
    esconder();
    /* Desde 19/12/2026 nao recarrega mais a pagina. O Consent Mode foi feito
       para isso: depois do gtag('consent','update',granted) o GA passa a
       gravar cookies nesta mesma pagina. So falta contar a visita atual com
       consentimento, reenviando o page_view com a origem original da visita
       (document.referrer e a URL com UTM), que se perderia num reload. */
    try {
      var pv = pageViewParaReenviar();
      if (pv && typeof gtag === 'function') {
        var params = {};
        for (var k in pv) { if (Object.prototype.hasOwnProperty.call(pv, k)) { params[k] = pv[k]; } }
        params.page_location = params.page_location || location.href;
        if (document.referrer) { params.page_referrer = document.referrer; }
        gtag('event', 'page_view', params);
      }
    } catch (e) {}
  }

  function recusar() {
    gravar('rejected');
    revogarConsentimento();
    apagarCookiesGA();
    esconder();
  }

  function montarBanner() {
    if (document.getElementById('pf-cookie-banner')) { if (el) el.style.display = ''; return; }
    var estilo = document.createElement('style');
    estilo.textContent =
      '#pf-cookie-banner{position:fixed;left:0;right:0;bottom:0;z-index:99999;' +
      'background:#0c1e38;color:#eef3fa;font-family:Montserrat,Arial,sans-serif;' +
      'box-shadow:0 -4px 24px rgba(0,0,0,.35);padding:16px 18px}' +
      '#pf-cookie-banner .pf-ck-in{max-width:1040px;margin:0 auto;display:flex;' +
      'align-items:center;gap:16px;flex-wrap:wrap;justify-content:center}' +
      '#pf-cookie-banner p{margin:0;font-size:14px;line-height:1.5;flex:1;min-width:240px}' +
      '#pf-cookie-banner a{color:#FFC400;font-weight:700;text-decoration:underline}' +
      '#pf-cookie-banner .pf-ck-bts{display:flex;gap:10px;flex:0 0 auto}' +
      '#pf-cookie-banner button{font-family:inherit;font-weight:800;font-size:14px;' +
      'border-radius:999px;padding:11px 22px;cursor:pointer;border:2px solid transparent}' +
      '#pf-ck-sim{background:#FFC400;color:#0c1e38}' +
      '#pf-ck-nao{background:transparent;color:#eef3fa;border-color:rgba(255,255,255,.35)}' +
      '@media(max-width:560px){#pf-cookie-banner .pf-ck-in{flex-direction:column;align-items:stretch}' +
      '#pf-cookie-banner .pf-ck-bts{justify-content:center}}';
    document.head.appendChild(estilo);

    el = document.createElement('div');
    el.id = 'pf-cookie-banner';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Aviso de cookies');
    el.innerHTML =
      '<div class="pf-ck-in">' +
      '<p>Usamos cookies do Google Analytics para entender como o site é usado. ' +
      'Você escolhe: esses cookies só são gravados se você aceitar. ' +
      'Saiba mais na <a href="' + LINK_POLITICA + '">Política de Privacidade</a>.</p>' +
      '<div class="pf-ck-bts">' +
      '<button id="pf-ck-nao" type="button">Recusar</button>' +
      '<button id="pf-ck-sim" type="button">Aceitar</button>' +
      '</div></div>';
    document.body.appendChild(el);
    document.getElementById('pf-ck-sim').addEventListener('click', aceitar);
    document.getElementById('pf-ck-nao').addEventListener('click', recusar);
  }

  function linkRodape() {
    try {
      var footer = document.querySelector('footer');
      if (!footer) { return; }
      var jaTem = Array.prototype.some.call(footer.querySelectorAll('a'), function (a) {
        return (a.getAttribute('href') || '').indexOf('privacidade') !== -1;
      });
      if (jaTem) { return; }
      var p = document.createElement('p');
      p.style.cssText = 'text-align:center;margin:10px 0 0;font-size:13px;opacity:.85';
      p.innerHTML =
        '<a href="' + LINK_POLITICA + '" style="color:inherit;text-decoration:underline">Política de Privacidade</a>' +
        ' · <a href="#" id="pf-ck-pref" style="color:inherit;text-decoration:underline">Preferências de cookies</a>';
      footer.appendChild(p);
      var pref = document.getElementById('pf-ck-pref');
      if (pref) { pref.addEventListener('click', function (ev) { ev.preventDefault(); window.pfCookies.reabrir(); }); }
    } catch (e) {}
  }

  window.pfCookies = { reabrir: montarBanner, aceitar: aceitar, recusar: recusar };

  /* ---- Contador de visitas sem cookies (Cloudflare Web Analytics) ----
     Desde 19/12/2026. Independe do banner: nao grava cookie nem
     localStorage e nao cria identificador do visitante, so conta visitas e
     paginas de forma agregada (base legal: legitimo interesse, declarado na
     privacidade.html). Por isso carrega para todo mundo e mostra a audiencia
     real, enquanto o GA4 so enxerga quem aceita os cookies.
     Token: painel da Cloudflare > Web Analytics > site pacefly.com.br >
     "Manage site" > trecho JS, valor de "token". Vazio = contador desligado.
     So roda no dominio publicado (testes no localhost nao contam visita). */
  var CF_BEACON_TOKEN = '25526ca131364e30aabca180c8df222d'; // site pacefly.com.br, conta Cloudflare do gestor (19/12/2026); token publico por natureza

  function carregarContador() {
    try {
      if (!CF_BEACON_TOKEN) { return; }
      var host = location.hostname;
      if (host !== 'pacefly.com.br' && !/\.pacefly\.com\.br$/.test(host)) { return; }
      if (document.querySelector('script[data-cf-beacon]')) { return; }
      var s = document.createElement('script');
      s.type = 'module'; // igual ao trecho oficial da Cloudflare (module ja e adiado)
      s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
      s.setAttribute('data-cf-beacon', JSON.stringify({ token: CF_BEACON_TOKEN }));
      document.head.appendChild(s);
    } catch (e) {}
  }

  function iniciar() {
    carregarContador();
    linkRodape();
    if (ler() === null) { montarBanner(); }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
