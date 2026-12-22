// Luxury Label · sito nuovo da zero (19/12/2026). Parte 1 del disegno su Figma: barra di servizio (1a), testata (1b),
// menu a tutto schermo con le voci a fisarmonica (1c), ricerca sul catalogo vero (1d). Home, catalogo, scheda e carrello
// arrivano nei prossimi giri: i link portano già agli indirizzi giusti (#/relojes, #/joyas...).
(function () {
  'use strict';
  function maiuscola(x) { return x ? x.charAt(0).toUpperCase() + x.slice(1) : x; }
  var WA = '34912147133';
  var FOTO = 'https://luxurylabelspain.com/wp-content/uploads/';
  var MAPPA = 'https://www.google.com/maps/search/?api=1&query=Calle+del+Pr%C3%ADncipe+de+Vergara+210+28002+Madrid';
  var LINGUE = ['es', 'en', 'it', 'fr'];
  // L 22/12 (passo L1, scelta 2A di Luca): un pezzo venduto (ok:false, vd = 'AAAA-MM-GG', venduto dal) resta nel sito con «Vendido» fino al
  // 5° giorno compreso ed esce dal 6° (resta finché oggi meno vd fa al massimo 5), contando sulla data del telefono, non su quella UTC. È la stessa
  // regola di sito/strumenti/aggiorna-catalogo.mjs: così vale anche se lo script non gira per qualche giorno. Un venduto senza vd resta (decide lo script)
  var GIORNI_VENDUTI = 5;
  function vendutoDaTroppo(p) {
    var m = !p.ok && /^(\d{4})-(\d{2})-(\d{2})$/.exec(p.vd || ''), o = new Date();
    return !!m && (Date.UTC(o.getFullYear(), o.getMonth(), o.getDate()) - Date.UTC(+m[1], +m[2] - 1, +m[3])) / 864e5 > GIORNI_VENDUTI;
  }
  var CAT = (window.CATALOGO || []).filter(function (p) { return !vendutoDaTroppo(p); });
  // L 21/12: nei gioielli prima le foto senza mano (sul marmo, sul raso, sul velluto), poi quelle indossate; ordine guardato foto per foto
  var ORDINE_FOTO = { 13256: [1,2,0], 13249: [1,2,0], 13242: [1,2,0], 13238: [1,2,0], 13234: [1,2,0], 13230: [1,2,0], 13223: [1,2,0], 13201: [1,2,0], 13194: [1,2,0], 13190: [1,2,0], 13186: [1,2,0], 13182: [1,2,0], 13178: [1,2,0], 13174: [1,2,0], 13145: [1,0,2], 13139: [1,0,2], 13134: [2,0,1], 13129: [1,2,0], 13125: [1,0,2], 13120: [1,0,2,3], 13113: [1,0,2], 13098: [2,0,1], 13093: [1,2,0], 13089: [1,0,2], 13082: [1,2,0], 13078: [1,2,0], 13074: [1,2,0], 13070: [1,2,0], 13066: [1,2,0], 13030: [1,2,0], 13025: [1,2,0], 13020: [1,2,0], 13014: [2,0,1,3], 13009: [2,0,1,3,4], 12991: [4,0,1,2,3], 12986: [4,0,1,2,3], 12981: [1,2,0,3,4], 12975: [1,2,3,0], 12971: [1,2,0], 12961: [1,2,0], 12956: [1,2,0], 12952: [1,0], 12948: [1,2,0], 12943: [1,2,3,0], 12749: [1,2,0], 12745: [1,2,0], 12741: [1,2,0], 12737: [1,2,0], 12730: [1,2,0], 12711: [1,2,0], 12698: [1,2,0], 12694: [1,2,0], 10591: [0,2,1], 10587: [0,2,1] };
  CAT.forEach(function (p) { var o = ORDINE_FOTO[p.id]; if (o && o.length === p.f.length) p.f = o.map(function (i) { return p.f[i]; }); });
  var OROLOGI = CAT.filter(function (p) { return p.t === 'r'; });
  var GIOIELLI = CAT.filter(function (p) { return p.t === 'j'; });
  var FREQUENTI = ['Submariner', 'Daytona', 'Datejust', 'GMT-Master II', 'Hublot Big Bang', 'Cartier Santos'];
  // L 22/12 (voce 45): negli anelli anche «Sortija» e «Media alianza» (prima #/joyas?tipo=anelli ne lasciava fuori 39 su 57)
  var TIPI = [['anelli', /^(anillo|sortija|alianza|media alianza)/i], ['collane', /^(collar|colgante)/i], ['orecchini', /^pendientes/i], ['bracciali', /^pulsera/i]];

  function leggi(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function scrivi(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var q0 = (location.search.match(/[?&]lang=([a-z]{2})/) || [])[1];
  var lingua = LINGUE.indexOf(q0) >= 0 ? q0 : (LINGUE.indexOf(leggi('ll2-lingua')) >= 0 ? leggi('ll2-lingua') : 'es');
  function T() { return window.TESTI[lingua]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function f(s, o) { return s.replace(/\{(\w+)\}/g, function (m, k) { return o[k]; }); }
  // R4-2 22/12 (verifica 1, punto 6 francese): due punti delle etichette scritte dal codice (righe sotto il prezzo, pannello Détails,
  // lista desideri, «Trier par», etichetta della borsa nelle schede, messaggio WhatsApp di Vendi). In francese prima dei due punti va uno
  // spazio, come in tutti i testi fr (testi-base.js scrive sempre « :», anche nei messaggi: «Marque : {marca}», «Total :»): qui quello che
  // non va a capo (U+00A0, fatto dal codice con String.fromCharCode(160): nei .js né il carattere vero né la sua sequenza, regola 15). Le altre lingue
  // restano con ': '. Nome lungo apposta: nell'invio del modulo Vendi c'è una variabile locale dp, che coprirebbe una funzione dp()
  var NBSP = String.fromCharCode(160); // 22/12: regola 15 della scheda (Windows Defender cancella i .js con spazi speciali, anche scritti come sequenza)
  function duePunti() { return lingua === 'fr' ? NBSP + ': ' : ': '; }
  // L 22/12 (voce 55): in spagnolo il punto anche nei prezzi da 4 cifre («5.800 €», come «Hasta 3.000 €» e il negozio); toLocaleString('es-ES') lo toglieva
  function euro(n) { if (lingua === 'it' || lingua === 'es') return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.') + ' €'; return n.toLocaleString(lingua === 'en' ? 'en-GB' : lingua === 'fr' ? 'fr-FR' : 'es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).replace(/\s/g, ' '); }
  function wa(t) { return 'https://wa.me/' + WA + (t ? '?text=' + encodeURIComponent(t) : ''); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  var P = 'stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  var ICO = {
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    cerca: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
    wa: '<path d="M4.5 19.5l1.1-3.9A8 8 0 1 1 8.6 18.6z"/><path d="M9.2 8.6c.3 2.6 2.4 4.9 5.2 5.4l1-1.1-1.6-.9-.8.6c-.9-.4-1.7-1.2-2.1-2.1l.6-.8-.9-1.6z"/>',
    borsa: '<path d="M5.5 8.5h13l-1 11h-11z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
    chiudi: '<path d="M6 6l12 12M18 6L6 18"/>',
    cuore: '<path d="M12 19s-7-4.3-7-9.3A3.7 3.7 0 0 1 12 8a3.7 3.7 0 0 1 7 1.7c0 5-7 9.3-7 9.3z"/>',
    piu: '<path d="M12 6v12M6 12h12"/>', meno: '<path d="M6 12h12"/>',
    freccia: '<path d="M5 12h14M14 7l5 5-5 5"/>',
    lingua: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.5 2.5 13.5 0 16M12 4c-2.5 2.5-2.5 13.5 0 16"/>',
    regola: '<path d="M4 8h9M17 8h3M15 6v4M4 16h3M11 16h9M9 14v4"/>',
    ordina: '<path d="M8 5v14M5 8l3-3 3 3M16 19V5M13 16l3 3 3-3"/>',
    scudo: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    insta: '<rect x="4" y="4" width="16" height="16" rx="4.6"/><circle cx="12" cy="12" r="3.7"/><circle cx="16.7" cy="7.3" r=".5"/>',
    posta: '<rect x="3.5" y="6" width="17" height="12.5" rx="1.6"/><path d="M4.3 7.2l7.7 6 7.7-6"/>',
    pos: '<path d="M12 20s6-5.4 6-10a6 6 0 0 0-12 0c0 4.6 6 10 6 10z"/><circle cx="12" cy="10" r="2"/>'
  };
  function ico(n) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ' + P + '>' + ICO[n] + '</svg>'; }

  var PER_ID = {}; CAT.forEach(function (p) { PER_ID[p.id] = p; });
  function pezzo(id) { return PER_ID[id]; }
  function idsDi(k) { try { var l = JSON.parse(leggi(k) || '[]'); return Array.isArray(l) ? l.map(Number) : []; } catch (e) { return []; } }
  // L 22/12 (voci 4 e 24): online si compra solo un pezzo disponibile, acquistabile sul negozio (v = is_purchasable) e con il prezzo;
  // i gioielli «Prezzo su richiesta» non vanno nel carrello (valevano 0 €): si chiede il prezzo su WhatsApp
  function compra(p) { return !!p && p.ok && p.v !== false && p.p > 0; }
  // L 22/12 (passo L1, voce 24, scelta 2A): un venduto si vede nelle liste con «Vendido / Sold / Venduto» al posto del prezzo; in francese
  // «Vendue» per le montre e «Vendu» per i bijoux (TB().scheda.vendutoJ), anche nella pagina del pezzo
  function vendutoDi(p) { var S = TB().scheda; return (p.t === 'j' && S.vendutoJ) || S.venduto; }
  // nelle liste prima i pezzi disponibili, poi i venduti (tra loro resta l'ordine che avevano)
  function primaDisponibili(l) { return l.filter(function (p) { return p.ok; }).concat(l.filter(function (p) { return !p.ok; })); }
  // L 22/12 (voce 51): la lista desideri conta solo i pezzi che ci sono ancora nel catalogo, come il carrello
  function preferiti() { return idsDi('ll2-preferiti').filter(function (id) { return !!pezzo(id); }); }
  // carrello: solo i pezzi che si possono comprare (L 22/12, voce 24: un pezzo venduto non resta nel carrello col suo prezzo); idsDi('ll-carrello') = la lista com'è salvata
  function carrello() { return idsDi('ll-carrello').filter(function (id) { return compra(pezzo(id)); }); }

  // ---------- 1a + 1b ----------
  function barra(t) {
    var giro = t.barra.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('');
    return '<div class="servizio etichetta" role="note"><div class="servizio-giro"><a href="#/boutique">' + giro + '</a><a href="#/boutique" aria-hidden="true" tabindex="-1">' + giro + '</a></div></div>';
  }
  function testata(t) {
    var n = carrello().length;
    return '<header class="testata">' +
      '<div class="gruppo"><button type="button" data-apri="menu" aria-label="' + esc(t.a11y.menu) + '">' + ico('menu') + '</button>' +
      '<button type="button" data-apri="cerca" aria-label="' + esc(t.a11y.cerca) + '">' + ico('cerca') + '</button></div>' +
      '<a class="marchio" href="#/" aria-label="Luxury Label · ' + esc(t.a11y.home) + '"><span class="marchio-scritta">Luxury Label</span></a>' +
      '<div class="gruppo"><a href="' + wa() + '" target="_blank" rel="noopener" aria-label="' + esc(t.a11y.wa) + '">' + ico('wa') + '</a>' +
      // versione per computer (passo 1, SPEC 2): cuore della lista desideri tra WhatsApp e borsa; solo-pc = nascosto sotto i 1.024 px (index.html)
      '<a class="solo-pc" href="#/favoritos" aria-label="' + esc(LISTA_D[lingua][0]) + '">' + ico('cuore') + '</a>' +
      '<a class="borsa" href="#/carrito" aria-label="' + esc(t.a11y.borsa) + '">' + ico('borsa') + '<span class="conta"' + (n ? '' : ' hidden') + '>' + n + '</span></a></div>' +
      '</header>';
  }

  // ---------- 1c · menu ----------
  function voce(id, nome, sotto) {
    if (!sotto) return '<a class="voce" href="#/' + id + '">' + esc(nome) + '</a>';
    return '<button class="voce" type="button" aria-expanded="false" aria-controls="sotto-' + id + '"><span>' + esc(nome) + '</span><span class="segno">' + ico('piu') + '</span></button>' +
      '<div class="sotto" id="sotto-' + id + '"><div><div class="sotto-in">' + sotto + '</div></div></div>';
  }
  // 21/12 (L): voce del menu e pagina «Prova al polso» (le tue prove + gli orologi da provare)
  // L 22/12 (voce 58): il titolo è lo stesso della finestra della prova (js/polso.js, TESTI.bottone); la voce del menu resta com'è.
  // L3 22/12 (servizio vero, punto 7c): «nota» non dice più «restano solo nel tuo telefono» (accanto al risultato contraddiceva
  // l'informativa: OpenAI può tenere il risultato fino a 30 giorni); dice chi tiene «Le tue prove» e dove
  var PROVA_P = {
    es: { voce: 'Pruébatelo', titolo: 'Pruébatelo en la muñeca', testo: 'Elige un reloj, toca «Pruébalo» en la foto y haz una foto de tu muñeca: en un minuto lo ves puesto.', prove: 'Tus pruebas', nota: 'Solo esta web las guarda, en este teléfono, durante 30 días.', orologi: 'Relojes para probar' },
    en: { voce: 'Try on', titolo: 'Try it on your wrist', testo: 'Choose a watch, tap “Try it on” on the photo and take a picture of your wrist: in a minute you see it on.', prove: 'Your try-ons', nota: 'Only this site keeps them, on this phone, for 30 days.', orologi: 'Watches to try' },
    it: { voce: 'Prova al polso', titolo: 'Provalo al polso', testo: 'Scegli un orologio, tocca «Provalo» sulla foto e fotografa il tuo polso: in un minuto lo vedi addosso.', prove: 'Le tue prove', nota: 'Le tiene solo questo sito, in questo telefono, per 30 giorni.', orologi: 'Orologi da provare' },
    fr: { voce: 'Essayage', titolo: 'Essayez-la au poignet', testo: 'Choisissez une montre, touchez « Essayez-la » sur la photo et prenez votre poignet en photo : en une minute vous la voyez portée.', prove: 'Vos essais', nota: 'Seul ce site les garde, sur ce téléphone, pendant 30 jours.', orologi: 'Montres à essayer' }
  };
  // R3 22/12 (scelta d di Luca): la prova al polso e al dito si vede (voce del menu, «Provalo» nelle schede di orologi e anelli, pagine
  // #/prova e #/privacy-prova) solo se la pagina ha un modo di farla: js/polso.js caricato e window.POLSO.disponibile vero, cioè servizio vero
  // configurato (POLSO_SERVIZIO e POLSO_TURNSTILE pieni tutti e due), ponte di prova dell'anteprima (POLSO_PONTE) o esempi in POLSO_DEMO
  // (DISPONIBILE in js/polso.js). Sul dominio vero col servizio spento prepara-dominio.sh non carica polso.js: della prova non si vede niente
  // e i vecchi link a #/prova e #/privacy-prova portano alla home (pagina()). Quando si mettono i due valori del servizio vero la prova
  // ricompare da sola. Nell'anteprima (ponte presente) non cambia niente: «Provalo» chiede /api/acceso e, a ponte spento, dice «arriva a breve»
  function provaSi() { return !!(window.POLSO && window.POLSO.disponibile); }
  function pagProva(t) {
    var P = PROVA_P[lingua] || PROVA_P.es, prove = window.POLSO ? window.POLSO.prove() : [];
    return '<section class="prova-pag"><h1>' + esc(P.titolo) + '</h1><p class="prova-testo">' + esc(P.testo) + '</p>' +
      (prove.length ? '<h2>' + esc(P.prove) + '</h2><div class="prova-mie">' + prove.map(function (p, i) {
        return '<button type="button" data-prova-grande="' + i + '"><img src="' + esc(p.img) + '" alt="' + esc(p.nome) + '"></button>'; // L 22/12 (voce 19): anche l'immagine passa da esc()
      }).join('') + '</div><p class="prova-nota">' + esc(P.nota) + '</p>' : '') +
      '<h2>' + esc(P.orologi) + '</h2></section><div class="cat-corpo"><div class="griglia">' + OROLOGI.filter(function (p) { return p.ok; }) /* L 22/12 (voce 52): solo orologi disponibili */.slice(0, 24).map(function (p) { return scheda(p, t); }).join('') + '</div>' +
      '<a class="btn-largo" href="#/relojes">' + esc(TB().nuovi.tutti) + '</a></div>';
  }
  // L3 22/12 (voce 33, parti 2 e 3): informativa della prova al polso e al dito (#/privacy-prova), aperta dal link del consenso.
  // Testi in js/informativa-prova.js (bozza da far approvare a Nunzio); stesso stile della pagina «Prova al polso»
  function pagInfoProva(t) {
    var I = window.INFO_PROVA || {}, x = I[lingua] || I.es;
    if (!x) return home(t);
    return '<section class="prova-pag info-prova"><h1>' + esc(x.titolo) + '</h1><p class="prova-testo">' + esc(x.intro) + '</p>' +
      x.parti.map(function (s) { return '<h2>' + esc(s[0]) + '</h2>' + s[1].map(function (p) { return '<p class="prova-testo">' + esc(p) + '</p>'; }).join(''); }).join('') +
      '<p class="prova-testo info-fine">' + esc(x.fine[0]) + '<a href="https://luxurylabelspain.com/' + LEGALI[2] + '/" target="_blank" rel="noopener">' + esc(x.fine[1]) + '</a>' + esc(x.fine[2]) + '</p></section>';
  }
  var LISTA_D = { es: ['Lista de deseos', 'Quitado de la lista de deseos'], en: ['Wishlist', 'Removed from your wishlist'], it: ['Lista desideri', 'Tolto dalla lista desideri'], fr: ['Liste de souhaits', 'Retiré de la liste de souhaits'] };
  // L 22/12 (voce 61): una parola per concetto («carrito», «cart», come il tasto delle schede)
  var TOLTO = { es: 'Eliminado del carrito', en: 'Removed from your cart', it: 'Eliminato dal carrello', fr: 'Supprimé du panier' };
  function menu(t) {
    // L 22/12 (voce 45): tolto il codice delle sotto-voci con marche, fasce di prezzo e tipi, non più usato dal 20/12 (il menu porta dritto al negozio)
    return '<div class="velo" id="menu" role="dialog" aria-modal="true" aria-label="' + esc(t.a11y.menu) + '" aria-hidden="true">' +
      '<div class="velo-testa"><a href="#/" data-chiudi><img src="img/logo-nero.png" alt="Luxury Label"></a><button type="button" data-chiudi aria-label="' + esc(t.a11y.chiudi) + '">' + ico('chiudi') + '</button></div>' +
      '<nav class="voci">' + voce('tienda', t.nav.relojes + ' & ' + t.nav.joyas) + // 20/12 notte (Luca): senza +, porta dritto al negozio con orologi e gioielli insieme (la pagina vera si fa dopo)
       
        voce('vender', t.nav.vender) + voce('taller', t.nav.taller) + (provaSi() ? voce('prova', (PROVA_P[lingua] || PROVA_P.es).voce) : '') + // L 21/12: via «La boutique» dal menu (la pagina resta, ci portano «Trova la boutique» e il nastro); R3 22/12: «Prova al polso» solo con provaSi()
       
        // L 21/12: «Lista desideri» in alto tra le voci grandi (prima «Preferiti (0)» in basso, e il numero non si aggiornava)
        '<a class="voce" href="#/favoritos">' + esc(LISTA_D[lingua][0]) + ' <small class="conta-pref">' + (preferiti().length || '') + '</small></a></nav>' +
      '<div class="fondo-menu">' +
        '<a class="btn" href="' + wa(t.waVisita) + '" target="_blank" rel="noopener">' + esc(t.visita) + '</a>' +
        // 20/12 notte (Luca, come Bulgari): sotto il pulsante un elenco di righe di testo semplici, piccole, senza icone
        '<div class="menu-lista">' +
        '<a href="' + wa() + '" target="_blank" rel="noopener">WhatsApp +34 912 14 71 33</a>' +
        '<a href="' + MAPPA + '" target="_blank" rel="noopener">C. Príncipe de Vergara 210, Madrid</a>' +
        '<div class="menu-lingue" role="group" aria-label="' + esc(t.a11y.lingua) + '"><span>' + esc(t.a11y.lingua) + '</span>' + LINGUE.map(function (l) { return '<button type="button" data-lingua="' + l + '" aria-pressed="' + (l === lingua) + '">' + l.toUpperCase() + '</button>'; }).join('') + '</div>' +
        '</div>' +
      '</div></div>';
  }

  // ---------- 1d · ricerca ----------
  function cerca(t) {
    return '<div class="velo" id="cerca" role="dialog" aria-modal="true" aria-label="' + esc(t.a11y.cerca) + '" aria-hidden="true">' +
      // L 21/12 (come Swarovski): X in alto a destra, campo con la sola riga sotto, «Reimposta»; niente filtri qui (stanno nella pagina dei risultati)
      '<div class="cerca-testa cerca-swa"><button type="button" class="cerca-x" data-chiudi aria-label="' + esc(t.a11y.chiudi) + '">' + ico('chiudi') + '</button>' +
      '<label class="campo">' + ico('cerca') + '<input type="search" id="q" placeholder="' + esc(t.cercaPh) + '" autocomplete="off" enterkeyhint="search"></label>' +
      '<button type="button" class="reimposta" data-reimposta hidden>' + esc(CERCA_S[lingua].reimposta) + '</button></div>' +
      '<div class="cerca-corpo" id="cerca-corpo"></div></div>';
  }
  // 19/12 (Luca, come Swarovski): riquadri grandi a due colonne con nome, breve descrizione e prezzo
  var PAROLE = (window.PAROLE_OROLOGI || []).map(function (r) { return { re: new RegExp('(^|\\s)' + r[0].replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&') + '(?=\\s|$|\\.)', 'i'), r: r }; });
  // nome nella lingua i (0 = es); L 22/12 (voce 6): serve anche alla ricerca, che guarda tutte e 4 le lingue
  function nomeIn(p, i) {
    if (!i) return p.n;
    if (p.t === 'j') return ((window.NOMI_GIOIELLI || {})[p.id] || [])[i - 1] || p.n;
    var n = p.n; PAROLE.forEach(function (w) { n = n.replace(w.re, function (_, sp) { return sp + w.r[i]; }); }); return n;
  }
  function nomeT(p) { return nomeIn(p, LINGUE.indexOf(lingua)); }
  // nome corto nella lingua i (0 = es). L 22/12 (voce 59): parte dal nome tradotto (prima dal nome spagnolo: «Rolex Milgauss Negro» anche in italiano)
  // e non ripete la marca se il nome la contiene già («Must de Cartier», non «Cartier Must de Cartier»)
  function cortoIn(p, i) {
    if (p.t === 'j') return maiuscola(nomeIn(p, i));
    var n = nomeIn(p, i).replace(new RegExp('^' + (p.m || '-') + '\\s*', 'i'), '');
    if (p.ref) n = n.split(p.ref)[0];
    n = maiuscola(n.replace(/\s*\d{2}\s?mm.*$/i, '').trim() || p.ref || nomeIn(p, i));
    // L 22/12 (voce 59, ritocco R): se il nome contiene già la marca, la si scrive come in p.m (il 13307 nel catalogo è tutto minuscolo: usciva «Must de cartier»)
    var k = p.m ? n.toLowerCase().indexOf(p.m.toLowerCase()) : -1;
    return !p.m ? n : k < 0 ? p.m + ' ' + n : n.slice(0, k) + p.m + n.slice(k + p.m.length);
  }
  function nomeCorto(p) { return cortoIn(p, LINGUE.indexOf(lingua)); }
  function descrizione(p, t) {
    var resto = nomeT(p).split(/\d{2}\s?mm/i)[1] || '', v = [];
    if (p.ref) v.push(t.rif + ' ' + p.ref);
    if (p.mm) v.push(p.mm + ' mm');
    if (p.ref && resto.trim()) v.push(resto.trim());
    if (p.ano) v.push(p.ano);
    if (t.stato[p.e]) v.push(t.stato[p.e]);
    // L 22/12 (voce 62): in spagnolo la frase pulita della descrizione tradotta (prima p.d[0], che a volte è il titoletto «Características principales:» o un paragrafo lungo)
    if (p.t === 'j') { var d0 = lingua === 'es' ? ((window.DESC_T && window.DESC_T[p.id] && window.DESC_T[p.id].s[0]) || (p.d && p.d[0] && !/:\s*$/.test(p.d[0]) ? p.d[0] : '')) : ''; v = [TB().stati[p.e] || ''].filter(Boolean).concat(d0 ? [d0] : []); }
    return v.join(' · ');
  }
  // 20/12 (Luca, Swarovski): le foto non cambiano da sole; 2 foto, davanti e dietro, si passa dall'una all'altra col dito.
  // Il dietro: le foto del sito vecchio non hanno un ordine fisso; si prende la 4a (di solito la chiusura o il retro), se no l'ultima.
  function dietro(p) { return p.f.length > 3 ? p.f[3] : p.f[p.f.length - 1]; }
  // nome nelle schede piccole: breve («Solitario 1,13 ct»); se del gioiello resta solo il tipo («Anello»), meglio il nome intero su due righe
  // L 21/12 «nome lungo»: senza carati il gioiello prende tipo + pietra principale («Anello con zaffiro»); il nome intero resta nella pagina del pezzo
  // L 22/12 (voce 5): «talla esmeralda», «tallado en esmeralda», «laterales esmeralda» sono il taglio, non la pietra (12981 è uno zaffiro); aggiunto il citrino (12961)
  var TAGLIO_SMERALDO = /(talla|tallad[oa] en|laterales?) esmeralda/g;
  var PIETRE = [[/(^|[^a-z])esmeralda/, ['Esmeralda', 'Emerald', 'Smeraldo', 'Émeraude']], [/zafiro/, ['Zafiro', 'Sapphire', 'Zaffiro', 'Saphir']], [/aguamarina/, ['Aguamarina', 'Aquamarine', 'Acquamarina', 'Aigue-marine']],
    [/rub[ií]/, ['Rubí', 'Ruby', 'Rubino', 'Rubis']], [/topacio/, ['Topacio', 'Topaz', 'Topazio', 'Topaze']], [/citrino/, ['Citrino', 'Citrine', 'Citrino', 'Citrine']], [/perla/, ['Perlas', 'Pearl', 'Perle', 'Perles']], [/diamante/, ['Diamantes', 'Diamond', 'Diamanti', 'Diamants']]];
  function nomeScheda(p) {
    var nb = nomeBreve(p); if (p.t !== 'j') return nb;
    var n = p.n.toLowerCase().replace(TAGLIO_SMERALDO, ''), i = LINGUE.indexOf(lingua), tipo = null, pietra = null;
    TIPI_ARRIVI.some(function (z) { if (z[0].test(n)) { tipo = z[1][i]; return true; } return false; });
    // L 22/12 (voce 5): coi carati nel nome si aggiunge la pietra di colore, se ce n'è una sola («Orecchini con topazio 2,0 ct»: prima sembravano 2 ct di diamanti)
    if (/ct$/.test(nb)) {
      var colore = PIETRE.filter(function (z) { return z[1][0] !== 'Diamantes' && z[0].test(n); }), ct = (nb.match(/\s\S+\sct$/) || [''])[0];
      if (!tipo || colore.length !== 1 || !ct) return nb;
      pietra = colore[0][1][i];
      return (lingua === 'en' ? pietra + ' ' + tipo.toLowerCase() : tipo + (lingua === 'fr' ? ' ' : ' con ') + pietra.toLowerCase()) + ct;
    }
    PIETRE.some(function (z) { if (z[0].test(n)) { pietra = z[1][i]; return true; } return false; });
    if (!tipo || !pietra) return nomeCorto(p);
    return lingua === 'en' ? pietra + ' ' + tipo.toLowerCase() : tipo + (lingua === 'fr' ? ' ' : ' con ') + pietra.toLowerCase();
  }
  function fraseBreve(p) { var D = window.DESC_T && window.DESC_T[p.id]; return (D && D.s && D.s[LINGUE.indexOf(lingua)]) || ''; }
  function scheda(p, t) {
    var due = p.f.length > 1, nome = nomeScheda(p), dentro = carrello().indexOf(p.id) >= 0;
    var foto = '<img src="' + FOTO + p.f[0][0] + '" alt="" loading="lazy">' + (due ? '<img class="dietro" src="' + FOTO + dietro(p)[0] + '" alt="" loading="lazy">' : '');
    // 21/12 (Luca, come Tiffany): nel catalogo la scheda ha la borsa in alto a destra e i testi centrati (stile in .cat-corpo)
    // L 22/12 (voce 74): la borsa sta accanto al link, non dentro (un pulsante dentro un link non è permesso e il lettore di schermo chiamava ogni scheda «Aggiungi al carrello…»);
    // voce 4: niente borsa sui pezzi che non si comprano online (venduti, «Prezzo su richiesta»); voce 75: aria-pressed dice se il pezzo è già nel carrello
    return '<div class="risultato"><a class="ris-link" href="#/p/' + p.s + '"><span class="foto' + (due ? ' scorri-foto' : '') + '">' + foto + '</span>' + (due ? '<span class="tacche"><i class="on"></i><i></i></span>' : '<span class="tacche"></span>') +
      // 21/12 (Luca: «troppe descrizioni»): nelle anteprime solo materiale, nome breve e prezzo come nella home (Tiffany, Cartier, Bulgari fanno così); i dati stanno nella scheda del pezzo
      // computer (L 22/12 sera, Figma): nome, frase breve e prezzo; al telefono restano materiale, nome e prezzo
      (PC() ? '<b>' + esc(nome) + '</b><small class="desc">' + esc(fraseBreve(p) || materiale(p) || '') + '</small>' :
      (materiale(p) ? '<small class="mat">' + esc(materiale(p)) + '</small>' : '') + '<b>' + esc(nome) + '</b>') +
      // L 22/12 (passo L1, voce 24): un venduto ha «Vendido» al posto del prezzo (stile in .venduto, index.html)
      (p.ok ? '<span class="prezzo">' + esc(p.p > 0 ? euro(p.p) : TB().scheda.consultare) + '</span>' : '<span class="prezzo venduto">' + esc(vendutoDi(p)) + '</span>') + '</a>' +
      (compra(p) ? '<button type="button" class="tf-borsa' + (dentro ? ' preso' : '') + '" data-aggiungi="' + p.id + '" aria-pressed="' + dentro + '" aria-label="' + esc(TB().scheda.aggiungi + duePunti() + nome) + '">' + ico('borsa') + '</button>' : '') + '</div>';
  }
  // 19/12 (Luca): risultati come la lista di Swarovski: «N risultati · Filtri · Ordina per» e riquadri grandi;
  // i filtri sono quelli disegnati su Figma (04 e 05): pannello chiaro, voci chiuse che si aprono, Azzera / Mostra
  // L 22/12: qc = pezzi mostrati nei risultati della ricerca (voce 8); salvo = filtri del catalogo messi da parte mentre la ricerca è aperta (voce 46)
  var ST = { q: '', ord: 'ril', f: vuoti(), vista: 'filtri', ctx: 'cerca', baseCat: [], quanti: 24, qc: 24, salvo: null };
  function vuoti() { return { disp: false, fs: false, marca: {}, modello: {}, misura: {}, materiale: {}, cond: {}, da: '', a: '', min: '', max: '' }; }
  // L 22/12 (voce 6): la ricerca capisce le 4 lingue e non guarda accenti, trattini, barre e apostrofi. Per ogni pezzo un testo, preparato una volta sola:
  // marca, nome spagnolo, referenza, nome tradotto (NOMI_GIOIELLI, PAROLE_OROLOGI), materiali e pietre (MAT_ARRIVI, PIETRE) e tipo di gioiello, nelle 4 lingue.
  // Ogni parola cercata deve essere l'inizio di una parola del pezzo («ring» trova «rings», non «earrings»; «oro» non trova «corona»)
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  // R2 22/12 (controllo L1.7): «pendente» (in italiano 13145 ora si chiama «Ciondolo» e «pendente» dava zero) e i plurali o singolari che
  // mancavano: ogni parola cercata deve essere l'inizio di una parola del pezzo, quindi «colgantes» non trovava «colgante» e «orecchino» non
  // trovava «orecchini». Non «pendenti», che in italiano sono anche gli orecchini
  var TIPI_CERCA = [[/anillo|sortija|alianza/, 'anillo anillos sortija sortijas ring rings anello anelli bague bagues'], [/collar|colgante/, 'collar collares colgante colgantes necklace necklaces pendant pendants collana collane ciondolo ciondoli pendente collier colliers pendentif pendentifs'],
    [/pendientes/, 'pendientes earrings orecchini orecchino boucles d\'oreilles'], [/pulsera/, 'pulsera pulseras bracelet bracelets bracciale bracciali'],
    // L 22/12 (passo L1): anelli a tre pietre (13256 «trilogía», 12698 «tresillo»): «trilogy» li trovava solo per l'inglese rimasto nel nome italiano, ora corretto in «trilogia»
    [/trilog|tresillo/, 'trilogia trilogy trilogie tresillo']];
  var TESTO_C = {};
  function testo(p) {
    if (TESTO_C[p.id]) return TESTO_C[p.id];
    var n = p.n.toLowerCase(), d = (p.n + ' ' + (p.d || []).slice(0, p.t === 'j' ? 1 : 99).join(' ')).toLowerCase().replace(TAGLIO_SMERALDO, ''), v = [p.m || '', p.n, p.ref || ''];
    for (var i = 1; i < LINGUE.length; i++) v.push(nomeIn(p, i));
    MAT_ARRIVI.concat(PIETRE).forEach(function (z) { if (z[0].test(d)) v.push(z[1].join(' ')); });
    if (p.t === 'j') {
      TIPI_ARRIVI.forEach(function (z) { if (z[0].test(n)) v.push(z[1].join(' ')); });
      TIPI_CERCA.forEach(function (z) { if (z[0].test(n)) v.push(z[1]); });
    }
    return (TESTO_C[p.id] = ' ' + norm(v.join(' ')));
  }
  // L 22/12 (voce 6, ritocco R): le parole vuote delle 4 lingue (articoli, preposizioni, «e», «con», «with»...) non contano: prima «reloj de oro»,
  // «orologio in oro» e «rolex de acero» davano zero e «ring with diamonds» meno di «ring diamonds». Se la ricerca ha solo parole vuote, contano tutte
  var VUOTE = ' a al alla an and au aux avec con d da de degli dei del della delle dello des di du e ed el en et for gli i il in l la las le les lo los of para per pour the un una unas une uno unos with y ';
  // L 22/12 (voce 6, ritocco R): anche le parole generiche nelle 4 lingue («reloj rolex», «orologio rolex», «joyas de oro» davano zero).
  // Stanno a parte e contano solo da 4 lettere in su: dentro il testo del pezzo «oro» e «or» trovavano «orologio», cioè tutti gli orologi
  var GENERICHE = { r: ' reloj relojes watch watches orologio orologi montre montres', j: ' joya joyas jewel jewels jewellery jewelry gioiello gioielli bijou bijoux' };
  // L 22/12 (passo L1): i materiali di due parole («oro bianco», «white gold», «or blanc», «oro amarillo», «rose gold»...: quelli di MAT_ARRIVI e
  // PIETRE, che testo() mette sempre interi) si cercano come frase intera: prima ogni parola si cercava da sola e «oro bianco» metteva in cima un
  // Datejust in oro rosa con quadrante bianco. Le parole di 2-3 lettere che sono materiali («or», «oro») valgono solo come parola intera: prima
  // «bijoux en or» trovava anche «orecchini», «oreilles» e «orla» (contorno, in spagnolo). Preparati alla prima ricerca (MAT_ARRIVI sta più sotto)
  var MAT_FRASI = null, MAT_CORTE = null;
  function materialiCerca() {
    if (MAT_FRASI) return;
    MAT_FRASI = {}; MAT_CORTE = {};
    MAT_ARRIVI.concat(PIETRE).forEach(function (z) { z[1].forEach(function (s) { var w = norm(s).split(' '); if (w.length === 2) MAT_FRASI[w.join(' ')] = 1; else if (w.length === 1 && w[0].length <= 3) MAT_CORTE[w[0]] = 1; }); });
  }
  function base(q) {
    materialiCerca();
    var tutte = norm(q).split(' ').filter(Boolean), frasi = [], sole = [];
    for (var i = 0; i < tutte.length; i++) {
      if (i + 1 < tutte.length && MAT_FRASI[tutte[i] + ' ' + tutte[i + 1]]) { frasi.push(tutte[i] + ' ' + tutte[i + 1]); i++; }
      else sole.push(tutte[i]);
    }
    var parole = sole.filter(function (w) { return VUOTE.indexOf(' ' + w + ' ') < 0; });
    if (!parole.length && !frasi.length) parole = sole;
    return CAT.filter(function (p) {
      var s = testo(p) + ' ', g = GENERICHE[p.t] || '';
      return frasi.every(function (w) { return s.indexOf(' ' + w + ' ') >= 0; }) &&
        parole.every(function (w) { return s.indexOf(' ' + w + (MAT_CORTE[w] ? ' ' : '')) >= 0 || (w.length > 3 && g.indexOf(' ' + w) >= 0); });
    });
  }
  // il filtro Modello raggruppa per famiglia (19/12: i nomi del catalogo hanno colori e soprannomi, «Datejust con esfera negra»)
  var FAMIGLIE = ['Daytona', 'Submariner', 'Sea-Dweller', 'Sky-Dweller', 'Day-Date', 'Datejust', 'GMT-Master', 'Explorer II', 'Explorer', 'Air-King', 'Yacht-Master', 'Milgauss', 'Oyster Perpetual', 'Cellini', 'Date',
    'Big Bang', 'Classic Fusion', 'Spirit of Big Bang', 'Santos', 'Tank', 'Ballon Bleu', 'Panthère', 'Pasha', 'Aquaracer', 'Carrera', 'Monaco', 'Formula 1', 'Black Bay', 'Pelagos', 'Royal Oak', 'Nautilus', 'Aquanaut', 'Seamaster', 'Speedmaster', 'Constellation', 'Serpenti', 'Octo',
    'Land-Dweller', 'Happy Sport']; // 21/12: famiglie dei pezzi arrivati dopo il 27/11
  function modello(p) {
    if (!p.m) return '';
    // 21/12: «airking» (12902) e «air king» (13339) sono lo stesso modello: nel filtro una voce sola
    // L 22/12 (voce 59): sempre dal nome corto spagnolo, senza la marca (il nome corto può non cominciare con la marca: «Must de Cartier»)
    var s = cortoIn(p, 0); s = (s.toLowerCase().indexOf(p.m.toLowerCase()) === 0 ? s.slice(p.m.length) : s).toLowerCase().replace(/[\s-]+/g, ' ').replace(/\bairking\b/, 'air king');
    for (var i = 0; i < FAMIGLIE.length; i++) if (s.indexOf(FAMIGLIE[i].toLowerCase().replace(/-/g, ' ')) >= 0) return FAMIGLIE[i];
    var w = s.trim().split(' ')[0]; return /^[a-z]{3,}$/.test(w) ? maiuscola(w) : '';
  }
  // 21/12: le casse rettangolari hanno due misure («38 x 51»): per il filtro conta la prima
  function misura(p) { var m = parseFloat(p.mm); return !m ? '' : m < 34 ? '-33' : m < 38 ? '34-37' : m < 41 ? '38-40' : '41+'; }
  // L 21/12: descrizione corta. Via le righe che ripetono la tabella (anno, misura, modello, scatola e garanzia)
  // o la riga sotto il tasto (spedizione, garanzia, foto nostre) e le frasi pubblicitarie; il resto in un solo paragrafo
  var VIA_DESC = /^(fullset|full set|solo reloj|reloj solo|reloj y (papeles|garant)|caja y papeles|caja rolex y garant|las fotos son nuestras|todos nuestros relojes|dise[ñn]o (atemporal|elegante|distintivo)|una pieza que no puede faltar|un rolex con personalidad|a[ñn]o desconocido|\d\) ?(modelo|env[ií]o|solo reloj))/i; // ritocco R (voce 2): anche «caja y papeles» e «2) Solo reloj», che ora stanno nella riga «Scatola e documenti»
  var RIGHE_DESC = {
    quadrante: ['Esfera', 'Dial', 'Quadrante', 'Cadran'], bracciale: ['Brazalete', 'Bracelet', 'Bracciale', 'Bracelet'], cinturino: ['Correa', 'Strap', 'Cinturino', 'Bracelet'],
    lunetta: ['Bisel', 'Bezel', 'Lunetta', 'Lunette'], cassa: ['Caja', 'Case', 'Cassa', 'Boîtier'], movimento: ['Movimiento', 'Movement', 'Movimento', 'Mouvement'],
    funzioni: ['Funciones', 'Functions', 'Funzioni', 'Fonctions'], chiusura: ['Cierre', 'Clasp', 'Chiusura', 'Fermoir'], vetro: ['Cristal', 'Crystal', 'Vetro', 'Verre'],
    impermeabilita: ['Hermeticidad', 'Water resistance', 'Impermeabilità', 'Étanchéité'], pietra: ['Piedra central', 'Centre stone', 'Pietra centrale', 'Pierre centrale'],
    pietre: ['Piedras laterales', 'Side stones', 'Pietre laterali', 'Pierres latérales'], carati: ['Quilates totales', 'Total carat weight', 'Carati totali', 'Carats totaux'],
    metallo: ['Metal', 'Metal', 'Metallo', 'Métal'], peso: ['Peso', 'Weight', 'Peso', 'Poids'], misura: ['Medida', 'Size', 'Misura', 'Taille'], stile: ['Estilo', 'Style', 'Stile', 'Style'],
    materiale: ['Material', 'Material', 'Materiale', 'Matière'], altro: ['Detalle', 'Detail', 'Dettaglio', 'Détail']
  };
  // descrizione tradotta del pezzo, se c'è: { frase, righe [[nome, valore]] } nella lingua scelta
  function descTradotta(p) {
    var t = window.DESC_T && window.DESC_T[p.id], i = LINGUE.indexOf(lingua);
    if (!t || i < 0) return null;
    return { frase: t.s[i] || t.s[0], righe: (t.r || []).filter(function (z) { return RIGHE_DESC[z[0]]; }).map(function (z) { return [RIGHE_DESC[z[0]][i], z[1 + i] || z[1], z[0]]; }) };
  }
  // L 21/12 (come Bulgari): icone delle righe nella scheda «Dettagli del prodotto»
  var ICO_RIGHE = {
    marca: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.3"/>', diametro: '<rect x="2.5" y="8" width="19" height="8" rx="1"/><path d="M6 8v3M9.5 8v4M13 8v3M16.5 8v4"/>',
    anno: '<rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>', stato: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    carte: '<path d="M3.5 8 12 4l8.5 4v8L12 20l-8.5-4z"/><path d="M3.5 8 12 12l8.5-4M12 12v8"/>', quadrante: '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',
    bracciale: '<rect x="7" y="2.5" width="10" height="5" rx="1"/><rect x="7" y="9.5" width="10" height="5" rx="1"/><rect x="7" y="16.5" width="10" height="5" rx="1"/>', cinturino: '<path d="M8 2.5h8v19H8z"/><path d="M8 13h8"/>',
    lunetta: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5.5"/>', cassa: '<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M8 6V3M16 6V3M8 18v3M16 18v3"/>',
    movimento: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    funzioni: '<circle cx="12" cy="12" r="8.5"/><rect x="14" y="10.5" width="3.5" height="3" rx=".5"/><path d="M12 12V7"/>', chiusura: '<rect x="5" y="10.5" width="14" height="10" rx="1.5"/><path d="M8 10.5v-3a4 4 0 0 1 8 0v3"/>',
    vetro: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 9.5l3-3M9 13l5.5-5.5"/>', impermeabilita: '<path d="M12 3.5s6 6.6 6 10.5a6 6 0 0 1-12 0c0-3.9 6-10.5 6-10.5z"/>',
    pietra: '<path d="M6 4h12l3.5 5L12 20.5 2.5 9z"/><path d="M2.5 9h19M9 4l3 16.5L15 4"/>', pietre: '<path d="M3.5 10h7l-3.5 5zM13.5 10h7l-3.5 5z"/><path d="M4.5 10l1-2h3l1 2M14.5 10l1-2h3l1 2"/>',
    carati: '<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-2.5 6h5zM19 7l-2.5 6h5z"/>', metallo: '<path d="M3 19h18l-2.5-5h-13z"/><path d="M7.5 14l2-4h5l2 4"/>',
    peso: '<path d="M6.5 8h11l2.5 12.5H4z"/><circle cx="12" cy="5" r="2.2"/>', misura: '<rect x="2.5" y="8" width="19" height="8" rx="1"/><path d="M6 8v3M9.5 8v4M13 8v3M16.5 8v4"/>',
    stile: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>', materiale: '<path d="M12 4l8.5 4.5L12 13 3.5 8.5z"/><path d="M3.5 12.5 12 17l8.5-4.5"/>',
    altro: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>'
  };
  function icoRiga(k) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ' + P + '>' + (ICO_RIGHE[k] || ICO_RIGHE.altro) + '</svg>'; }
  // sottotitolo grigio sotto il nome (come «Vitello | Oro chiaro» di Bulgari): colore del quadrante, dalla descrizione tradotta
  function quadranteBreve(p) {
    var d = window.DESC_T && window.DESC_T[p.id], i = LINGUE.indexOf(lingua); if (!d || i < 0) return '';
    var r = (d.r || []).filter(function (z) { return z[0] === 'quadrante'; })[0]; if (!r) return '';
    var v = String(r[1 + i] || r[1]).split(',')[0].trim(); if (!v || v.length > 22) return '';
    return lingua === 'en' ? v + ' dial' : (({ es: 'Esfera ', it: 'Quadrante ', fr: 'Cadran ' })[lingua] || 'Esfera ') + v.charAt(0).toLowerCase() + v.slice(1);
  }
  var BULGARI_T = {
    es: { dett: 'Detalles del producto', trova: 'Encuentra la boutique', info: ['¿Necesitas más información?', 'Nuestros expertos están a tu disposición para cualquier consulta. Pide cita en la boutique para un asesoramiento personalizado.', 'Contacto'] },
    en: { dett: 'Product details', trova: 'Find the boutique', info: ['Need more information?', 'Our experts are at your disposal for any question. Book an appointment at the boutique for personal advice.', 'Contact'] },
    it: { dett: 'Dettagli del prodotto', trova: 'Trova la boutique', info: ['Hai bisogno di ulteriori informazioni?', 'I nostri esperti sono a tua disposizione per qualsiasi informazione. Prenota un appuntamento in boutique per una consulenza personalizzata.', 'Contatti'] },
    fr: { dett: 'Détails du produit', trova: 'Trouver la boutique', info: ['Besoin de plus d\'informations ?', 'Nos experts sont à votre disposition pour toute question. Prenez rendez-vous en boutique pour un conseil personnalisé.', 'Contact'] }
  };
  // L 21/12 («la prima cosa da sapere: quarzo o automatico?»): movimento dalla descrizione tradotta;
  // Rolex e Tudor del catalogo sono tutti automatici (controllato referenza per referenza il 21/12). Gli altri senza dato: niente, finché Nunzio non conferma
  var MOV_AUTO = ['Automático', 'Automatic', 'Automatico', 'Automatique'];
  function movimento(p, lungo) {
    if (p.t !== 'r') return '';
    var d = window.DESC_T && window.DESC_T[p.id], i = Math.max(0, LINGUE.indexOf(lingua));
    var r = d && (d.r || []).filter(function (z) { return z[0] === 'movimento'; })[0];
    if (r) { var v = String(r[1 + i] || r[1]); return !lungo && /^autom/i.test(v) ? MOV_AUTO[i] : v; }
    return /^(rolex|tudor)$/i.test(p.m) ? MOV_AUTO[i] : '';
  }
  // L 21/12 (come le «Creazioni correlate» di Bulgari): sempre 4 pezzi; prima la stessa marca, poi i più simili (famiglia, materiale, tipo, pietra, prezzo)
  function tipoDi(z, L) { var n = z.n.toLowerCase(), r = ''; L.some(function (y) { if (y[0].test(n)) { r = y[1][0]; return true; } return false; }); return r; }
  function correlati(p) {
    var fam = modello(p), mat = materiale(p), tipo = tipoDi(p, TIPI_ARRIVI), pie = tipoDi(p, PIETRE);
    function punti(z) {
      var s = (p.m && z.m === p.m ? 100 : 0) + (z.ok ? 1000 : 0); // L 22/12 (passo L1, voce 24): i venduti sempre dopo i disponibili (prima +20)
      if (p.t === 'r' && fam && modello(z) === fam) s += 10;
      if (p.t === 'j' && tipo && tipoDi(z, TIPI_ARRIVI) === tipo) s += 10;
      if (p.t === 'j' && pie && tipoDi(z, PIETRE) === pie) s += 5;
      if (mat && materiale(z) === mat) s += 5;
      s -= p.p > 0 && z.p > 0 ? Math.min(10, Math.abs(Math.log(z.p / p.p)) * 4) : 5;
      return s;
    }
    return CAT.filter(function (z) { return z !== p && z.t === p.t; }).map(function (z) { return [punti(z), z]; })
      .sort(function (x, y) { return y[0] - x[0]; }).slice(0, 4).map(function (z) { return z[1]; });
  }
  // L 21/12 (come Bulgari, senza il loro video): sotto i link nome, descrizione con «Leggi di più», poi Spedizione, Garanzia e Domande frequenti
  var SOTTO_B = {
    es: { leggi: 'Leer más', sped: 'Envío y recogida', gar: 'Garantía y autenticidad' },
    en: { leggi: 'Read more', sped: 'Shipping and collection', gar: 'Warranty and authenticity' },
    it: { leggi: 'Leggi di più', sped: 'Spedizione e ritiro', gar: 'Garanzia e autenticità' },
    fr: { leggi: 'Lire la suite', sped: 'Livraison et retrait', gar: 'Garantie et authenticité' }
  };
  function domandeR(voci) { return voci.map(function (v) { return v ? '<div class="dom-r"><b>' + esc(v[0]) + '</b><p>' + esc(v[1]) + '</p></div>' : ''; }).join(''); }
  // L 22/12 (voce 2, ritocco R): riconosce anche «2) Solo reloj.» (12209, 9773, 9322: prima la scheda diceva «Chiedici»)
  function soloOrologio(p) { return (p.d || []).some(function (s) { return /^(\d\)\s*)?(solo reloj|reloj solo)/i.test(s.trim()); }); }
  // riga «Scatola e documenti» degli orologi. L 22/12 (voce 2, ritocco R): oltre a «Fullset» e «Solo reloj» il negozio scrive «Reloj y papeles»
  // (orologio e documenti, senza scatola: 9 orologi, tra cui 12491 e 12484 che prima erano «Fullset») e «caja y papeles» (11146: scatola e
  // documenti); prima diventavano tutti e due «Chiedici». Le parole di SCHEDA_H.carte sono da far confermare a Luca
  // L 22/12 (passo L1): «con scatola e documenti» = fullset del negozio (p.fs) o «caja y papeles» nella descrizione (11146). La usano la riga
  // della scheda (carte()) e il filtro «Caja y papeles» (passa(), corpoFiltri()), così dicono la stessa cosa (prima il filtro guardava solo p.fs
  // e 11146, «Sí» nella scheda, col filtro non usciva). «Reloj y papeles» (orologio e documenti, senza scatola) non conta per il filtro: si chiama
  // «Caja y papeles» e chi lo usa cerca il set completo; nella scheda quei pezzi restano «Reloj y papeles»
  function righeDesc(p) { return (p.d || []).map(function (s) { return s.trim().replace(/^\d\)\s*/, ''); }); }
  function conScatola(p) { return !!p.fs || righeDesc(p).some(function (s) { return /^caja y papeles/i.test(s); }); }
  function carte(p, H, S) {
    if (conScatola(p)) return S.si;
    if (righeDesc(p).some(function (s) { return /^reloj y papeles/i.test(s); })) return H.carte;
    return soloOrologio(p) ? H.solo : S.nonIndicato;
  }
  function descBreve(p) {
    var d = (p.d || []).map(function (s) { return s.replace(/\*/g, '').trim(); }).filter(Boolean);
    if (d.length < 2) return d;
    var resto = d.slice(1);
    if (p.t === 'r') resto = resto.filter(function (s) {
      if (VIA_DESC.test(s)) return false;
      if (p.ano && /^a[ñn]o:?\s*\d{4}\.?$/i.test(s)) return false;
      if (p.ref && /^modelo:?\s/i.test(s) && s.length < 40) return false;
      if (p.mm && /^(di[aá]metro|tama[ñn]o|caja)\b[^.]{0,30}\d+\s?mm\.?$/i.test(s)) return false;
      return true;
    });
    else {
      // gioielli: se c'è l'elenco dei dettagli (Peso, Piedra, Metal…), restano la prima frase e i dettagli; via i paragrafi di racconto
      var chiavi = resto.filter(function (s) { return /^[^:.]{2,28}:\s*\S/.test(s); });
      if (chiavi.length >= 2) resto = chiavi;
      resto = resto.filter(function (s) { return !/^detalles:?$/i.test(s); });
    }
    return resto.length ? [d[0], resto.map(function (s) { return /[.!?]$/.test(s) ? s : s + '.'; }).join(' ')] : [d[0]];
  }
  // L 21/12: il filtro Materiale mostrava «undefined»: c'erano due function materiale() e vinceva quella delle schede (testi, non chiavi). Questa ora ha un nome suo.
  function matFiltro(p) {
    var s = (p.n + ' ' + (p.d || []).join(' ')).toLowerCase();
    // L 22/12 (voce 9): conta cosa c'è nel testo, non la prima parola trovata (prima «Oro rosa … brazalete de acero» finiva sotto Oro e i gioielli «Bicolor» non uscivano mai)
    var ac = /acero|bicolor/.test(s), au = /\boro\b|bicolor/.test(s);
    if (p.t === 'j') return au ? 'oro' : '';
    return ac && au ? 'acciaio-oro' : ac ? 'acciaio' : au ? 'oro' : '';
  }
  function decennio(p) { var a = +p.ano; return a ? String(Math.floor(a / 10) * 10) : ''; }
  var GRUPPI = [['marca', function (p) { return p.m; }], ['modello', modello], ['misura', misura], ['materiale', matFiltro], ['cond', function (p) { return p.e; }]];
  function passa(p, f, salta) {
    if (f.disp && !p.ok) return false;
    if (f.fs && !conScatola(p)) return false; // L 22/12 (passo L1): stessa regola della riga «Scatola e documenti» della scheda
    // L 22/12 (voce 10): con un prezzo minimo o massimo i pezzi «Prezzo su richiesta» non escono (prima contavano come 0 €)
    if ((f.min !== '' || f.max !== '') && !(p.p > 0)) return false;
    if (f.min !== '' && p.p < +f.min) return false;
    if (f.max !== '' && p.p > +f.max) return false;
    // 19/12 (Luca): anno con una barra a due cursori; senza anno il pezzo esce solo se la barra è tutta aperta
    if (f.da !== '' || f.a !== '') { var y = +p.ano; if (!y || (f.da !== '' && y < +f.da) || (f.a !== '' && y > +f.a)) return false; }
    return GRUPPI.every(function (g) {
      var sel = Object.keys(f[g[0]]); if (g[0] === salta || !sel.length) return true;
      var v = g[1](p);
      // 19/12 (Luca): niente casella «Acciaio e oro»: i bicolore escono scegliendo insieme Acciaio e Oro
      if (g[0] === 'materiale' && v === 'acciaio-oro') return sel.indexOf('acciaio') >= 0 && sel.indexOf('oro') >= 0;
      return sel.indexOf(v) >= 0;
    });
  }
  function ordina(l) {
    var o = ST.ord, c = l.slice();
    if (o === 'pa') c.sort(function (a, b) { return a.p - b.p; });
    if (o === 'pd') c.sort(function (a, b) { return b.p - a.p; });
    if (o === 'nu') c.sort(function (a, b) { return b.id - a.id; });
    if (o === 'an') c.sort(function (a, b) { return (+b.ano || 0) - (+a.ano || 0); });
    // L 21/12: in «Rilevanza» i pezzi con «Prezzo su richiesta» vanno in fondo, così le pagine Orologi e Gioielli partono come il negozio
    // L 22/12 (voce 10): in fondo con tutti gli ordini (in «Prezzo crescente» venivano per primi, come se costassero 0 €); tra loro resta l'ordine scelto
    // L 22/12 (passo L1, voce 24): i venduti ancora più in fondo, dopo anche i «su richiesta» (che sono disponibili), con ogni ordine
    var disp = c.filter(function (p) { return p.ok; });
    return disp.filter(function (p) { return p.p > 0; }).concat(disp.filter(function (p) { return !(p.p > 0); }), c.filter(function (p) { return !p.ok; }));
  }
  function attivi() { var f = ST.f, n = (f.da !== '' || f.a !== '' ? 1 : 0) + (f.fs ? 1 : 0) + (f.min !== '' || f.max !== '' ? 1 : 0); GRUPPI.forEach(function (g) { if (Object.keys(f[g[0]]).length) n++; }); return n; }
  // L 22/12 (voce 63): con soli gioielli lo stato si scrive come nella pagina del gioiello (TB().stati; in francese «Neuve» era pensato per «montre»)
  function etichettaValore(g, v, t, soloJ) {
    if (g === 'cond') return (soloJ ? TB().stati[v] : t.stato[v]) || v;
    if (g === 'materiale') return t.fil.mat[v];
    if (g === 'misura') return v.charAt(0) === '-' ? '< 34 mm' : v.replace('+', '') + (v.indexOf('+') > 0 ? '+ mm' : ' mm');
    if (g === 'anno') return v + ' – ' + (+v + 9);
    return v;
  }
  // 19/12 (Luca, come Swarovski): a metà lista un cartellone a tutta riga per il pezzo che Nunzio vuole spingere.
  // Finché Nunzio non sceglie gli «In evidenza», va il pezzo più caro tra quelli trovati e non già nei primi 6.
  // video dei pezzi in evidenza: numero del prodotto → nome del file in video/ (si riempie quando Nunzio manda un video per pezzo)
  // 21/12 prova: girato 11 (1,5-8,0 s, Nunzio mostra un Datejust) che finisce sull'Explorer I 13168 (guanto tolto con ChatGPT il 20/12) su fondo bianco.
  // Da sostituire con un video e una foto veri per ogni pezzo in evidenza.
  // L 21/12: anello 13242 = video Seedance (senza l'inquadratura dall'alto e senza audio); poi L: alla fine come l'orologio, dissolvenza sull'anello scontornato su fondo colorato (champagne)
  var VIDEO_EVIDENZA = { 13168: 'evidenza-13168', 13242: 'evidenza-13242' };
  var BIANCO_EVIDENZA = { 13168: 'img/evidenza/orologio-13168.webp', 13242: 'img/evidenza/anello-13242.webp' };
  // L 21/12: fondo del riquadro = colore del quadrante molto sbiadito (l'immagine è trasparente, il colore lo mette il CSS); Explorer = quadrante nero
  var QUADRANTE_EVIDENZA = { 13168: '#15171B', 13242: '#9A7B5C' };
  // L 21/12 («sul finale ruota leggermente, o un'animazione leggera»): pezzi con l'ombra a parte = alla fine il pezzo galleggia, gira appena e un riflesso ci passa sopra
  var OMBRA_EVIDENZA = { 13242: 'img/evidenza/anello-13242-ombra.webp' };
  // L 22/12: solo prova grafica per Nunzio, stesso video per tutti, da sostituire con i video veri che manderà.
  // Luca: un riquadro grande col video ogni 8 quadrati piccoli, anche per gli anelli, «solo ai fini di rappresentazione grafica». Per far vedere a
  // Nunzio come verrebbe il sito, questi pezzi usano il video di oggi (orologi: quello di 13168; anelli: quello di 13242), ma alla fine compare
  // grande il LORO pezzo scontornato, sul LORO fondo, con frase, nome, descrizione e link loro. Poi si chiedono a Nunzio i video dei pezzi che vuole.
  // Valgono solo nelle liste (catalogo e risultati della ricerca, vedi grigliaConGrande): il negozio (#/tienda) resta com'era, con 13168 e 13242.
  // Immagini del 22/12 (passo G-img) con la stessa resa di 13168 e 13242; fondo: orologi col colore del quadrante, anelli champagne come 13242.
  // G-rit-1: 13215 e 13479 rifatte più piccole (pezzo alto 70% e 76% invece di 82%, script/G-rit-1-orologi.py): il loro bracciale arrivava fino in
  // fondo al riquadro e il nome del pezzo, in basso a destra, ci finiva sopra.
  // Sul dominio vero NON vanno (il video non è del pezzo): prepara-dominio.sh si ferma finché questa mappa non è vuota, cioè {}. Non cambiarle
  // nome: lo script la cerca così. Quando arriva il video vero di un pezzo, il pezzo passa nelle quattro mappe qui sopra e si toglie da qui.
  var ESEMPI_EVIDENZA = {
    13215: { video: 'evidenza-13168', bianco: 'img/evidenza/orologio-13215.webp', quadrante: '#112547' }, // Tag Heuer Aquaracer 43 mm, quadrante blu
    13447: { video: 'evidenza-13168', bianco: 'img/evidenza/orologio-13447.webp', quadrante: '#074E1D' }, // Cartier Santos 100 XL, verde dei numeri romani
    13455: { video: 'evidenza-13168', bianco: 'img/evidenza/orologio-13455.webp', quadrante: '#B5AE96' }, // Cartier Must 21, crema del quadrante più scuro
    13479: { video: 'evidenza-13168', bianco: 'img/evidenza/orologio-13479.webp', quadrante: '#15171B' }, // Omega Speedmaster, nero come l'Explorer
    13230: { video: 'evidenza-13242', bianco: 'img/evidenza/anello-13230.webp', ombra: 'img/evidenza/anello-13230-ombra.webp', quadrante: '#9A7B5C' }, // solitario 0,35 ct
    13234: { video: 'evidenza-13242', bianco: 'img/evidenza/anello-13234.webp', ombra: 'img/evidenza/anello-13234-ombra.webp', quadrante: '#9A7B5C' }, // solitario 0,30 ct
    13238: { video: 'evidenza-13242', bianco: 'img/evidenza/anello-13238.webp', ombra: 'img/evidenza/anello-13238-ombra.webp', quadrante: '#9A7B5C' }, // solitario 0,44 ct
    13249: { video: 'evidenza-13242', bianco: 'img/evidenza/anello-13249.webp', ombra: 'img/evidenza/anello-13249-ombra.webp', quadrante: '#9A7B5C' }, // solitario vintage 0,86 ct
    13256: { video: 'evidenza-13242', bianco: 'img/evidenza/anello-13256.webp', ombra: 'img/evidenza/anello-13256-ombra.webp', quadrante: '#9A7B5C' } // trilogía 0,75 ct
  };
  // dati del riquadro col video di un pezzo (video, immagine della fine, fondo, ombra): quelli veri; con esempi = true anche quelli di esempio
  function evidenzaDi(id, esempi) {
    if (VIDEO_EVIDENZA[id]) return { video: VIDEO_EVIDENZA[id], bianco: BIANCO_EVIDENZA[id], quadrante: QUADRANTE_EVIDENZA[id], ombra: OMBRA_EVIDENZA[id] };
    return (esempi && ESEMPI_EVIDENZA[id]) || null;
  }
  // pezzo grande: prima uno in evidenza (con video), se no il più caro
  function grandeDi(lista) {
    lista = lista.filter(function (p) { return p.ok; }); // L 22/12 (passo L1, voce 24): un venduto non va mai nel riquadro grande
    if (!lista.length) return null;
    for (var i = 0; i < lista.length; i++) if (VIDEO_EVIDENZA[lista[i].id]) return lista[i];
    return lista.reduce(function (a, b) { return b.p > a.p ? b : a; });
  }
  // L 21/12: la pagina Orologi (e Gioielli, e i risultati) mostra lo stesso pezzo grande del negozio: quello col video, dopo i primi 4,
  // tolto dalla griglia perché non compaia due volte. Se i filtri lo escludono, va il più caro dopo i primi 8, come nel negozio.
  // L 22/12 (griglia video, prova grafica per Nunzio): nelle liste non più un riquadro solo dopo la 4a scheda, ma uno dopo ogni 8 schede piccole
  // (dopo l'8a, la 16a, la 24a...). Il primo riquadro mostra il primo pezzo col video della lista, il secondo il secondo e così via: prima quelli
  // veri (VIDEO_EVIDENZA), poi quelli di esempio (ESEMPI_EVIDENZA) nell'ordine della lista; solo pezzi disponibili. Un pezzo in un riquadro non è
  // anche una scheda piccola. Finiti i pezzi col video, niente più riquadri; un pezzo col video che non trova posto (la lista finisce prima della
  // sua ottava scheda) resta una scheda piccola. Con meno di 8 schede piccole il riquadro va in fondo, ma dopo un numero pari di schede
  // (G-rit-1 22/12: il riquadro prende tutta la riga, e dopo un numero dispari l'ultima scheda restava da sola con una casella vuota accanto):
  // con 7 schede va dopo la 6a, con 5 dopo la 4a, con 1 prima; l'ultima scheda resta sotto, da sola, come fine della lista. Lista senza
  // pezzi col video: resta il riquadro di ripiego, la foto del più caro dopo i primi 8 (grandeDi), uno solo, dopo l'8a scheda.
  var OGNI_GRANDE = 8;
  // computer (L 22/12 sera, Figma): schede a 3 per riga; il primo riquadro dopo la prima fila (3 schede), gli altri ogni 3 file (9 schede: dopo la
  // 12a, la 21a...), così le file restano piene. PRIMA_PC + 9 x (R - 1) schede piccole più R riquadri stanno in una lista di almeno 10 x R - 6 pezzi
  var PRIMA_PC = 3, OGNI_PC = 9;
  function postoGrande(k) { return PC() ? PRIMA_PC + (k - 1) * OGNI_PC : k * OGNI_GRANDE; }
  // pezzi dei riquadri di una lista, in ordine. Si contano su tutta la lista e non solo sulla parte mostrata, così con «Mostra altri» un pezzo non
  // passa da scheda piccola a riquadro. Ogni riquadro vuole 8 schede piccole prima di sé: R riquadri stanno in una lista di almeno 9 x R pezzi
  function grandiLista(l) {
    var veri = [], esempi = [];
    l.forEach(function (p) { if (p.ok) { if (VIDEO_EVIDENZA[p.id]) veri.push(p); else if (ESEMPI_EVIDENZA[p.id]) esempi.push(p); } });
    var cv = veri.concat(esempi);
    if (cv.length) return cv.slice(0, l.length > postoGrande(1) ? (PC() ? Math.floor((l.length + 6) / 10) : Math.floor(l.length / (OGNI_GRANDE + 1))) : 1);
    var g = l.length > postoGrande(1) ? grandeDi(l.slice(postoGrande(1))) : null;
    return g ? [g] : [];
  }
  // le schede piccole da mostrare (le prime n), i riquadri al loro posto (dopo[k] = riquadro che segue la k-esima scheda) e i pezzi non ancora mostrati
  function pianoLista(l, n) {
    var g = grandiLista(l), piccoli = l.filter(function (p) { return g.indexOf(p) < 0; }), r = piccoli.slice(0, n), dopo = {}, visti = 0;
    if (piccoli.length < postoGrande(1)) { if (g.length && r.length === piccoli.length) { dopo[r.length - r.length % (PC() ? 3 : 2)] = g[0]; visti = 1; } }
    else for (var k = 1; k <= g.length && postoGrande(k) <= r.length; k++) { dopo[postoGrande(k)] = g[k - 1]; visti++; }
    return { r: r, dopo: dopo, resto: l.length - r.length - visti };
  }
  // G-rit-1 22/12: solo il primo riquadro della lista prepara il suo video all'apertura (preload="metadata", come prima); gli altri, più in basso,
  // lo chiedono quando entrano nello schermo e partono (preload="none"). Prima i 3 riquadri delle prime 24 schede scaricavano subito lo stesso
  // video tutti e 3, anche fuori schermo (con una rete veloce il file intero 3 volte). Il negozio (#/tienda) non passa da qui e non cambia
  function grigliaConGrande(l, n, t) {
    var pl = pianoLista(l, n), h = '', k = 0;
    for (var i = 0; i <= pl.r.length; i++) h += (pl.dopo[i] ? cartellonePezzo(pl.dopo[i], t, true, k++ > 0) : '') + (i < pl.r.length ? scheda(pl.r[i], t) : '');
    return h;
  }
  // L 22/12 (voci 8 e 48): «Mostra altri (N)» conta anche il riquadro grande, che è un pezzo della lista; lo stesso tasto serve al catalogo e alla ricerca
  // L 22/12 (griglia video): N = pezzi della lista non ancora mostrati, né come schede piccole né nei riquadri
  function tastoAltri(l, n) { var resto = pianoLista(l, n).resto; return resto > 0 ? '<button type="button" class="btn-largo" data-altri>' + esc(X().altri) + ' (' + resto + ')</button>' : ''; }
  function cartellone(lista, t) {
    var resto = lista.slice(6); if (!resto.length) return '';
    return cartellonePezzo(grandeDi(resto), t);
  }
  // L 22/12 (griglia video): immagine della fine, fondo e ombra arrivano da evidenzaDi (pezzo vero o di esempio)
  function fineEvidenza(ev) {
    var q = ev.quadrante || '#15171B', u = ev.bianco + '?v=' + VER_VIDEO, om = ev.ombra;
    if (!om) return '<img class="cart-bianco" src="' + u + '" alt="" loading="lazy" style="--q:' + q + '">';
    return '<span class="cart-bianco cart-vivo" style="--q:' + q + '"><img class="cart-ombra" src="' + om + '?v=' + VER_VIDEO + '" alt="" loading="lazy">' +
      '<span class="cart-pezzo"><img src="' + u + '" alt="" loading="lazy"><i class="cart-luce" style="-webkit-mask-image:url(' + u + ');mask-image:url(' + u + ')"></i></span></span>';
  }
  // L 21/12: frasi al posto di «Lasciati consigliare» sempre uguale; set di 12 scelto da Luca («prendiamo queste intanto come set di scelte»).
  // Ogni pezzo ha la sua (numero del prodotto % 12). Posto 4 = Explorer 13168, posto 6 = anello 13242.
  // R3 22/12 (scelta a di Luca): ai posti 5 e 7 c'erano due frasi su desideri e vendite che non potevamo provare (non abbiamo dati di
  // vendita: pezzi unici usati). Al posto 5 ora «La selección de Nunzio», vera: Nunzio sceglie e compra ogni pezzo che vende (il suo nome è
  // ammesso solo dentro queste 4 frasi: eccezione col motivo in anteprima-strumenti/prepara-dominio.sh); al posto 7 «El detalle que marca la diferencia» (in inglese «The detail that matters»: «…that makes the difference» andava su 3 righe sul telefono; Claude 22/12, traduzioni delegate da L).
  var FRASI_EVIDENZA = {
    es: ['Nuestra selección de autor', 'Piezas de excelencia', 'Obras maestras por descubrir', 'En primer plano', 'Iconos de estilo atemporal', 'La selección de Nunzio', 'Un gesto que perdura', 'El detalle que marca la diferencia', 'Seleccionados para ti', 'Pensados para emocionar', 'Para tus ocasiones especiales', 'Para celebrar a quien amas'],
    en: ['Our signature selection', 'Pieces of excellence', 'Masterpieces to discover', 'In the spotlight', 'Timeless style icons', 'Nunzio\'s selection', 'A gesture that lasts', 'The detail that matters', 'Curated for you', 'Made to move you', 'Chosen for your occasions', 'To celebrate the ones you love'],
    it: ['La nostra selezione d\'autore', 'Scelte d\'eccellenza', 'Capolavori da scoprire', 'In primo piano', 'Icone di stile senza tempo', 'La selezione di Nunzio', 'Un gesto che resta', 'Il dettaglio che fa la differenza', 'Curati per te', 'Pensati per emozionare', 'Scelti per le tue occasioni', 'Per celebrare chi ami'],
    fr: ['Notre sélection signature', 'Des choix d\'exception', 'Chefs-d\'œuvre à découvrir', 'À la une', 'Icônes d\'un style intemporel', 'La sélection de Nunzio', 'Un geste qui reste', 'Le détail qui fait la différence', 'Sélectionnés pour vous', 'Pensés pour émouvoir', 'Choisis pour vos occasions', 'Pour célébrer ceux que vous aimez']
  };
  // L 21/12 (v84): frase grande «tutta su una riga» (tit=riga) oppure su 2 righe più larga, con più spazio tra lettere e parole (tit=largo, di partenza)
  // L 21/12: riga piccola sopra la frase solo col nome della collezione o del set, se Nunzio ce lo dice (DA-CHIEDERE punto 13); se no niente. Es.: { 13242: 'Collezione …' }
  var COLLEZIONE_EVIDENZA = {};
  var TIT_EVIDENZA = (location.search.match(/[?&]tit=(riga|largo)/) || [])[1] || 'largo';
  // G-rit-1 22/12 (griglia video): con id % 12 13479, 13455 e 13215 avevano tutti la frase 3 («En primer plano»: 3 dei 5 riquadri di #/relojes, due
  // di fila) e 13230 la 6 come 13242. Ai pezzi che si scontravano un posto scelto tra quelli che nessuno usava (0, 5, 9, 11): così gli 11 riquadri
  // (2 veri e 9 di esempio) hanno 11 frasi diverse in ogni lista e in ogni ordine. 13168 (posto 4) e 13242 (posto 6) restano come nel negozio
  var POSTO_FRASE = { 13479: 0, 13455: 9, 13230: 11 };
  function fraseEvidenza(id) { var l = FRASI_EVIDENZA[lingua] || FRASI_EVIDENZA.es, k = POSTO_FRASE[id]; return l[(k === undefined ? id : k) % l.length]; }
  // G-rit-2 22/12 (controllo G-ver-1, problema 7): nel nome dei riquadri di esempio il numero resta sulla riga della sua unità («0,86 ct»,
  // «18 carats»). Con text-wrap:balance «0,86» finiva in fondo a una riga e «ct» all'inizio della seguente (13249 in italiano, 13230, 13234
  // e 13238 in francese al telefono). Lo spazio che non va a capo è l'entità HTML nbsp (nel file nessun carattere U+00A0). Solo negli
  // esempi, come balance: il riquadro vero 13242 ha lo stesso difetto («1,13 | ct» al telefono in spagnolo), ma lì cambierebbero anche la
  // home e il negozio: lo decide Luca
  function nomeEsempio(p) { return esc(nomeCorto(p)).replace(/(\d) (ct|mm|carats)\b/g, '$1&nbsp;$2'); }
  // L 22/12 18:40 (come Swarovski): al computer il pezzo in evidenza è una fascia divisa in due: a sinistra nome, descrizione, prezzo e i due
  // pulsanti (carrello, dettagli = la pagina del pezzo con tutte le foto), a destra il video verticale che finisce sul pezzo scontornato
  var DETTAGLI = { es: 'Ver detalles', en: 'View details', it: 'Mostra dettagli', fr: 'Voir les détails' };
  function vetrinaPezzo(p, t, esempi, tardi) {
    var ev = evidenzaDi(p.id, esempi), vn = ev && ev.video, S = TB().scheda, dentro = carrello().indexOf(p.id) >= 0, via = '#/p/' + p.s, nome = esempi && !VIDEO_EVIDENZA[p.id] ? nomeEsempio : function (z) { return esc(nomeCorto(z)); };
    var frase = fraseBreve(p), dati = p.t === 'j' ? materiale(p) : descrizione(p, t);
    var media = vn ? '<video src="video/' + vn + '.mp4?v=' + VER_VIDEO + '" poster="video/' + vn + '.jpg?v=' + VER_VIDEO + '" muted playsinline preload="' + (tardi ? 'none' : 'metadata') + '" aria-hidden="true"></video>' + (ev.bianco ? fineEvidenza(ev) : '')
      : '<img src="' + FOTO + p.f[0][0] + '" alt="" loading="lazy">';
    return '<section class="vetrina"><div class="vetrina-testo"><p class="etichetta">' + esc(vn ? fraseEvidenza(p.id) : t.evidenza) + '</p><h2>' + (p.t === 'j' ? esc(nomeScheda(p)) : nome(p)) + '</h2>' +
      (frase ? '<p class="vetrina-desc">' + esc(frase) + '</p>' : '') + (dati ? '<p class="vetrina-dati">' + esc(dati) + '</p>' : '') + (p.p > 0 ? '<p class="vetrina-prezzo">' + esc(euro(p.p)) + '</p>' : '') +
      '<div class="vetrina-tasti">' + (compra(p) ? '<button type="button" class="btn" data-aggiungi="' + p.id + '">' + esc(dentro ? S.aggiunto : S.aggiungi) + '</button>' : '') +
      '<a class="btn vetrina-det" href="' + via + '">' + esc(DETTAGLI[lingua] || DETTAGLI.es) + '</a></div></div>' +
      '<a class="cartellone' + (vn ? ' con-video' : '') + '" href="' + via + '" aria-label="' + esc(nomeCorto(p)) + '"><span class="foto">' + media + '</span></a></section>';
  }
  function cartellonePezzo(p, t, esempi, tardi) {
    if (PC()) return vetrinaPezzo(p, t, esempi, tardi);
    // 21/12 (Luca): i pezzi in evidenza hanno il video di Nunzio che li mostra; alla fine dissolvenza sul pezzo scontornato su fondo bianco,
    // sopra «In evidenza», in basso a destra nome e caratteristiche, tutto sopra il video. Gli altri pezzi restano con la foto e «Scoprilo».
    // L 22/12 (griglia video): esempi = true solo dalle liste (grigliaConGrande), dove valgono anche i riquadri di esempio; il negozio non lo passa
    // G-rit-1 22/12: tardi = true per i riquadri della lista dopo il primo (video chiesto solo quando si vede, vedi grigliaConGrande). Nei riquadri
    // di esempio il nome va a capo in righe di lunghezza simile (text-wrap:balance): «TAG Heuer Aquaracer calibre 5» lasciava il «5» da solo
    // sulla seconda riga. Solo negli esempi, così i riquadri veri (13168, 13242) e la home restano come sono
    var ev = evidenzaDi(p.id, esempi), vn = ev && ev.video;
    if (vn) {
      var bi = ev.bianco;
      return '<a class="cartellone con-video" href="#/p/' + p.s + '"><span class="foto"><video src="video/' + vn + '.mp4?v=' + VER_VIDEO + '" poster="video/' + vn + '.jpg?v=' + VER_VIDEO + '" muted playsinline preload="' + (tardi ? 'none' : 'metadata') + '" aria-hidden="true"></video>' +
        (bi ? fineEvidenza(ev) : '') + '<span class="cart-velo"></span>' +
        '<span class="cart-testa tit-' + TIT_EVIDENZA + '">' + (COLLEZIONE_EVIDENZA[p.id] ? '<span class="cart-sopra">' + esc(COLLEZIONE_EVIDENZA[p.id]) + '</span>' : '') + '<span class="cart-tit"><span>' + esc(fraseEvidenza(p.id)) + '</span></span></span>' +
        '<span class="cart-btn">' + esc(({ es: 'Descubrir', en: 'Discover now', it: 'Scopri ora', fr: 'Découvrir' })[lingua] || 'Descubrir') + '</span>' +
        '<span class="cart-et">' + esc(fraseEvidenza(p.id)) + '</span><span class="cart-info"><b' + (VIDEO_EVIDENZA[p.id] ? '>' + esc(nomeCorto(p)) : ' style="text-wrap:balance">' + nomeEsempio(p)) + '</b><span>' + esc(descrizione(p, t)) + '</span></span></span></a>';
    }
    var media = '<img src="' + FOTO + p.f[0][0] + '" alt="" loading="lazy">';
    return '<a class="cartellone" href="#/p/' + p.s + '"><span class="foto">' + media + '</span>' +
      '<span class="etichetta">' + esc(t.evidenza) + '</span><b>' + esc(nomeBreve(p)) + '</b>' +
      '<span class="btn-bordo">' + esc(t.scopri) + '</span></a>';
  }
  var CERCA_S = {
    it: { top: 'Risultati principali per «{q}»', nuovi: 'Nuovi arrivi', vedi: 'Vedi tutto', corr: 'Ricerche correlate', freq: 'Ricerche frequenti', reimposta: 'Reimposta' },
    es: { top: 'Resultados principales para «{q}»', nuovi: 'Novedades', vedi: 'Ver todo', corr: 'Búsquedas relacionadas', freq: 'Búsquedas frecuentes', reimposta: 'Restablecer' },
    en: { top: 'Top results for “{q}”', nuovi: 'New arrivals', vedi: 'View all', corr: 'Related searches', freq: 'Popular searches', reimposta: 'Reset' },
    fr: { top: 'Meilleurs résultats pour « {q} »', nuovi: 'Nouveautés', vedi: 'Tout voir', corr: 'Recherches associées', freq: 'Recherches fréquentes', reimposta: 'Réinitialiser' }
  };
  // L 22/12 (passo L1, voce 24): queste schede non hanno il prezzo; in un venduto «Vendido» prende il posto della riga del materiale
  function cartaCerca(p) {
    return '<a class="cerca-carta" href="#/p/' + p.s + '"><span class="foto"><img src="' + FOTO + p.f[0][0] + '" alt="" loading="lazy"></span><b>' + esc(nomeScheda(p)) + '</b>' +
      (p.ok ? '<small>' + esc(materiale(p) || descrizione(p, T())) + '</small>' : '<small class="venduto">' + esc(vendutoDi(p)) + '</small>') + '</a>';
  }
  var ANELLO = /anillo|sortija|alianza/i; // 21/12 (L): anche gli anelli si provano (al dito)
  function tipoLingua(p) { var i = LINGUE.indexOf(lingua), r = ''; TIPI_ARRIVI.some(function (y) { if (y[0].test(p.n.toLowerCase())) { r = y[1][i]; return true; } return false; }); return r; }
  function voceRicerca(p) { return p.t === 'r' ? [p.m, modello(p)].filter(Boolean).join(' ') : tipoLingua(p); }
  function elencoRicerche(tit, voci) {
    return voci.length ? '<div class="cerca-corr"><h3>' + esc(tit) + '</h3>' + voci.map(function (v) { return '<button type="button" data-cerca="' + esc(v) + '">' + esc(v) + '</button>'; }).join('') + '</div>' : '';
  }
  function corpoCerca(q) {
    var t = T(), out = '', C = CERCA_S[lingua] || CERCA_S.es;
    q = (q || '').trim().toLowerCase();
    // L 22/12 (voci 8 e 47): parola nuova = ricerca da capo; filtri, ordine e «Mostra altri» di quella prima non restano
    if (q !== ST.q && ST.ctx === 'cerca') { ST.f = vuoti(); ST.ord = 'ril'; ST.qc = 24; }
    ST.q = q;
    var rb = $('.reimposta'); if (rb) rb.hidden = !q;
    if (osservatore) $$('#cerca-corpo video').forEach(function (v) { osservatore.unobserve(v); });
    if (ST.vista !== 'risultati') {
      if (q.length > 1) {
        var tr = primaDisponibili(base(q)); // L 22/12 (passo L1, voce 24): anche nei primi risultati i venduti dopo i disponibili
        out += '<h2 class="cerca-tit">' + esc(f(C.top, { q: q })) + '</h2>';
        out += tr.length ? '<div class="cerca-griglia">' + tr.slice(0, 6).map(cartaCerca).join('') + '</div>' + (tr.length > 6 ? '<button type="button" class="btn cerca-vedi" data-mostra-ris>' + esc(C.vedi) + '</button>' : '') : '<p class="vuoto">' + esc(f(t.nessuno, { q: q })) + '</p>';
        // L 22/12 (voce 6): una ricerca correlata si propone solo se trova qualcosa
        var visti = {}, corr = [];
        tr.forEach(function (p) { var v = voceRicerca(p); if (v && norm(v) !== norm(q) && !visti[v] && corr.length < 4) { visti[v] = 1; if (base(v).length) corr.push(v); } });
        out += elencoRicerche(C.corr, corr);
      } else {
        var ok = CAT.filter(function (p) { return p.ok; }).sort(function (a, b) { return b.id - a.id; }), nr = ok.filter(function (p) { return p.t === 'r'; }), nj = ok.filter(function (p) { return p.t === 'j'; }), nuovi = [];
        for (var ni = 0; ni < 3; ni++) { if (nr[ni]) nuovi.push(nr[ni]); if (nj[ni]) nuovi.push(nj[ni]); }
        out += '<h2 class="cerca-tit">' + esc(C.nuovi) + '</h2><div class="cerca-griglia">' + nuovi.map(cartaCerca).join('') + '</div>';
        var anello = (TIPI_ARRIVI.filter(function (y) { return y[1][0] === 'Anillo'; })[0] || [0, []])[1][LINGUE.indexOf(lingua)];
        out += elencoRicerche(C.freq, ['Rolex Submariner', 'Rolex Daytona', 'Rolex Datejust', 'Omega', 'Cartier', anello].filter(function (v) { return v && base(v).length; }));
      }
      $('#cerca-corpo').innerHTML = out;
      return;
    }
    var lista = ordina(base(q).filter(function (p) { return passa(p, ST.f); })), n = attivi();
    out += '<div class="barra-ris"><span>' + esc(f(t.fil.risN, { n: lista.length })) + '</span>' +
      '<button type="button" class="tasto-fo" data-apri="filtri">' + esc(t.fil.filtraOrdina) + (n ? ' <i class="bollo">' + n + '</i>' : '') + ico('regola') + '</button></div>';
    // L 22/12 (voce 8): prima al massimo 48 pezzi e niente tasto per gli altri; ora 24 alla volta con «Mostra altri (N)», come nel catalogo
    // L 22/12 (passo L1, voce 31, scelta 5A di Luca): risultati uguali al negozio: griglia e «Mostra altri» dentro un div .cat-corpo (non la griglia
    // stessa), così schede, prezzi, borsa e riquadro grande prendono lo stile del catalogo; .cerca-ris toglie il margine doppio (index.html)
    out += lista.length ? '<div class="cat-corpo cerca-ris"><div class="griglia">' + grigliaConGrande(lista, ST.qc, t) + '</div>' + tastoAltri(lista, ST.qc) + '</div>' : '<p class="vuoto">' + esc(f(t.nessuno, { q: q })) + '</p>';
    out += bloccoAiuto('m', q);
    $('#cerca-corpo').innerHTML = out;
    // L 22/12 (voce 53): il video del pezzo in evidenza parte anche nei risultati della ricerca, come nel negozio
    if (osservatore) $$('#cerca-corpo video').forEach(function (v) { if (!v.__pronto) { v.__pronto = 1; prepara(v); osservatore.observe(v); } });
  }
  // pannello dei filtri (Figma 04 e 05)
  function filtri(t) {
    return '<div class="velo" id="filtri" role="dialog" aria-modal="true" aria-label="' + esc(t.fil.titolo) + '" aria-hidden="true">' +
      '<div class="filtri-testa"><h2>' + esc(t.fil.titolo) + '</h2><button type="button" data-chiudi-filtri aria-label="' + esc(t.a11y.chiudi) + '">' + ico('chiudi') + '</button></div>' +
      '<div class="filtri-corpo" id="filtri-corpo"></div>' +
      '<div class="filtri-piede"><button type="button" class="btn-chiaro" data-azzera>' + esc(t.fil.azzera) + '</button><button type="button" class="btn-scuro mostra-n" data-chiudi-filtri id="mostra"></button></div></div>';
  }
  var aperti = {};
  var ORD_COND = ['nuevo', 'como-nuevo', 'sin-marcas', 'con-marcas', 'usado'];
  function corpoFiltri() {
    var t = T(), F = ST.f, b = ST.ctx === 'cat' ? ST.baseCat : base(ST.q), out = '', soloJ = b.length > 0 && b.every(function (p) { return p.t === 'j'; });
    // 19/12 (Luca, Pandora): «Filtra e ordina» apre sempre questo pannello; l'ordine è la prima voce
    // L 22/12 (voce 10): «Anno: più recenti» solo se nella lista c'è almeno un pezzo con l'anno (i gioielli non ce l'hanno)
    out += riga('ordina', t.fil.ordina + duePunti() + (t.fil.ord[ST.ord] || t.novita), ['ril', 'nu', 'pa', 'pd', 'an'].filter(function (k) { return k !== 'an' || b.some(function (p) { return +p.ano > 1900; }); }).map(function (k) {
      return '<label class="casella tondo"><input type="radio" name="ord" data-ord value="' + k + '"' + (ST.ord === k ? ' checked' : '') + '><i></i><span>' + esc(t.fil.ord[k] || t.novita) + '</span></label>';
    }).join(''));
    var unaMarca = Object.keys(F.marca).length > 0 || b.every(function (p) { return p.m === (b[0] && b[0].m); });
    if (!unaMarca) F.modello = {};
    GRUPPI.forEach(function (g) {
      if (g[0] === 'modello' && !unaMarca) return;
      var conti = {};
      b.forEach(function (p) { if (!passa(p, F, g[0])) return; var v = g[1](p); if (v) conti[v] = (conti[v] || 0) + 1; });
      Object.keys(F[g[0]]).forEach(function (v) { if (!conti[v]) conti[v] = 0; });
      if (g[0] === 'materiale') delete conti['acciaio-oro'];
      var chiavi = Object.keys(conti).sort(function (x, y) { if (g[0] === 'cond') return ORD_COND.indexOf(x) - ORD_COND.indexOf(y); return g[0] === 'misura' ? (x < y ? -1 : 1) : conti[y] - conti[x]; });
      if (!chiavi.length) return;
      out += riga(g[0], t.fil[g[0]], chiavi.map(function (v) {
        return '<label class="casella"><input type="checkbox" data-g="' + g[0] + '" value="' + esc(v) + '"' + (F[g[0]][v] ? ' checked' : '') + '><i></i><span>' + esc(etichettaValore(g[0], v, t, soloJ)) + ' <small>' + conti[v] + '</small></span></label>';
      }).join(''));
    });
    var anni = b.map(function (p) { return +p.ano; }).filter(function (x) { return x > 1900; });
    if (anni.length > 1) {
      var lo = Math.min.apply(0, anni), hi = Math.max.apply(0, anni);
      if (hi > lo) {
        ANNI = [lo, hi];
        var da = F.da !== '' ? Math.max(lo, Math.min(hi, +F.da)) : lo, a = F.a !== '' ? Math.max(lo, Math.min(hi, +F.a)) : hi;
        out += riga('anno', t.fil.anno, '<div class="intervallo"><div class="int-valori"><span id="anno-da">' + da + '</span><span id="anno-a">' + a + '</span></div>' +
          '<div class="int-pista"><i class="int-riempi"></i><input type="range" min="' + lo + '" max="' + hi + '" step="1" value="' + da + '" data-anno="da" aria-label="' + esc(t.fil.anno) + ' ' + lo + '">' +
          '<input type="range" min="' + lo + '" max="' + hi + '" step="1" value="' + a + '" data-anno="a" aria-label="' + esc(t.fil.anno) + ' ' + hi + '"></div></div>');
      }
    }
    // 19/12 (Luca): niente «Solo disponibili»; l'interruttore va direttamente su Scatola e documenti
    var nfs = b.filter(function (p) { return conScatola(p) && passa(p, F, 'fs'); }).length;
    if (nfs) out += '<label class="riga-fil interr"><span>' + esc(t.fil.fs) + '</span><input type="checkbox" data-f="fs"' + (F.fs ? ' checked' : '') + '><i></i></label>';
    var prezzi = b.map(function (p) { return p.p; }).filter(function (x) { return x > 0; });
    out += riga('prezzo', t.fil.prezzo, '<div class="prezzi"><label class="campo-prezzo"><small>' + esc(t.fil.min) + '</small><input inputmode="numeric" data-p="min" placeholder="' + (prezzi.length ? Math.min.apply(0, prezzi) : '') + '" value="' + F.min + '"><b>€</b></label>' +
      '<label class="campo-prezzo"><small>' + esc(t.fil.max) + '</small><input inputmode="numeric" data-p="max" placeholder="' + (prezzi.length ? Math.max.apply(0, prezzi) : '') + '" value="' + F.max + '"><b>€</b></label></div>');
    var dove = $('#filtri.aperto') ? $('#filtri-corpo') : $('#filtri-in');
    if (dove) dove.innerHTML = out;
    riempiAnni();
    mostraN();
  }
  var ANNI = [0, 0];
  function mostraN() {
    var b = ST.ctx === 'cat' ? ST.baseCat : base(ST.q);
    var m = f(T().fil.mostra, { n: b.filter(function (p) { return passa(p, ST.f); }).length });
    $$('.mostra-n').forEach(function (x) { x.textContent = m; });
  }
  function riempiAnni() {
    var d = $('[data-anno="da"]'), a = $('[data-anno="a"]'), r = $('.int-riempi'); if (!d || !a || !r) return;
    var w = ANNI[1] - ANNI[0];
    r.style.left = ((d.value - ANNI[0]) / w * 100) + '%'; r.style.right = ((ANNI[1] - a.value) / w * 100) + '%';
    $('#anno-da').textContent = d.value; $('#anno-a').textContent = a.value;
  }
  function cursoreAnno(x) {
    var d = $('[data-anno="da"]'), a = $('[data-anno="a"]');
    if (+d.value > +a.value) { if (x === d) d.value = a.value; else a.value = d.value; }
    ST.f.da = +d.value > ANNI[0] ? d.value : ''; ST.f.a = +a.value < ANNI[1] ? a.value : '';
    riempiAnni(); mostraN();
  }
  function riga(k, titolo, dentro) {
    var a = !!aperti[k];
    return '<div class="riga-fil"><button type="button" class="apri-fil" data-riga="' + k + '" aria-expanded="' + a + '"><span>' + esc(titolo) + '</span><svg class="ico freccia-giu" viewBox="0 0 24 24" aria-hidden="true" ' + P + '><path d="M6 9l6 6 6-6"/></svg></button>' +
      '<div class="sotto' + (a ? ' aperto' : '') + '"><div><div class="dentro">' + dentro + '</div></div></div></div>';
  }

  // ---------- parti 2-5 (19/12 notte, Luca: «fai tutto il sito») ----------
  // testi: quelli già approvati del sito vecchio (js/testi-base.js), più le poche frasi nuove qui sotto
  function TB() { return window.TESTI_BASE[lingua]; }
  var EXTRA = {
    es: { pausa: 'Pausa', play: 'Reproducir', altri: 'Ver más', prefVuoti: 'Tu lista de deseos está vacía. Toca el corazón en la ficha de una pieza para guardarla aquí.', prefTitolo: 'Tu lista de deseos', salva: 'Añadir a la lista de deseos', salvato: 'Añadido a la lista de deseos', polso: 'Pruébalo en tu muñeca', polsoPresto: 'La prueba en la muñeca llega muy pronto.', dito: 'Pruébalo en tu dedo', ditoPresto: 'La prueba en el dedo llega muy pronto.', scegliMarca: 'Elige por marca', tutti: 'Ver todo', gioielliT: 'Joyas', evid: 'Destacado', scopriTutto: 'Descubre la colección', garanzia: 'Garantía y autenticidad', pagamento: 'Pago', visita: 'Visita en la boutique', nonTrovato: 'Esta pieza ya no está disponible.', torna: 'Volver a la colección', email: 'Email', social: 'Instagram', passi: 'Cómo funciona', servizi: 'Servicios', chiSiamo: 'Quiénes somos', oriz: 'Desliza', tolto1: 'Hemos quitado del carrito una pieza que ya no se puede comprar online.', toltiN: 'Hemos quitado del carrito {n} piezas que ya no se pueden comprar online.', fotoN: 'Foto {n} de {t}', fotoPrima: 'Foto anterior', fotoDopo: 'Foto siguiente' },
    it: { pausa: 'Pausa', play: 'Riproduci', altri: 'Mostra altri', prefVuoti: 'La tua lista desideri è vuota. Tocca il cuore nella pagina di un pezzo per salvarlo qui.', prefTitolo: 'La tua lista desideri', salva: 'Aggiungi alla lista desideri', salvato: 'Aggiunto alla lista desideri', polso: 'Provalo al polso', polsoPresto: 'La prova al polso arriva a breve.', dito: 'Provalo al dito', ditoPresto: 'La prova al dito arriva a breve.', scegliMarca: 'Scegli per marca', tutti: 'Vedi tutto', gioielliT: 'Gioielli', evid: 'In evidenza', scopriTutto: 'Scopri la collezione', garanzia: 'Garanzia e autenticità', pagamento: 'Pagamento', visita: 'Visita in boutique', nonTrovato: 'Questo pezzo non è più disponibile.', torna: 'Torna alla collezione', email: 'Email', social: 'Instagram', passi: 'Come funziona', servizi: 'Servizi', chiSiamo: 'Chi siamo', oriz: 'Scorri', tolto1: 'Abbiamo tolto dal carrello un pezzo che non si può più comprare online.', toltiN: 'Abbiamo tolto dal carrello {n} pezzi che non si possono più comprare online.', fotoN: 'Foto {n} di {t}', fotoPrima: 'Foto precedente', fotoDopo: 'Foto successiva' },
    en: { pausa: 'Pause', play: 'Play', altri: 'Show more', prefVuoti: 'Your wishlist is empty. Tap the heart on a piece to save it here.', prefTitolo: 'Your wishlist', salva: 'Add to wishlist', salvato: 'Added to wishlist', polso: 'Try it on your wrist', polsoPresto: 'The wrist try-on is coming soon.', dito: 'Try it on your finger', ditoPresto: 'The finger try-on is coming soon.', scegliMarca: 'Shop by brand', tutti: 'See all', gioielliT: 'Jewellery', evid: 'Featured', scopriTutto: 'Discover the collection', garanzia: 'Warranty and authenticity', pagamento: 'Payment', visita: 'Boutique visit', nonTrovato: 'This piece is no longer available.', torna: 'Back to the collection', email: 'Email', social: 'Instagram', passi: 'How it works', servizi: 'Services', chiSiamo: 'About us', oriz: 'Swipe', tolto1: 'We have removed a piece from your cart that can no longer be bought online.', toltiN: 'We have removed {n} pieces from your cart that can no longer be bought online.', fotoN: 'Photo {n} of {t}', fotoPrima: 'Previous photo', fotoDopo: 'Next photo' },
    fr: { pausa: 'Pause', play: 'Lecture', altri: 'Voir plus', prefVuoti: 'Votre liste de souhaits est vide. Touchez le cœur sur la fiche d\'une pièce pour l\'enregistrer ici.', prefTitolo: 'Votre liste de souhaits', salva: 'Ajouter à la liste de souhaits', salvato: 'Ajouté à la liste de souhaits', polso: 'Essayez-la au poignet', polsoPresto: 'L\'essai au poignet arrive très bientôt.', dito: 'Essayez-la au doigt', ditoPresto: 'L\'essai au doigt arrive très bientôt.', scegliMarca: 'Par marque', tutti: 'Tout voir', gioielliT: 'Bijoux', evid: 'Sélection', scopriTutto: 'Découvrir la collection', garanzia: 'Garantie et authenticité', pagamento: 'Paiement', visita: 'Visite en boutique', nonTrovato: 'Cette pièce n\'est plus disponible.', torna: 'Retour à la collection', email: 'Email', social: 'Instagram', passi: 'Comment ça marche', servizi: 'Services', chiSiamo: 'Qui sommes-nous', oriz: 'Faites défiler', tolto1: 'Nous avons retiré de votre panier une pièce qui ne peut plus être achetée en ligne.', toltiN: 'Nous avons retiré de votre panier {n} pièces qui ne peuvent plus être achetées en ligne.', fotoN: 'Photo {n} sur {t}', fotoPrima: 'Photo précédente', fotoDopo: 'Photo suivante' }
  };
  // L 22/12: tolto1/toltiN (voce 24, riga del carrello), fotoN/fotoPrima/fotoDopo (voce 13, galleria del pezzo),
  // dito/ditoPresto (voci 58 e 25: tasto «Provalo» e avviso «arriva a breve» degli anelli, prima dicevano «polso»)
  function X() { return EXTRA[lingua]; }
  var MAIL = 'luxurylabel01@gmail.com', INSTA = 'https://www.instagram.com/luxurylabel_spain/';
  var LEGALI = ['aviso-legal', 'condiciones-generales-de-venta', 'privacy-policy', 'politica-de-cookies'];
  var FASCE = [[0, 3000], [3000, 7000], [7000, 12000], [12000, 0]], FASCEJ = [[0, 1000], [1000, 1500], [1500, 2000], [2000, 0]];
  // «In evidenza»: finché Nunzio non sceglie, i 6 orologi disponibili più cari (domanda nel messaggio per Nunzio)
  var EVIDENZA = OROLOGI.filter(function (p) { return p.ok && p.p > 0; }).sort(function (a, b) { return b.p - a.p; }).slice(0, 6);
  var NUOVI = OROLOGI.slice().sort(function (a, b) { return b.id - a.id; });

  function foto(p, i, k) { var x = p.f[i || 0]; return x ? FOTO + x[k || 0] : ''; }
  function video(nome, classe) {
    return '<video class="' + (classe || 'video') + '" src="video/' + nome + '.mp4?v=' + VER_VIDEO + '" poster="video/' + nome + '.jpg?v=' + VER_VIDEO + '" muted playsinline preload="metadata" aria-hidden="true"></video>' +
      '<button type="button" class="tasto-video" data-pausa aria-label="' + esc(X().pausa) + '"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ' + P + '><path d="M9 6v12M15 6v12"/></svg></button>';
  }
  // L 21/12: «Non trovi quello che stai cercando?» (titolo generale, uguale ovunque) con un pulsante nero «Scrivici» (WhatsApp); il messaggio precompilato cambia per orologi (r), gioielli (j), tutto (m)
  var AIUTO = {
    j: { es: ['¿No encuentras la joya que buscas?', 'Te la buscamos. Escríbenos qué te gustaría.', 'Hola, busco esta joya: '], en: ['Can\'t find the piece you want?', 'We\'ll find it for you. Tell us what you are looking for.', 'Hello, I am looking for this piece of jewellery: '],
      it: ['Non trovi il gioiello che cerchi?', 'Lo cerchiamo noi. Scrivici cosa desideri.', 'Ciao, cerco questo gioiello: '], fr: ['Vous ne trouvez pas le bijou que vous cherchez ?', 'Nous le cherchons pour vous. Dites-nous ce que vous souhaitez.', 'Bonjour, je cherche ce bijou : '] },
    m: { es: ['¿No encuentras lo que estás buscando?', 'Te lo buscamos. Escríbenos qué te gustaría.', 'Hola, busco: '], en: ['Can\'t find what you are looking for?', 'We\'ll find it for you. Tell us what you would like.', 'Hello, I am looking for: '],
      it: ['Non trovi quello che stai cercando?', 'Lo cerchiamo noi. Scrivici cosa desideri.', 'Ciao, cerco: '], fr: ['Vous ne trouvez pas ce que vous cherchez ?', 'Nous le cherchons pour vous. Dites-nous ce que vous souhaitez.', 'Bonjour, je cherche : '] }
  };
  var SCRIVI = { es: 'Escríbenos', en: 'Message us', it: 'Scrivici', fr: 'Écrivez-nous' };
  function bloccoAiuto(tipo, q) {
    var t = T(), g = AIUTO.m[lingua] || AIUTO.m.es, x = [g[0], g[1], tipo === 'r' ? t.waCerca : (AIUTO[tipo][lingua] || AIUTO[tipo].es)[2]];
    return '<div class="blocco aiuto"><h2>' + esc(x[0]) + '</h2><p>' + esc(x[1]) + '</p><a class="btn-scrivi" href="' + wa(x[2] + (q || '')) + '" target="_blank" rel="noopener">' + ico('wa') + '<span>' + esc(SCRIVI[lingua] || SCRIVI.es) + '</span></a></div>';
  }
  function fila(lista, t) { return '<div class="fila">' + lista.map(function (p) { return scheda(p, t); }).join('') + '</div>'; }
  function testa(occhiello, titolo, link, testoLink) {
    return '<div class="testa-sez">' + (occhiello ? '<p class="etichetta">' + esc(occhiello) + '</p>' : '') + '<h2>' + esc(titolo) + '</h2>' +
      (link ? '<a class="link-oro" href="' + link + '">' + esc(testoLink) + ico('freccia') + '</a>' : '') + '</div>';
  }

  // ---------- 2 · home ----------
  // 20/12 (Luca): testi nuovi della home; blocco D (laboratorio) e «Chi siamo»
  var TESTI_HOME = {
    es: { scopri: 'Descubre los detalles', d: ['Más allá de cada detalle.', 'Descubre un proceso de verificación meticuloso, pensado para garantizar la integridad mecánica y estética absoluta de cada reloj.'],
      chi: ['Tus momentos, nuestro cuidado.', 'Dedicamos todo nuestro cuidado para que puedas guardar tus recuerdos en creaciones únicas y atemporales.'] },
    en: { scopri: 'Discover the details', d: ['Beyond every detail.', 'Discover a meticulous inspection process, designed to guarantee the complete mechanical and aesthetic integrity of every watch.'],
      chi: ['Your moments, our care.', 'We devote our care so that you can keep your memories in unique, timeless creations.'] },
    it: { scopri: 'Scopri i dettagli', d: ['Oltre ogni dettaglio.', "Scopri un processo di verifica meticoloso, pensato per garantire l'assoluta integrità meccanica ed estetica di ogni orologio."],
      chi: ['I tuoi momenti, la nostra cura.', 'Dedichiamo la nostra cura affinché tu possa custodire i tuoi ricordi in creazioni uniche, senza tempo.'] },
    fr: { scopri: 'Découvrez les détails', d: ['Au-delà de chaque détail.', "Découvrez un processus de vérification minutieux, conçu pour garantir l'intégrité mécanique et esthétique absolue de chaque montre."],
      chi: ['Vos moments, notre soin.', 'Nous y consacrons tout notre soin pour que vous puissiez garder vos souvenirs dans des créations uniques et intemporelles.'] }
  };
  function TH() { return TESTI_HOME[lingua] || TESTI_HOME.es; }
  // computer: fascia Orologi o Gioielli della home. Pannello e pezzo sono due immagini separate, così il pezzo esce dal pannello
  var FASCE_CAT = {
    o: { es: ['Rolex, Omega, Cartier y otras grandes marcas. Cada reloj se revisa en nuestro taller y tiene un año de garantía.', 'Descubrir los relojes'], en: ['Rolex, Omega, Cartier and other great brands. Every watch is checked in our workshop and comes with a one-year guarantee.', 'Discover the watches'],
      it: ['Rolex, Omega, Cartier e altre grandi marche. Ogni orologio è controllato nel nostro laboratorio e ha un anno di garanzia.', 'Scopri gli orologi'], fr: ['Rolex, Omega, Cartier et d\'autres grandes maisons. Chaque montre est contrôlée dans notre atelier et garantie un an.', 'Découvrir les montres'] },
    g: { es: ['Anillos, colgantes y pendientes con diamantes, zafiros y rubíes, elegidos uno a uno.', 'Descubrir las joyas'], en: ['Rings, pendants and earrings with diamonds, sapphires and rubies, chosen one by one.', 'Discover the jewellery'],
      it: ['Anelli, ciondoli e orecchini con diamanti, zaffiri e rubini, scelti uno per uno.', 'Scopri i gioielli'], fr: ['Bagues, pendentifs et boucles d\'oreilles avec diamants, saphirs et rubis, choisis un par un.', 'Découvrir les bijoux'] }
  };
  function fasciaCat(k, via, titolo) {
    var x = FASCE_CAT[k][lingua] || FASCE_CAT[k].es, o = k === 'o';
    return '<section class="fascia-cat fc-' + k + '">' + (o ? '<div class="fc-fondo"></div>' : '<img class="fc-fondo" src="img/fascia-raso.jpg" alt="">') +
      '<img class="fc-pezzo" src="img/' + (o ? 'fascia-orologio-13464' : 'fascia-anello') + '.webp" width="' + (o ? '896' : '1360') + '" height="' + (o ? '1536' : '1024') + '" alt="">' +
      '<div class="fc-testo"><h2>' + esc(titolo) + '</h2><p>' + esc(x[0]) + '</p><a href="#/' + via + '">' + esc(x[1]) + '</a></div></section>';
  }
  function home(t) {
    var B = TB(), x = X(), h = '';
    // in cima: Nunzio che dà il benvenuto, a tutto schermo (idea 7)
    h += '<section class="eroe">' + '<div class="eroe-foto">' + (PC() ? '<div class="segnaposto"><span>Video orizzontale 16:9 da chiedere a Nunzio</span></div>' : '<img src="img/apertura-nunzio.jpg" width="1080" height="1920" alt="" fetchpriority="high">') + '<div class="eroe-velo"></div></div>' /* 20/12 (Luca): foto ritoccata della r11; velo dentro la foto, sempre della sua misura. L 22/12 (voce 11): width e height = misure vere della foto, la pagina non salta più quando arriva; ritocco R (voce 80): di nuovo l'originale 1080x1920 */ +
      '<div class="eroe-testo"><p class="etichetta">' + esc(B.hero.occhiello) + '</p><h1>' + esc(B.hero.titolo).replace(', ', ',<br>') + '</h1></div>' +
      '<div class="eroe-azioni"><a class="btn" href="#/tienda">' + esc(B.hero.b1) + '</a><a class="btn-2" href="#/vender">' + esc(B.hero.b2) + '</a></div></section>';
    // 20/12 (Luca, come Swarovski «Masters of Light»): un solo blocco chiaro, titolo e frase; la garanzia più importante
    h += '<section class="impegno"><h2>' + esc(B.impegno[0]) + '</h2><p>' + esc(B.impegno[1]) + '</p>' +
      '<p class="fatti">' + esc(B.impegno[2]) + '</p></section>'; // 20/12 (Luca): niente pulsante e niente link al laboratorio
    // 20/12 (Luca): via le garanzie e «Scegli per marca»; subito sotto l'apertura due riquadri, Orologi e Gioielli
    // (Nunzio vende solo questi due: nel catalogo ci sono solo orologi e gioielli)
    var o0 = OROLOGI.slice().sort(function (a, b) { return b.p - a.p; })[0], g0 = GIOIELLI.slice().sort(function (a, b) { return b.p - a.p; })[0];
    // L 21/12: i tre pulsanti (Scopri la collezione, Orologi, Gioielli) aprono la stessa pagina del negozio; Orologi e Gioielli partono dalla loro sezione
    // computer (L 22/12 sera, Figma): due fasce larghe, Orologi e Gioielli (fasciaCat), al posto dei due riquadri e del Benvenuto; il telefono non cambia
    var pc = PC();
    if (pc) h += fasciaCat('o', 'relojes', t.nav.relojes) + fasciaCat('g', 'joyas', t.nav.joyas);
    else h += '<section class="categorie">' +
      '<a class="tessera" href="#/relojes"><span class="foto"><img src="' + 'img/categoria-orologi.jpg' + '" alt="" loading="lazy"></span><b>' + esc(t.nav.relojes) + '</b></a>' +
      '<a class="tessera" href="#/joyas"><span class="foto"><img src="' + 'img/categoria-gioielli.jpg' + '" alt="" loading="lazy"></span><b>' + esc(t.nav.joyas) + '</b></a></section>';
    // 20/12 (Luca, sul modello Bulgari): un video vero a tutto schermo con la descrizione sopra la sfumatura, sotto la cosa collegata; poi il video dopo
    if (!pc) h += bloccoVideo('B|Benvenuto', '', B.scritte.benvenuto[0][1], B.scritte.benvenuto[1][1], wa(B.negozio.msg), B.negozio.cita, true);
    // 20/12 (Luca): orari su fondo bianco fra i due video; restano fermi e il video del vassoio ci scorre sopra fino ad attaccarsi al benvenuto
    h += '<div class="stacco">' + orari(B) + arrivi(t) + '</div>';
    // 20/12 sera (Luca): tutti i servizi del laboratorio come nella pagina Laboratorio, senza frecce e senza link; scendono uno dopo l'altro (scaletta)
    // 20/12 (Luca, come Piaget): niente scritta sopra il titolo, testo e link sopra il video; il link del D porta per ora al Laboratorio (la pagina dei dettagli si fa dopo)
    // 20/12 (Luca): i dettagli restano nella home: sotto il video D i 6 servizi a scaletta, fermi come gli orari, e il video E ci scorre sopra

    var elServizi = '<ul class="servizi scaletta">' + B.lab.servizi.map(function (z) { return '<li><b>' + esc(z[0]) + '</b><span>' + esc(z[1]) + '</span></li>'; }).join('') + '</ul>';
    h += bloccoVideo('D|Lente', '', TH().d[0], TH().d[1], '', '', false, pc ? elServizi : '');
    h += (pc ? '' : '<div class="stacco"><section class="sez fermo lab-home">' + elServizi + '</section>') +
      bloccoVideo('E|Valutazione', '', B.vendi.titolo, FRASE_VENDI[LINGUE.indexOf(lingua)] || FRASE_VENDI[0], '#/vender', B.hero.b2) + (pc ? '' : '</div>');
    // F «Chi siamo»: dal 20/12 sera a tutto schermo come gli altri blocchi (prima era la pagina da rivista con il logo)
    h += rivista(B, x);
    // 20/12 (Luca): via la sezione Gioielli (quadro G, testo, fila) e la sezione Servizi
    // 20/12 sera (Luca): via anche la sezione della boutique (indirizzo, prenota, come trovarci): posizione e orari stanno nel fondo pagina; resta nella pagina Boutique
    // 20/12 notte (Luca): domande frequenti spostate nel fondo pagina, sotto Contatti
    return h;
  }
  // 20/12 (Luca): media di Nunzio tolti finché non si sceglie sezione per sezione (candidati su Drive)
  function segnaposto(lettera, nome) {
    return '<div class="segnaposto"><b>' + lettera + '</b><span>' + nome + '</span></div>';
  }
  // orari della boutique, presi dalla scheda Google Maps il 20/12 (da far confermare a Nunzio)
  var ORARI = {
    it: { t: 'Orari di apertura', g: ['Lunedì - Venerdì', 'Sabato e domenica'], c: 'Chiuso' },
    es: { t: 'Horario de apertura', g: ['Lunes - Viernes', 'Sábado y domingo'], c: 'Cerrado' },
    en: { t: 'Opening hours', g: ['Monday - Friday', 'Saturday and Sunday'], c: 'Closed' },
    fr: { t: "Horaires d'ouverture", g: ['Lundi - Vendredi', 'Samedi et dimanche'], c: 'Fermé' }
  };
  var ORE = ['11:00 - 14:00<br>17:00 - 19:00', ''];
  // 20/12 (Luca, sul modello Bulgari «La tua selezione per le feste»): «Nuovi arrivi» su fondo oro; scorre sopra gli orari.
  // Prima scheda grande: l'orologio arrivato per ultimo; poi colonne da due, orologi e gioielli alternati, dai più nuovi
  var ARRIVI = {
    it: ['Nuovi arrivi', 'Lasciati ispirare dalla nostra selezione.', 'Precedente', 'Successivo'],
    es: ['Novedades', 'Déjate inspirar por nuestra selección.', 'Anterior', 'Siguiente'],
    en: ['New arrivals', 'Let yourself be inspired by our selection.', 'Previous', 'Next'],
    fr: ['Nouveautés', 'Laissez-vous inspirer par notre sélection.', 'Précédent', 'Suivant']
  };
  // pezzi «sospesi» su fondo crema (20/12): anelli scontornati dalla foto sul marmo; orologi col guanto tolto da ChatGPT
  // 21/12: via il Bulgari 13208, tolto dal negozio (la sua immagine img/arrivi/orologio-13208.jpg, non più usata, è in _scarti/sito-v2-22-12 dal 22/12)
  // L5 22/12 (scelta 6 di L): segnaposto per 13479 Omega Speedmaster, 13455 Cartier Must 21 e 13447 Cartier Santos 100 XL, fatti con ChatGPT dalle foto
  // del negozio (mano tolta, bracciale o cinturino completato), 912x1267 come le altre colonne grandi; da far vedere a Nunzio. Prendono le 3 colonne
  // grandi (le più nuove); 13215 e 13168 restano qui e tornano nella home se uno dei tre si vende. Niente Rolex 13464 (regola 4 del cliente)
  var SOSPESI = { 13230: 'anello-13230', 13234: 'anello-13234', 13238: 'anello-13238', 13242: 'anello-13242', 13249: 'anello-13249', 13256: 'anello-13256', 13215: 'orologio-13215', 13168: 'orologio-13168',
    13479: 'orologio-13479', 13455: 'orologio-13455', 13447: 'orologio-13447' }; // orologi: guanto tolto con ChatGPT (L 20/12), da sostituire con foto vere se Nunzio le manda
  // 20/12 (Luca): descrizioni delle schede come Bulgari: «Oro rosa, Ceramica» / «B.zero1 Anello» / «2.200 €»
  // materiale letto dal nome e dalle prime righe della descrizione (in spagnolo nel catalogo); nome breve: tipo e carati
  var MAT_ARRIVI = [
    [/oro blanco/, ['Oro blanco', 'White gold', 'Oro bianco', 'Or blanc']],
    [/oro amarillo/, ['Oro amarillo', 'Yellow gold', 'Oro giallo', 'Or jaune']],
    [/oro rosa/, ['Oro rosa', 'Rose gold', 'Oro rosa', 'Or rose']],
    [/platino/, ['Platino', 'Platinum', 'Platino', 'Platine']],
    [/titanio/, ['Titanio', 'Titanium', 'Titanio', 'Titane']],
    // R2 22/12 (controllo L5, punto 2): «bicolor» con l'acciaio ma senza la parola «oro» (13455 Cartier Must 21: «acabado bicolor en acero y
    // detalles dorados», nella foto acciaio e dorato) diventa «Acero bicolor», non solo «Acero». Non «Acero y oro»: i dettagli dorati possono
    // essere placcati (da chiedere a Nunzio). Dopo questa riga materiale() non ripete «Acero»; il filtro Materiale (matFiltro) resta com'è
    [/^(?![\s\S]*\boro\b)(?=[\s\S]*\bbicolor)[\s\S]*\bacero\b/, ['Acero bicolor', 'Two-tone steel', 'Acciaio bicolore', 'Acier bicolore']],
    [/acero/, ['Acero', 'Steel', 'Acciaio', 'Acier']],
    [/\boro\b/, ['Oro', 'Gold', 'Oro', 'Or']],
    [/cer[aá]mica/, ['Cerámica', 'Ceramic', 'Ceramica', 'Céramique']],
    [/diamante/, ['Diamantes', 'Diamonds', 'Diamanti', 'Diamants']],
    [/(^|[^a-z])esmeralda/, ['Esmeralda', 'Emerald', 'Smeraldo', 'Émeraude']],
    [/zafiro/, ['Zafiro', 'Sapphire', 'Zaffiro', 'Saphir']],
    [/aguamarina/, ['Aguamarina', 'Aquamarine', 'Acquamarina', 'Aigue-marine']],
    [/rub[ií]/, ['Rubí', 'Ruby', 'Rubino', 'Rubis']],
    // L 22/12 (voce 5): anche topazio e citrino (prima 13134 e 12961 sembravano solo oro e diamanti)
    [/topacio/, ['Topacio', 'Topaz', 'Topazio', 'Topaze']],
    [/citrino/, ['Citrino', 'Citrine', 'Citrino', 'Citrine']]
  ];
  // scheda del pezzo (21/12, come Halden): testi delle righe
  // R3 22/12 (scelta b di Luca): simile = tasto di un pezzo venduto, msgSimile = suo messaggio WhatsApp ({nome} = nome e referenza se c'è)
  // L 21/12 (come Bellmont): sotto il tasto una riga che riassume garanzia e spedizione; il pagamento resta in fondo, come elenco
  var SCHEDA_H = {
    es: { cassa: 'Caja', unico: 'Pieza única.', unicoG: 'Pieza única con 1 año de garantía.', sped: 'Envío asegurado gratis en península o recogida en la boutique.', pag: ['Tarjeta en la boutique', 'Transferencia bancaria', 'Pago al recogerlo en la boutique'], solo: 'Solo reloj', carte: 'Reloj y papeles', prova: 'Pruébalo', assist: 'Asistencia', chiediPrezzo: 'Pedir precio por WhatsApp', simile: 'Te buscamos una pieza similar', msgSimile: 'Hola, he visto en la web que esta pieza ya no está disponible: {nome}. ¿Me podéis buscar algo similar?' },
    it: { cassa: 'Cassa', unico: 'Pezzo unico.', unicoG: 'Pezzo unico con 1 anno di garanzia.', sped: 'Spedizione assicurata gratuita in Spagna peninsulare o ritiro in boutique.', pag: ['Carta in boutique', 'Bonifico bancario', 'Pagamento al ritiro in boutique'], solo: 'Solo orologio', carte: 'Orologio e documenti', prova: 'Provalo', assist: 'Assistenza', chiediPrezzo: 'Chiedi il prezzo su WhatsApp', simile: 'Ti cerchiamo un pezzo simile', msgSimile: 'Ciao, ho visto sul sito che questo pezzo non è più disponibile: {nome}. Mi potete cercare qualcosa di simile?' },
    en: { cassa: 'Case', unico: 'One of a kind.', unicoG: 'One of a kind, with a 1-year warranty.', sped: 'Free insured shipping in mainland Spain, or pick-up at the boutique.', pag: ['Card at the boutique', 'Bank transfer', 'Pay when you pick it up at the boutique'], solo: 'Watch only', carte: 'Watch and papers', prova: 'Try it on', assist: 'Client care', chiediPrezzo: 'Ask for the price on WhatsApp', simile: 'We\'ll find you a similar piece', msgSimile: 'Hello, I saw on your website that this piece is no longer available: {nome}. Could you find me something similar?' },
    fr: { cassa: 'Boîtier', unico: 'Pièce unique.', unicoG: 'Pièce unique, garantie 1 an.', sped: 'Livraison assurée offerte en Espagne péninsulaire ou retrait en boutique.', pag: ['Carte en boutique', 'Virement bancaire', 'Paiement au retrait en boutique'], solo: 'Montre seule', carte: 'Montre et papiers', prova: 'Essayez-la', assist: 'Assistance', chiediPrezzo: 'Demander le prix sur WhatsApp', simile: 'Nous vous trouvons une pièce similaire', msgSimile: 'Bonjour, j\'ai vu sur votre site que cette pièce n\'est plus disponible : {nome}. Pouvez-vous me trouver quelque chose de similaire ?' }
  };
  function materiale(p) {
    var testo = (p.n + ' ' + (p.d || []).slice(0, p.t === 'j' ? 1 : 99).join(' ')).toLowerCase().replace(TAGLIO_SMERALDO, ''), i = LINGUE.indexOf(lingua), v = [], oroGia = false, acGia = false;
    MAT_ARRIVI.forEach(function (m) {
      if (!m[0].test(testo)) return;
      if (m[1][0] === 'Oro' && oroGia) return;
      if (m[1][0] === 'Acero' && acGia) return; // R2 22/12: dopo «Acero bicolor» niente «Acero» ripetuto
      if (/^Oro /.test(m[1][0])) oroGia = true;
      if (/^Acero /.test(m[1][0])) acGia = true;
      if (v.length < 3) v.push(m[1][i]);
    });
    return v.join(', ');
  }
  var TIPI_ARRIVI = [
    [/trilog/, ['Anillo trilogía', 'Three-stone ring', 'Anello trilogia', 'Bague trilogie']],
    [/solitario.*vintage|vintage.*solitario/, ['Solitario vintage', 'Vintage solitaire', 'Solitario vintage', 'Solitaire vintage']],
    [/solitario/, ['Solitario', 'Solitaire ring', 'Solitario', 'Solitaire']],
    [/pendientes/, ['Pendientes', 'Earrings', 'Orecchini', "Boucles d'oreilles"]],
    // L 22/12 (voce 5): il ciondolo (colgante) non è una collana (13145 era «Collana 0,99 ct»)
    [/colgante/, ['Colgante', 'Pendant', 'Ciondolo', 'Pendentif']],
    [/collar/, ['Collar', 'Necklace', 'Collana', 'Collier']],
    [/pulsera/, ['Pulsera', 'Bracelet', 'Bracciale', 'Bracelet']],
    [/anillo|sortija/, ['Anillo', 'Ring', 'Anello', 'Bague']]
  ];
  function nomeBreve(p) {
    if (p.t !== 'j') return nomeCorto(p);
    var n = p.n.toLowerCase(), i = LINGUE.indexOf(lingua), tipo = null;
    TIPI_ARRIVI.some(function (z) { if (z[0].test(n)) { tipo = z[1][i]; return true; } return false; });
    if (!tipo) return nomeCorto(p);
    var ct = p.n.match(/(\d+[,.]\d+)\s*ct/i);
    return tipo + (ct ? ' ' + (lingua === 'en' ? ct[1].replace(',', '.') : ct[1].replace('.', ',')) + ' ct' : '');
  }
  function arrivi(t) {
    var a = ARRIVI[lingua] || ARRIVI.es, ok = function (p) { return p.ok && p.f && p.f.length && p.p > 0; };
    // 21/12: nelle colonne grandi solo gli orologi che hanno l'immagine «sospesa» (SOSPESI, scelta di L), dal più nuovo:
    // gli orologi arrivati dopo non ce l'hanno ancora; se sono meno di 3, le colonne grandi sono meno
    var o = NUOVI.filter(function (p) { return ok(p) && SOSPESI[p.id]; }), g = GIOIELLI.filter(ok).sort(function (x, y) { return (SOSPESI[y.id] ? 1 : 0) - (SOSPESI[x.id] ? 1 : 0) || y.id - x.id; });
    function c(p, grande) {
      var src = SOSPESI[p.id] ? 'img/arrivi/' + SOSPESI[p.id] + '.jpg?v=' + VER_ARRIVI : foto(p, 0, 0), m = materiale(p);
      return '<a class="arrivo' + (grande ? ' grande' : '') + '" href="#/p/' + p.s + '"><span class="foto"><img src="' + src + '" alt="" loading="lazy"></span>' +
        (m ? '<small>' + esc(m) + '</small>' : '') + '<b>' + esc(nomeBreve(p)) + '</b><span class="prezzo">' + esc(euro(p.p)) + '</span></a>';
    }
    // come Bulgari: una grande e due piccole, tre volte; le grandi sono gli orologi più nuovi con l'immagine sospesa, le piccole i gioielli
    var col = [];
    for (var k = 0; k < 3; k++) {
      if (o[k]) col.push('<div class="colonna larga">' + c(o[k], true) + '</div>');
      if (g[2 * k]) col.push('<div class="colonna">' + c(g[2 * k]) + (g[2 * k + 1] ? c(g[2 * k + 1]) : '') + '</div>');
    }
    var punti = col.map(function (z, n) { return '<i' + (n ? '' : ' class="on"') + '></i>'; }).join('');
    return '<section class="arrivi"><h2>' + esc(a[0]) + '</h2><p>' + esc(a[1]) + '</p><div class="arrivi-giro">' + col.join('') + '</div>' +
      '<div class="arrivi-nav"><button type="button" data-arrivi="-1" aria-label="' + esc(a[2]) + '"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ' + P + '><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<span class="punti">' + punti + '</span><button type="button" data-arrivi="1" aria-label="' + esc(a[3]) + '"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ' + P + '><path d="M9 5l7 7-7 7"/></svg></button></div></section>';
  }
  function puntiArrivi(g) {
    var cs = g.children, n = 0, best = 1e9;
    for (var k = 0; k < cs.length; k++) { var d = Math.abs(cs[k].offsetLeft - g.offsetLeft - g.scrollLeft); if (d < best) { best = d; n = k; } }
    if (g.scrollLeft + g.clientWidth >= g.scrollWidth - 4) n = cs.length - 1;
    $$('.punti i', g.parentNode).forEach(function (z, m) { z.className = m === n ? 'on' : ''; });
    return n;
  }
  document.addEventListener('scroll', function (e) { if (e.target.classList && e.target.classList.contains('arrivi-giro')) puntiArrivi(e.target); }, true);
  // 20/12 sera (Luca): niente elenco nella valutazione della home, una frase sola
  var FRASE_VENDI = [
    'Introduce los datos de tu reloj, haz una foto y recibe una oferta a medida. Después eliges si venderlo o cambiarlo por otro de la boutique.',
    'Enter your watch details, take a photo and get a tailored offer. Then choose whether to sell it or trade it for another piece from the boutique.',
    "Inserisci i dati del tuo orologio, fai una foto e ricevi un'offerta su misura. Poi scegli se venderlo o cambiarlo con un altro della boutique.",
    "Saisissez les informations de votre montre, prenez une photo et recevez une offre sur mesure. Ensuite, choisissez de la vendre ou de l'échanger contre une autre pièce de la boutique."
  ];
  function orari(B) {
    var o = ORARI[lingua] || ORARI.es;
    return '<section class="orari">' + (PC() ? '<img class="orari-foto" src="img/benvenuto-boutique.jpg" alt="" loading="lazy">' : '') + '<h2>' + esc(o.t) + '</h2><dl>' +
      o.g.map(function (g, i) { return '<dt>' + esc(g) + '</dt><dd>' + (ORE[i] || esc(o.c)) + '</dd>'; }).join('') + '</dl>' +
      '<p class="indirizzo">' + esc(B.negozio.indirizzo) + '</p></section>';
  }
  // foto messe al posto dei segnaposto (B: foto Google 7 ritoccata con ChatGPT, 20/12; da far confermare a Nunzio; F: gioielli veri in posa come Ellius, GPT Image 2.6 con le foto del catalogo, 20/12; colonna tolta su richiesta di L; poi anello appoggiato e foto allungata a 9:16)
  var FOTO_BLOCCHI = { B: 'img/benvenuto-boutique.jpg', F: 'img/chi-siamo-gioielli-3.jpg' };
  // cambia quando si sostituisce un video, cosi il browser non tiene quello vecchio (20/12: Nunzio con Seedance)
  var VER_VIDEO = '21l';
  var VER_ARRIVI = '22a'; // L 22/12 08:05: orologi dei Nuovi arrivi tutti dritti (stessi nomi dei file: numero nuovo perché i telefoni non tengano le foto inclinate)
  var VIDEO_BLOCCHI = { D: 'lente', E: 'valuta' }; // 20/12 (Luca): D = D2, video-10 da 10 s, lente all'occhio; E = video-09 da 8 a 14,2 s, prende l'orologio e lo esamina; finisce su un'inquadratura ferma
  // versione per computer (passo 2, SPEC 4.4): al computer la classe con la lettera (blocco-b, blocco-d, blocco-e; la F ha già blocco-f)
  // dice da che parte sta il video nelle fasce a zig-zag; al telefono la sezione resta com'era
  function bloccoVideo(nome, occhiello, titolo, testo, link, testoLink, esterno, sotto) {
    var lett = nome.split('|')[0], fotoB = FOTO_BLOCCHI[lett], vidB = VIDEO_BLOCCHI[lett];
    return '<section class="blocco-video' + (vidB ? ' con-video' : '') + (PC() ? ' blocco-' + lett.toLowerCase() : '') + '">' + (vidB ? video(vidB + (PC() && lett !== 'D' ? '-pc' : ''), 'blocco-foto') : fotoB ? '<img class="blocco-foto" src="' + fotoB + '" alt="" loading="lazy">' : segnaposto(lett, nome.split('|')[1])) + '<div class="blocco-velo"></div><div class="blocco-testo">' +
      (occhiello ? '<p class="etichetta">' + esc(occhiello) + '</p>' : '') + '<h2>' + esc(titolo) + '</h2>' + (testo ? '<p>' + esc(testo) + '</p>' : '') +
      (link ? '<a class="link-chiaro" href="' + link + '"' + (esterno ? ' target="_blank" rel="noopener"' : '') + '>' + esc(testoLink) + '</a>' : '') + (sotto || '') + '</div></section>';
  }
  function carta(media, occhiello, titolo, testo, link, testoLink, esterno) {
    return '<article class="carta">' + media + '<div class="carta-velo"></div><div class="carta-testo"><p class="etichetta">' + esc(occhiello) + '</p><h2>' + esc(titolo) + '</h2><p>' + esc(testo) + '</p>' +
      '<a class="btn-bordo" href="' + link + '"' + (esterno ? ' target="_blank" rel="noopener"' : '') + '>' + esc(testoLink) + '</a></div></article>';
  }
  function cartaProdotto(p, t) {
    if (!p) return '';
    return carta('<div class="carta-media"><img src="' + foto(p, 0, 1) + '" alt="" loading="lazy"></div>', X().evid, nomeCorto(p), descrizione(p, t) + (p.p > 0 ? ' · ' + euro(p.p) : ''), '#/p/' + p.s, t.scopri);
  }
  // 20/12 sera (Luca): F a tutto schermo come B, D ed E; niente logo e niente scritta in verticale; titolo, frase e link sopra la foto; ombra di felce che si muove
  // L 21/12: il pulsante dice dove porta (il titolo del blocco non nomina i gioielli); «Scopri la collezione di gioielli» andava su due righe
  var SCOPRI_F = { es: 'Descubre las joyas', it: 'Scopri i gioielli', en: 'Discover the jewellery', fr: 'Découvrir les bijoux' };
  function rivista(B, x) {
    return '<section class="blocco-video blocco-f">' + (FOTO_BLOCCHI.F ? '<img class="blocco-foto" src="' + FOTO_BLOCCHI.F + '" alt="" loading="lazy"><div class="ombra" aria-hidden="true"><i class="o1"><b></b></i><i class="o2"><b></b></i></div>' : segnaposto('F', 'Chi siamo')) +
      '<div class="blocco-velo"></div><div class="blocco-testo"><h2>' + esc(TH().chi[0]) + '</h2><p>' + esc(TH().chi[1]) + '</p>' +
      // L 21/12: via il link «La boutique», al suo posto il pulsante «Scopri» che apre il negozio già sui gioielli
      '<a class="btn-chiaro" href="#/joyas">' + esc(SCOPRI_F[lingua] || SCOPRI_F.es) + '</a></div></section>';
  }
  function boutique(B) {
    var n = B.negozio;
    return '<section class="sez visita"><h2>' + esc(n.titolo) + '</h2><p>' + esc(n.testo) + '</p>' +
      '<a class="riga-ico" href="' + MAPPA + '" target="_blank" rel="noopener"><span class="oro">' + ico('pos') + '</span>' + esc(n.indirizzo) + '</a>' +
      '<a class="btn" href="' + wa(n.msg) + '" target="_blank" rel="noopener">' + esc(n.cita) + '</a><a class="btn-2" href="' + MAPPA + '" target="_blank" rel="noopener">' + esc(n.mappa) + '</a></section>';
  }
  function domande(B) {
    return '<section class="sez domande">' + testa('', B.faq.titolo) + '<div class="faq">' + B.faq.voci.map(function (v, i) { return riga('faq' + i, v[0], '<p>' + esc(v[1]) + '</p>'); }).join('') + '</div></section>';
  }
  // 20/12 sera (Luca, come Bulgari): fondo pagina chiaro con voci che si aprono col +, riga della lingua, icone social e scritta grande in fondo
  function piede(t) {
    var B = TB(), x = X(), pi = B.piede, o2 = ORARI[lingua] || ORARI.es;
    function voce(titolo, dentro) { return '<details class="piede-voce"><summary>' + esc(titolo) + '<i aria-hidden="true"></i></summary><div class="piede-dentro">' + dentro + '</div></details>'; }
    function social(href, n, nome) { return '<a href="' + href + '"' + (href.charAt(0) === 'h' ? ' target="_blank" rel="noopener"' : '') + ' aria-label="' + esc(nome) + '">' + ico(n) + '</a>'; }
    return '<footer class="piede"><div class="piede-voci">' +
      // 20/12 sera (Luca): Contatti = solo i contatti; Negozio = posizione su Maps e orari
      voce(pi.contatti, '<a href="' + wa() + '" target="_blank" rel="noopener">WhatsApp +34 912 14 71 33</a><a href="mailto:' + MAIL + '">' + MAIL + '</a><a href="' + INSTA + '" target="_blank" rel="noopener">Instagram @luxurylabel_spain</a>') +
      // 20/12 notte (Luca): le domande frequenti stanno qui, sotto Contatti, e non più in fondo alla home; ogni domanda si apre da sola
      voce(B.faq.titolo, B.faq.voci.map(function (v) { return '<details class="piede-dom"><summary>' + esc(v[0]) + '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ' + P + '><path d="M6 9l6 6 6-6"/></svg></summary><p>' + esc(v[1]) + '</p></details>'; }).join('')) +
      voce(pi.negozio, '<a class="piede-mappa" href="' + MAPPA + '" target="_blank" rel="noopener">' + ico('pos') + '<span>' + esc(B.negozio.indirizzo) + '<u>' + esc(B.negozio.mappa) + '</u></span></a>' +
        '<dl class="piede-orari"><dt class="titolo">' + esc(o2.t) + '</dt>' + o2.g.map(function (g, i) { return '<dt>' + esc(g) + '</dt><dd>' + (ORE[i] || esc(o2.c)) + '</dd>'; }).join('') + '</dl>') +
      voce(pi.legaliT, pi.legali.map(function (l, i) { return '<a href="https://luxurylabelspain.com/' + LEGALI[i] + '/" target="_blank" rel="noopener">' + esc(l) + '</a>'; }).join('')) + '</div>' +
      '<div class="piede-lingue" role="group" aria-label="' + esc(t.a11y.lingua) + '"><span>' + esc(t.a11y.lingua) + '</span>' + LINGUE.map(function (l) { return '<button type="button" data-lingua="' + l + '" data-resta aria-pressed="' + (l === lingua) + '">' + l.toUpperCase() + '</button>'; }).join('') + '</div>' +
      '<div class="piede-social">' + social(INSTA, 'insta', 'Instagram') + social(wa(), 'wa', 'WhatsApp') + social('mailto:' + MAIL, 'posta', 'Email') + social(MAPPA, 'pos', B.negozio.indirizzo) + '</div>' +
      '<p class="nota-piede">' + esc(pi.nota) + '</p>' +
      '<a class="piede-marchio" href="#/" aria-label="Luxury Label">Luxury Label</a></footer>';
  }

  // ---------- 3 · catalogo ----------
  // L 21/12: le tessere Orologi e Gioielli della home (e «Scopri» del blocco gioielli) aprono la pagina solo loro, non il negozio scorso fino alla sezione
  function catalogo(r, t) {
    var B = TB(), x = X(), gio = r.via === 'joyas', tutti = r.via === 'tienda', lista = tutti ? OROLOGI.concat(GIOIELLI) : gio ? GIOIELLI : OROLOGI, par = r.par, st = history.state;
    ST.ctx = 'cat'; ST.salvo = null; aperti = {};
    // L 22/12 (voce 45): tipo, marca e fascia di prezzo dell'indirizzo valgono solo se esistono (prima un indirizzo scritto a mano dava il titolo «undefined»)
    var tp = par.tipo ? TIPI.filter(function (z) { return z[0] === par.tipo; })[0] : null; if (tp) lista = lista.filter(function (p) { return tp[1].test(p.n); });
    if (par.evidenza) lista = EVIDENZA;
    var mk = par.marca && lista.some(function (p) { return p.m === par.marca; }) ? par.marca : '';
    var fx = par.prezzo != null && par.prezzo !== '' ? (gio ? FASCEJ : FASCE)[+par.prezzo] : null, fT = fx ? (gio ? t.fasceJ : t.fasce)[+par.prezzo] : '';
    // L 22/12 (voce 7): tornando con «Indietro» (o cambiando lingua) filtri, ordine e «Mostra altri» sono quelli salvati nella voce della cronologia (vedi salva())
    if (st && st.f) { ST.f = Object.assign(vuoti(), st.f); ST.ord = st.ord || 'ril'; ST.quanti = st.quanti || 24; }
    else {
      ST.f = vuoti(); ST.ord = par.ordine === 'nuovi' ? 'nu' : 'ril'; ST.quanti = 24;
      if (mk) ST.f.marca[mk] = 1;
      // fascia di prezzo: chi costa proprio il limite sta in una fascia sola («Hasta 1.000 €» lo comprende, «1.000 – 1.500 €» parte da 1.001)
      if (fx) { ST.f.min = fx[0] ? String(fx[0] + 1) : ''; ST.f.max = fx[1] ? String(fx[1]) : ''; }
    }
    if (par.marcas) aperti.marca = true;
    ST.baseCat = lista;
    var titolo = mk || (tp ? t[tp[0]] : par.evidenza ? t.evidenza : par.ordine === 'nuovi' ? t.novita : fT) || (tutti ? t.nav.relojes + ' & ' + t.nav.joyas : (gio ? B.cat.joyas : B.cat.relojes));
    // in cima la foto di Nunzio e il titolo per intero (idea 4, Swarovski «Selezionati per te»)
    // 21/12 (Luca): tolta la foto di Nunzio in cima (banner), resta il titolo
    return '<div class="banner-titolo"><p class="etichetta">' + esc(gio ? B.gioielli.occhiello : B.hero.occhiello) + '</p><h1>' + esc(titolo) + '</h1></div>' +
      '<div class="cat-corpo" id="lista-cat"></div>';
  }
  // 21/12 (Luca): pagina «Orologi & Gioielli» a sezioni, senza foto di Nunzio in cima: per ogni sezione 4 riquadri piccoli,
  // uno grande (il pezzo in evidenza), altri 4 piccoli e «Mostra tutti», che porta alla lista completa con filtri
  var TUTTI = { es: 'Ver todos', it: 'Mostra tutti', en: 'View all', fr: 'Voir tout' };
  function negozio(t) {
    var B = TB();
    function sezione(titolo, lista, via) {
      // L 22/12 (passo L1, voce 24): prima i disponibili, poi i venduti; il riquadro grande solo tra i disponibili (grandeDi li scarta)
      var ok = primaDisponibili(lista.filter(function (p) { return p.p > 0; })), conVideo = ok.filter(function (p) { return p.ok && VIDEO_EVIDENZA[p.id]; })[0];
      var grande = conVideo || grandeDi(ok.slice(8)), piccoli = ok.filter(function (p) { return p !== grande; }).slice(0, PC() ? 9 : 8), prima = PC() ? 3 : 4; // computer: 3 per riga
      return '<section class="neg-sez" id="sez-' + via + '"><h2>' + esc(titolo) + '</h2><div class="griglia">' +
        piccoli.slice(0, prima).map(function (p) { return scheda(p, t); }).join('') + (grande ? cartellonePezzo(grande, t) : '') +
        piccoli.slice(prima).map(function (p) { return scheda(p, t); }).join('') + '</div>' +
        '<a class="neg-tutti" href="#/' + via + '">' + esc(TUTTI[lingua] || TUTTI.es) + ' (' + lista.length + ')</a></section>';
    }
    return '<h1 class="nascosto">' + esc(t.nav.relojes + ' & ' + t.nav.joyas) + '</h1><div class="cat-corpo negozio">' +
      sezione(t.nav.relojes, OROLOGI, 'relojes') + sezione(t.nav.joyas, GIOIELLI, 'joyas') + '</div>';
  }
  function listaCat() {
    var t = T(), x = X(), box = $('#lista-cat'); if (!box) return;
    var l = ordina(ST.baseCat.filter(function (p) { return passa(p, ST.f); })), n = attivi();
    // 21/12 (Luca, come Tiffany): barra con «Ordina per» a sinistra e «Filtri» a destra (aprono lo stesso pannello)
    var h = '<div class="barra-ris barra-tf"><button type="button" class="tf-ordina" data-apri="filtri">' + esc(t.fil.ordina) + '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ' + P + '><path d="M6 9l6 6 6-6"/></svg></button>' +
      '<button type="button" class="tf-filtri" data-apri="filtri">' + esc(({ es: 'Filtros', it: 'Filtri', en: 'Filters', fr: 'Filtres' })[lingua] || 'Filtros') + (n ? ' <i class="bollo">' + n + '</i>' : '') + ico('regola') + '</button></div>' +
      '<p class="tf-n">' + esc(f(t.fil.risN, { n: l.length })) + '</p>';
    h += l.length ? '<div class="griglia">' + grigliaConGrande(l, ST.quanti, t) + '</div>' : '<p class="vuoto">' + esc(TB().cat.vuoto) + '</p>';
    if (l.length) h += tastoAltri(l, ST.quanti);
    h += bloccoAiuto(ST.baseCat.every(function (p) { return p.t === 'j'; }) ? 'j' : ST.baseCat.every(function (p) { return p.t === 'r'; }) ? 'r' : 'm');
    box.innerHTML = h;
    // la lista si ridisegna (filtri, «Mostra altri»): i video nuovi vanno agganciati all'osservatore
    if (osservatore) $$('#lista-cat video').forEach(function (v) { if (!v.__pronto) { v.__pronto = 1; prepara(v); osservatore.observe(v); } });
    salva(); // L 22/12 (voce 7): filtri, ordine e «Mostra altri» nella voce della cronologia
  }

  // ---------- 4 · scheda dell'orologio ----------
  // computer: percorso sopra il nome («Orologi / Rolex»)
  function briciole(p, t) {
    var via = p.t === 'r' ? 'relojes' : 'joyas', tp = p.t === 'j' ? TIPI.filter(function (z) { return z[1].test(p.n); })[0] : null;
    var due = p.t === 'r' && p.m ? ['marca=' + encodeURIComponent(p.m), p.m] : tp && t[tp[0]] ? ['tipo=' + tp[0], t[tp[0]]] : null;
    return '<nav class="briciole solo-pc" aria-label="' + esc(t.nav[via]) + '"><a href="#/' + via + '">' + esc(t.nav[via]) + '</a>' + (due ? ' / <a href="#/' + via + '?' + due[0] + '">' + esc(due[1]) + '</a>' : '') + '</nav>';
  }
  function prodotto(slug, t) {
    var p = CAT.filter(function (z) { return z.s === slug; })[0], B = TB(), S = B.scheda, x = X();
    // R4-1 22/12 (controllo R3, punto 5): un pezzo che non c'è più (venduto da più di 5 giorni, o tolto dal negozio) riporta alla sua
    // collezione: se l'indirizzo comincia come un tipo di gioiello (TIPI: anillo, sortija, alianza, media alianza, collar, colgante, pendientes,
    // pulsera) a #/joyas, se no a #/relojes come prima. Si guarda solo l'indirizzo, perché il pezzo nel catalogo non c'è più
    if (!p) return '<section class="sez"><h1>' + esc(x.nonTrovato) + '</h1><a class="btn" href="#/' + (TIPI.some(function (z) { return z[1].test(dec(slug).replace(/-/g, ' ')); }) ? 'joyas' : 'relojes') + '">' + esc(x.torna) + '</a></section>';
    aperti = { desc: true };
    var pref = preferiti().indexOf(p.id) >= 0, nelCarrello = carrello().indexOf(p.id) >= 0;
    // 21/12 (Luca, come Halden): foto grande a tutta larghezza, sotto la foto i trattini al posto dei pallini; le foto restano quelle normali, non scontornate
    // L 22/12 (voce 13): al computer la galleria scorreva solo col dito: frecce sulla foto (solo con mouse, vedi CSS) e trattini che sono pulsanti
    var gal = '<section class="galleria"><div class="gal-scorri" id="gal">' + p.f.map(function (z, i) { return '<img src="' + FOTO + (PC() && z[2] ? z[2] : z[0]) + '" alt="' + (i ? '' : esc(nomeCorto(p))) + '"' + (i ? ' loading="lazy"' : '') + '>'; }).join('') + '</div>' +
      (p.f.length > 1 ? '<button type="button" class="gal-freccia prima" data-gal="-1" aria-label="' + esc(x.fotoPrima) + '" hidden><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ' + P + '><path d="M15 5l-7 7 7 7"/></svg></button>' +
        '<button type="button" class="gal-freccia dopo" data-gal="1" aria-label="' + esc(x.fotoDopo) + '"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ' + P + '><path d="M9 5l7 7-7 7"/></svg></button>' : '') +
      '<button type="button" class="cuore-tasto" data-pref="' + p.id + '" aria-pressed="' + pref + '" aria-label="' + esc(x.salva) + '">' + ico('cuore') + '</button>' +
      // L 21/12: «Provalo» in basso a destra sulla foto, icona dell'orologio sul polso (solo orologi)
      // L 22/12 (voce 52): non sui pezzi venduti (si sarebbe consumata una prova su un pezzo che non si può comprare)
      // L 22/12 (voce 58): sugli anelli il lettore di schermo dice «Provalo al dito», non «al polso»
      // R3 22/12 (scelta d): e solo se la pagina ha un modo di fare la prova (provaSi)
      (provaSi() && p.ok && (p.t === 'r' || ANELLO.test(p.n)) ? '<button type="button" class="polso-tasto" data-polso aria-label="' + esc(p.t === 'r' ? x.polso : x.dito) + '"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ' + P + '><path d="M1.5 9.2h5.6M16.9 9.2h5.6M1.5 14.8h5.6M16.9 14.8h5.6"/><path d="M9.6 7.4 10.2 3h3.6l.6 4.4M9.6 16.6l.6 4.4h3.6l.6-4.4"/><circle cx="12" cy="12" r="5"/><path d="M12 9.6V12l1.6 1"/></svg><span>' + esc((SCHEDA_H[lingua] || SCHEDA_H.es).prova) + '</span></button>' : '') + '</section>' +
      (p.f.length > 1 ? '<div class="segmenti">' + p.f.map(function (z, i) { return '<button type="button" data-foto="' + i + '" aria-label="' + esc(f(x.fotoN, { n: i + 1, t: p.f.length })) + '" aria-current="' + !i + '"><i' + (i ? '' : ' class="on"') + '></i></button>'; }).join('') + '</div>' : '');
    // L 21/12 (come Bulgari): nome, sottotitolo grigio, prezzo, righe di testo, tasto nero; sotto «Dettagli del prodotto ›» e «Pagamento ›»
    // che aprono una scheda da destra, poi i link con icona (appuntamento, WhatsApp, boutique). Via le tendine e il riquadro «Assistenza».
    var H = SCHEDA_H[lingua] || SCHEDA_H.es, B2 = BULGARI_T[lingua] || BULGARI_T.es, cond = (p.t === 'r' ? T().stato[p.e] : TB().stati[p.e]) || '';
    // R4-1 22/12 (controllo R3, punto 2): su un pezzo venduto anche «Preguntar por WhatsApp» e «Contacto» (pannello Detalles) mandano il
    // messaggio del pezzo simile (msgSimile), come il tasto grande; prima chiedevano «¿Sigue disponible?» di un pezzo segnato «Vendido»
    var msgWa = p.ok ? msgPezzo(p) : msgSimile(p), chiediP = p.p > 0 ? S.chiedi : H.chiediPrezzo;
    var dt = descTradotta(p), desc = dt ? (dt.frase ? '<p>' + esc(dt.frase) + '</p>' : '') : (lingua !== 'es' ? '<p class="piccolo">' + esc(S.originale) + '</p>' : '') + descBreve(p).map(function (s) { return '<p>' + esc(s) + '</p>'; }).join('');
    var dati = [['marca', S.marca, p.m], ['movimento', RIGHE_DESC.movimento[Math.max(0, LINGUE.indexOf(lingua))], movimento(p, true)], ['diametro', S.diametro, p.mm ? p.mm + ' mm' : ''], ['anno', S.anno, p.ano], ['stato', S.stato, cond], ['carte', S.carte, p.t === 'r' ? carte(p, H, S) : '']]
      .concat(dt ? dt.righe.filter(function (z) { return z[2] !== 'movimento'; }).map(function (z) { return [z[2], z[0], z[1]]; }) : []).filter(function (z) { return z[2]; });
    var chiudiP = '<button type="button" data-chiudi aria-label="' + esc(t.a11y.chiudi) + '">' + ico('chiudi') + '</button>';
    var pannelli = '<div class="velo da-destra" id="pan-dett" role="dialog" aria-modal="true" aria-label="' + esc(B2.dett) + '" aria-hidden="true"><div class="velo-testa pan-testa"><h2>' + esc(B2.dett) + '</h2>' + chiudiP + '</div>' +
      '<div class="pan-corpo">' + desc + '<ul class="pan-righe">' + dati.map(function (z) { return '<li>' + icoRiga(z[0]) + '<span>' + esc(z[1]) + duePunti() + esc(z[2]) + '</span></li>'; }).join('') + '</ul>' +
      (p.ref ? '<p class="pan-ref"><span>' + esc(S.ref) + '</span><span>' + esc(p.ref) + '</span></p>' : '') +
      '<div class="pan-aiuto"><h3>' + esc(B2.info[0]) + '</h3><p>' + esc(B2.info[1]) + '</p><a href="' + wa(t.waVisita) + '" target="_blank" rel="noopener">' + esc(t.visita) + '</a><a href="' + msgWa + '" target="_blank" rel="noopener">' + esc(B2.info[2]) + '</a></div></div></div>';
    var FQ = B.faq.voci, SB = SOTTO_B[lingua] || SOTTO_B.es;
    pannelli += '<div class="velo da-destra" id="pan-faq" role="dialog" aria-modal="true" aria-label="' + esc(B.faq.titolo) + '" aria-hidden="true"><div class="velo-testa pan-testa"><h2>' + esc(B.faq.titolo) + '</h2>' + chiudiP + '</div>' +
      '<div class="pan-corpo pan-dom">' + domandeR(FQ) + '</div></div>';
    var giu = '<svg class="ico freccia-giu" viewBox="0 0 24 24" aria-hidden="true" ' + P + '><path d="M6 9l6 6 6-6"/></svg>';
    function tendina(k, titolo, dentro) { return '<div class="riga-acc"><button type="button" class="riga-pan" data-riga="' + k + '" aria-expanded="false"><span>' + esc(titolo) + '</span>' + giu + '</button><div class="sotto"><div><div class="dom-in">' + dentro + '</div></div></div></div>'; }
    // L 21/12: via nome, frase e «Leggi di più»; al loro posto una fascia col marchio (scelta B: crema con filetti oro; la nera era troppo scura)
    var stacco = '<div class="fascia-m"><span>LUXURY LABEL</span><small>Boutique · Madrid</small></div>';
    var bloccoB = stacco + '<section class="info-b">' +
      '<div class="righe-pan">' + tendina('sped', SB.sped, domandeR([FQ[3], FQ[5]])) + (p.t === 'r' ? tendina('gar', SB.gar, domandeR([FQ[0], FQ[2], FQ[1]])) : '') +
      '<button type="button" class="riga-pan" data-apri="pan-faq"><span>' + esc(B.faq.titolo) + '</span><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ' + P + '><path d="M9 6l6 6-6 6"/></svg></button></div></section>';
    var sotto = [materiale(p), p.t === 'r' ? quadranteBreve(p) : ''].filter(Boolean).join(' · ');
    var mov = movimento(p), movN = RIGHE_DESC.movimento[Math.max(0, LINGUE.indexOf(lingua))];
    var righe = (mov || cond || (p.t === 'r' && p.mm)) ? '<div class="dati-h">' + (mov ? '<p>' + esc(movN) + duePunti() + '<b>' + esc(mov) + '</b></p>' : '') + (cond ? '<p>' + esc(S.stato) + duePunti() + '<b>' + esc(cond) + '</b></p>' : '') + (p.t === 'r' && p.mm ? '<p>' + esc(H.cassa) + duePunti() + '<b>' + esc(p.mm) + ' mm</b></p>' : '') + '</div>' : '';
    var destra = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ' + P + '><path d="M9 6l6 6-6 6"/></svg>';
    var h = gal + '<section class="info info-h">' + (PC() ? briciole(p, t) : '') + '<h1' + (nomeCorto(p).length > 34 ? ' class="lungo"' : '') + '>' + esc(nomeCorto(p)) + '</h1>' + (sotto ? '<p class="sotto-h">' + esc(sotto) + '</p>' : '') +
      '<p class="prezzo-h">' + (p.p > 0 ? esc(euro(p.p)) : esc(S.consultare)) + (p.ok ? '' : ' <span class="bollino">' + esc(vendutoDi(p)) + '</span>') + '</p>' + righe + // L 22/12 (passo L1): in francese «Vendu» per i gioielli
      // L 22/12 (voce 4): i pezzi che non si comprano online ma sono disponibili («Prezzo su richiesta») hanno al posto del tasto il link «Chiedi il prezzo su WhatsApp»
      // R3 22/12 (scelta b di Luca): un pezzo venduto non ha più «Añadir al carrito» grigio e spento (sembrava un guasto). Al suo posto il tasto
      // principale, stesso stile, apre WhatsApp della boutique (nuova scheda, come gli altri link WhatsApp) con «Te buscamos una pieza similar»
      // e il messaggio msgSimile(p). Prezzo e bollino «Vendido» restano; nel carrello non entra (qui niente data-aggiungi, e il clic vuole compra(p))
      (compra(p) ? '<button type="button" class="btn" data-aggiungi="' + p.id + '">' + esc(nelCarrello ? S.aggiunto : S.aggiungi) + '</button>'
        : '<a class="btn" href="' + msgWa + '" target="_blank" rel="noopener">' + esc(p.ok ? chiediP : H.simile) + '</a>') +
      '<div class="righe-pan"><button type="button" class="riga-pan" data-apri="pan-dett"><span>' + esc(B2.dett) + '</span>' + destra + '</button><div class="riga-acc"><button type="button" class="riga-pan" data-riga="pag" aria-expanded="false"><span>' + esc(x.pagamento) + '</span><svg class="ico freccia-giu" viewBox="0 0 24 24" aria-hidden="true" ' + P + '><path d="M6 9l6 6 6-6"/></svg></button>' +
      '<div class="sotto"><div><ul class="pag-l">' + H.pag.map(function (v) { return '<li>' + esc(v) + '</li>'; }).join('') + '</ul></div></div></div></div>' +
      '<div class="link-b"><a href="' + wa(t.waVisita) + '" target="_blank" rel="noopener">' + icoRiga('anno') + '<span>' + esc(t.visita) + '</span></a>' +
      '<a href="' + msgWa + '" target="_blank" rel="noopener">' + ico('wa') + '<span>' + esc(S.chiedi) + '</span></a></div></section>' + bloccoB + pannelli;
    var simili = correlati(p);
    if (simili.length) h += '<section class="correlati"><h2 class="corr-testa">' + esc(S.simili) + '</h2><div class="corr-griglia">' + simili.map(function (z) {
      return '<a class="corr" href="#/p/' + z.s + '"><span class="corr-foto"><img src="' + FOTO + z.f[0][0] + '" alt="" loading="lazy"></span><b>' + esc(nomeScheda(z)) + '</b>' +
        (z.ok ? '<span class="corr-prezzo">' + esc(z.p > 0 ? euro(z.p) : S.consultare) + '</span>' : '<span class="corr-prezzo venduto">' + esc(vendutoDi(z)) + '</span>') + '</a>'; // L 22/12 (passo L1, voce 24)
    }).join('') + '</div></section>';
    // in basso, ferma: prezzo e «Aggiungi al carrello» (idea 8)
    if (compra(p)) h += '<div class="barra-compra"><span>' + esc(euro(p.p)) + '</span><button type="button" class="btn" data-aggiungi="' + p.id + '">' + esc(nelCarrello ? S.aggiunto : S.aggiungi) + '</button></div>';
    else if (p.ok) h += '<div class="barra-compra"><a class="btn" href="' + msgWa + '" target="_blank" rel="noopener">' + esc(chiediP) + '</a></div>'; // L 22/12 (voce 4)
    // R4-1 22/12 (controllo R3, punto 1): sulla pagina di un pezzo venduto niente bolla della chat. Il tasto grande è già WhatsApp (col
    // messaggio del pezzo simile) e la bolla, fissa in basso a destra, ne copriva la fine: al telefono in francese «…PIÈCE SIMILAI» già
    // all'apertura, a 360 px in tutte le lingue. Sotto restano «Preguntar por WhatsApp» e «Contacto»
    // R4-2 22/12 (verifica 1, punto 1): niente bolla neanche sui pezzi «su richiesta» (i gioielli senza prezzo, oggi 9): il loro tasto grande
    // e la barra in basso sono già WhatsApp col messaggio del pezzo, e a 360-375 px la bolla copriva la fine di «Chiedi il prezzo su WhatsApp»
    // (it, en, fr: fino a 17 px). La bolla resta solo dove il tasto grande è «Aggiungi al carrello», cioè compra(p)
    if (compra(p)) h += '<a class="chat-tondo" href="' + msgWa + '" target="_blank" rel="noopener" aria-label="' + esc(S.chiedi) + '"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ' + P + '><path d="M4 4.5h10.5A1.5 1.5 0 0 1 16 6v6a1.5 1.5 0 0 1-1.5 1.5H9l-4 3v-3H4A1.5 1.5 0 0 1 2.5 12V6A1.5 1.5 0 0 1 4 4.5z"/><path d="M16 8.5h3.5A1.5 1.5 0 0 1 21 10v6a1.5 1.5 0 0 1-1.5 1.5h-1v3l-4-3H11a1.5 1.5 0 0 1-1.5-1.5v-1"/></svg></a>';
    return h;
  }

  // ---------- 5 · carrello, preferiti, vendi, laboratorio, boutique ----------
  function pagCarrello(t) {
    var C = TB().carrello, S = TB().scheda, ids = carrello(), l = ids.map(pezzo).filter(Boolean);
    // L 22/12 (voce 24): i pezzi salvati che non si possono più comprare (venduti, tolti dal negozio, «Prezzo su richiesta») escono dal carrello e una riga lo dice, una volta sola
    var tolti = idsDi('ll-carrello').filter(function (id) { return ids.indexOf(id) < 0; }).length, x = X();
    if (tolti) scrivi('ll-carrello', JSON.stringify(ids));
    var h = '<section class="sez pagina-stretta"><h1>' + esc(C.titolo) + '</h1>' + (tolti ? '<p class="carr-tolti" role="status">' + esc(f(tolti > 1 ? x.toltiN : x.tolto1, { n: tolti })) + '</p>' : '');
    if (!l.length) return h + '<p>' + esc(C.vuoto) + '</p><a class="btn" href="#/relojes">' + esc(C.continua) + '</a></section>';
    var tot = 0;
    h += '<ul class="righe-carr">' + l.map(function (p) { tot += p.p > 0 ? p.p : 0; return '<li><a href="#/p/' + p.s + '"><img src="' + foto(p) + '" alt=""></a><div><b>' + esc(nomeCorto(p)) + '</b><small>' + esc(descrizione(p, t)) + '</small><span class="prezzo">' + (p.p > 0 ? esc(euro(p.p)) : esc(S.consultare)) + '</span>' +
      '<button type="button" class="btn-2" data-togli="' + p.id + '">' + esc(C.togli) + '</button></div></li>'; }).join('') + '</ul>';
    // L 22/12 (passo L1, voce 22, scelta 1A di Luca): si paga sul negozio WooCommerce di oggi. Con un pezzo solo «Finalizar compra» porta al
    // carrello del negozio con quel pezzo dentro (PAGA + id, nella stessa scheda: il negozio lo accetta già). Con 2 o più pezzi un link solo non
    // basta: finché non c'è l'accesso al WordPress, il tasto apre WhatsApp della boutique con l'elenco già scritto (waCarrello) e sotto una riga
    // lo spiega (C.piu, testi-base.js). Tolta la nota «Vista previa…» (C.anteprima) che era per Nunzio.
    // QUANDO CI SARÀ L'ACCESSO AL WORDPRESS (un piccolo codice che accetti più id nello stesso link, es. ?add-to-cart=13168,13215): usare per
    // tutti i casi PAGA + ids.join(',') nella stessa scheda e togliere il ramo WhatsApp, waCarrello() e C.pagaWa / C.piu / C.msg
    // R3 22/12 (scelta c di Luca): con 2 o più pezzi il tasto dice C.pagaWa («Terminar por WhatsApp»), perché apre WhatsApp; con 1 resta C.paga
    var vai = l.length === 1 ? '<a class="btn" href="' + PAGA + l[0].id + '">' + esc(C.paga) + '</a>'
      : '<a class="btn" href="' + waCarrello(l, tot) + '" target="_blank" rel="noopener">' + esc(C.pagaWa || C.paga) + '</a><p class="piccolo">' + esc(C.piu) + '</p>';
    h += '<dl class="totali"><dt>' + esc(C.subtotale) + '</dt><dd>' + esc(euro(tot)) + '</dd><dt>' + esc(C.spedizione) + '</dt><dd>' + esc(C.gratis) + '</dd></dl>' +
      vai + '<a class="btn-2" href="#/relojes">' + esc(C.continua) + '</a></section>';
    return h;
  }
  var PAGA = 'https://luxurylabelspain.com/carrito/?add-to-cart=';
  // messaggio WhatsApp per pagare 2 o più pezzi: saluto, una riga per pezzo (nome, referenza se c'è, prezzo), totale e domanda (TB().carrello.msg)
  function waCarrello(l, tot) {
    var m = TB().carrello.msg;
    return wa([m[0]].concat(l.map(function (p) { return '- ' + nomeCorto(p) + (p.ref ? ' ' + p.ref : '') + ' · ' + euro(p.p); }), [m[1] + ' ' + euro(tot), m[2]]).join('\n')); // m[1] ha già i due punti («Total :» in francese)
  }
  // L 21/12: lista desideri come Swarovski: un pezzo per riga su fondo bianco, sotto «Aggiungi al carrello» e il cestino;
  // in fondo «Aggiungi tutto al carrello», poi «Consigliato per te» che si scorre di lato
  var PREF_S = {
    it: { mat: 'Materiale', ref: 'Referenza', dom: 'Vuoi acquistare tutta la tua lista desideri?', tutto: 'Aggiungi tutto al carrello', cons: 'Consigliato per te', togli: 'Togli dalla lista desideri', avanti: 'Avanti', indietro: 'Indietro' },
    es: { mat: 'Material', ref: 'Referencia', dom: '¿Quieres comprar toda tu lista de deseos?', tutto: 'Añadir todo al carrito', cons: 'Recomendado para ti', togli: 'Quitar de la lista de deseos', avanti: 'Siguiente', indietro: 'Anterior' },
    en: { mat: 'Material', ref: 'Reference', dom: 'Would you like to buy your whole wishlist?', tutto: 'Add all to cart', cons: 'Recommended for you', togli: 'Remove from wishlist', avanti: 'Next', indietro: 'Previous' },
    fr: { mat: 'Matière', ref: 'Référence', dom: 'Souhaitez-vous acheter toute votre liste de souhaits ?', tutto: 'Tout ajouter au panier', cons: 'Recommandé pour vous', togli: 'Retirer de la liste de souhaits', avanti: 'Suivant', indietro: 'Précédent' }
  };
  var CESTINO = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 6.5h16M9.5 6.5V4.5h5v2M6.5 6.5l1 13.5h9l1-13.5M10 10v7M12 10v7M14 10v7"/></svg>';
  function prezzoDi(p) { return p.p > 0 ? euro(p.p) : TB().scheda.consultare; }
  // messaggio WhatsApp di un pezzo (scheda del pezzo, lista desideri)
  function msgPezzo(p) { var S = TB().scheda; return wa(f(S.msg, { nome: nomeCorto(p) + (p.ref ? ' ' + p.ref : ''), prezzo: prezzoDi(p) })); }
  // R3 22/12 (scelta b di Luca): messaggio WhatsApp di un pezzo venduto (tasto «Te buscamos una pieza similar» della sua pagina): saluto, nome e
  // referenza se c'è del pezzo che non è più disponibile, richiesta di cercarne uno simile. Nessuna parola che cambia col genere del pezzo
  function msgSimile(p) { var H = SCHEDA_H[lingua] || SCHEDA_H.es; return wa(f(H.msgSimile, { nome: nomeCorto(p) + (p.ref ? ' ' + p.ref : '') })); }
  // L 22/12 (voce 13): frecce di una fila che scorre di lato, nascoste all'inizio e alla fine; se quella col fuoco sparisce, il fuoco passa all'altra
  function frecce(prima, dopo, inizio, fine) {
    var a = document.activeElement;
    if (prima) prima.hidden = inizio;
    if (dopo) dopo.hidden = fine;
    if (a && a.hidden) { var o = a === prima ? dopo : a === dopo ? prima : null; if (o && !o.hidden) o.focus({ preventScroll: true }); }
  }
  // la fila ha un margine interno e le schede si agganciano: l'inizio è scrollLeft = margine sinistro (12 px), non 0
  function frecceCons(sc) { var b = sc.parentNode, cs = getComputedStyle(sc), pl = parseFloat(cs.paddingLeft) || 0, pr = parseFloat(cs.paddingRight) || 0;
    frecce($('.pref-freccia.indietro', b), $('.pref-freccia.avanti', b), sc.scrollLeft <= pl + 4, sc.scrollLeft + sc.clientWidth >= sc.scrollWidth - pr - 4); }
  function pagPreferiti(t) {
    var x = X(), P = PREF_S[lingua] || PREF_S.es, S = TB().scheda, c = carrello();
    var l = preferiti().map(function (id) { return CAT.filter(function (p) { return p.id === id; })[0]; }).filter(Boolean);
    var h = '<section class="pref-pag"><h1>' + esc(x.prefTitolo) + '</h1>';
    if (!l.length) return h + '<div class="pref-lista pref-vuota"><p>' + esc(x.prefVuoti) + '</p><a class="btn" href="#/relojes">' + esc(x.scopriTutto) + '</a></div></section>';
    h += '<div class="pref-lista">' + l.map(function (p) {
      var dentro = c.indexOf(p.id) >= 0, mat = materiale(p);
      return '<article class="pref-pezzo"><a class="foto" href="#/p/' + p.s + '"><img src="' + FOTO + p.f[0][0] + '" alt="" loading="lazy"></a>' +
        // L 22/12 (passo L1, voce 24): un venduto ha «Vendido» al posto del prezzo (prima il prezzo e, più sotto al posto del tasto, «Vendido»)
        '<a class="pref-nome" href="#/p/' + p.s + '">' + esc(nomeCorto(p)) + '</a><p class="pref-prezzo' + (p.ok ? '' : ' venduto') + '">' + esc(p.ok ? prezzoDi(p) : vendutoDi(p)) + '</p>' +
        (mat ? '<p class="pref-riga">' + esc(P.mat) + duePunti() + esc(mat) + '</p>' : '') + (p.ref ? '<p class="pref-riga">' + esc(P.ref) + duePunti() + esc(p.ref) + '</p>' : '') +
        '<div class="pref-azioni">' + (compra(p) ? '<button type="button" class="btn" data-aggiungi="' + p.id + '">' + esc(dentro ? S.aggiunto : S.aggiungi) + '</button>' :
          // L 22/12 (voce 4): «Prezzo su richiesta» = link a WhatsApp col messaggio della scheda, non «Aggiungi al carrello»
          // R4-1 22/12 (controllo R3, punto 3): un pezzo venduto ha lo stesso tasto della sua pagina, «Te buscamos una pieza similar» (WhatsApp col
          // messaggio msgSimile); prima qui non aveva nessun tasto
          p.ok ? '<a class="btn" href="' + msgPezzo(p) + '" target="_blank" rel="noopener">' + esc(p.p > 0 ? S.chiedi : (SCHEDA_H[lingua] || SCHEDA_H.es).chiediPrezzo) + '</a>'
            : '<a class="btn" href="' + msgSimile(p) + '" target="_blank" rel="noopener">' + esc((SCHEDA_H[lingua] || SCHEDA_H.es).simile) + '</a>') +
        '<button type="button" class="pref-via" data-pref-via="' + p.id + '" aria-label="' + esc(P.togli) + '">' + CESTINO + '</button></div></article>';
    }).join('');
    if (l.filter(compra).length > 1) h += '<div class="pref-tutto"><p>' + esc(P.dom) + '</p><button type="button" class="btn" data-tutti-carrello>' + esc(P.tutto) + '</button></div>';
    h += '</div>';
    var visti = {}, cons = [];
    l.forEach(function (p) { correlati(p).forEach(function (z) { if (!visti[z.id] && preferiti().indexOf(z.id) < 0 && cons.length < 8) { visti[z.id] = 1; cons.push(z); } }); });
    if (cons.length) h += '<div class="pref-cons"><h2>' + esc(P.cons) + '</h2><div class="pref-scorri">' + cons.map(function (z) {
      return '<a class="pref-carta" href="#/p/' + z.s + '"><span class="foto"><img src="' + FOTO + z.f[0][0] + '" alt=""></span><b>' + esc(nomeScheda(z)) + '</b><small>' + esc(materiale(z) || '') + '</small>' + (z.ok ? '<span>' + esc(prezzoDi(z)) + '</span>' : '<span class="venduto">' + esc(vendutoDi(z)) + '</span>') + '</a>'; // L 22/12 (passo L1, voce 24)
    }).join('') + '</div><button type="button" class="pref-freccia indietro" data-scorri="-1" aria-label="' + esc(P.indietro) + '" hidden><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<button type="button" class="pref-freccia avanti" data-scorri="1" aria-label="' + esc(P.avanti) + '"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5l7 7-7 7"/></svg></button></div>'; // L 22/12 (voce 13): anche la freccia indietro
    return h + '</section>';
  }
  function eroePagina(nome, occhiello, titolo, testo) {
    return '<section class="eroe eroe-basso">' + video(nome, 'video eroe-video') + '<div class="eroe-velo"></div><div class="eroe-testo">' + (occhiello ? '<p class="etichetta">' + esc(occhiello) + '</p>' : '') + '<h1>' + esc(titolo) + '</h1><p>' + esc(testo) + '</p></div></section>';
  }

  // L 21/12: modulo «Vendi» rifatto come la versione B su Figma (pagina unica, campi con la riga sotto, risposte a bottoni).
  // Scatola e garanzia: si possono scegliere tutte e due, «Nessuna» toglie le altre. Si invia appena ci sono marca e modello.
  var MOD_V = {
    it: { tit: ['Il tuo orologio', 'Foto', 'I tuoi dati'], scegli: 'Scegli la marca', altra: 'Altra marca', quale: 'Quale marca?', esQuale: 'es. Patek Philippe', marca: 'Marca', modello: 'Modello o referenza', esMod: 'es. Submariner 124060', anno: 'Anno di acquisto', esAnno: 'es. 2019',
      sg: 'Scatola e garanzia', sgO: ['Scatola', 'Garanzia', 'Nessuna'], cond: 'Condizioni', condO: ['Come nuovo', 'Buone', 'Segni d\u2019uso'], fotoO: ['Fronte', 'Retro', 'Chiusura'], fotoN: 'Le foto non partono con il messaggio: dopo l\u2019invio allegale nella chat di WhatsApp.',
      prezzo: 'Quanto vorresti?', nome: 'Nome', manca: 'Per inviare bastano marca e modello.',
      fotoS: 'Le foto partono a parte: dopo aver inviato il messaggio, torna su questa pagina per mandarcele.', dopoT: 'Ora mandaci le foto', dopoR: 'Tocca il tasto, scegli WhatsApp e poi la chat \u00abLuxury Label\u00bb.', dopoB: 'Invia le foto', dopoOk: 'Grazie. Se le foto non sono arrivate nella chat, tocca di nuovo il tasto.',
      m: ['Ciao, vorrei una valutazione del mio orologio.', 'Marca', 'Modello', 'Anno', 'Scatola e garanzia', 'Condizioni', 'Vorrei', 'Nome', 'Ora ti mando le foto.'] },
    es: { tit: ['Tu reloj', 'Fotos', 'Tus datos'], scegli: 'Elige la marca', altra: 'Otra marca', quale: '\u00bfQu\u00e9 marca?', esQuale: 'ej. Patek Philippe', marca: 'Marca', modello: 'Modelo o referencia', esMod: 'ej. Submariner 124060', anno: 'A\u00f1o de compra', esAnno: 'ej. 2019',
      sg: 'Caja y garant\u00eda', sgO: ['Caja', 'Garant\u00eda', 'Ninguna'], cond: 'Estado', condO: ['Como nuevo', 'Bueno', 'Con marcas de uso'], fotoO: ['Frente', 'Trasera', 'Cierre'], fotoN: 'Las fotos no se env\u00edan con el mensaje: despu\u00e9s del env\u00edo, adj\u00fantalas en el chat de WhatsApp.',
      prezzo: '\u00bfCu\u00e1nto te gustar\u00eda?', nome: 'Nombre', manca: 'Para enviar bastan marca y modelo.',
      fotoS: 'Las fotos van aparte: despu\u00e9s de enviar el mensaje, vuelve a esta p\u00e1gina para mand\u00e1rnoslas.', dopoT: 'Ahora m\u00e1ndanos las fotos', dopoR: 'Toca el bot\u00f3n, elige WhatsApp y luego el chat \u00abLuxury Label\u00bb.', dopoB: 'Enviar las fotos', dopoOk: 'Gracias. Si las fotos no han llegado al chat, vuelve a tocar el bot\u00f3n.',
      m: ['Hola, quiero tasar mi reloj.', 'Marca', 'Modelo', 'A\u00f1o', 'Caja y garant\u00eda', 'Estado', 'Me gustar\u00eda', 'Nombre', 'Ahora te mando las fotos.'] },
    en: { tit: ['Your watch', 'Photos', 'Your details'], scegli: 'Choose the brand', altra: 'Other brand', quale: 'Which brand?', esQuale: 'e.g. Patek Philippe', marca: 'Brand', modello: 'Model or reference', esMod: 'e.g. Submariner 124060', anno: 'Year of purchase', esAnno: 'e.g. 2019',
      sg: 'Box and papers', sgO: ['Box', 'Papers', 'None'], cond: 'Condition', condO: ['As new', 'Good', 'Signs of wear'], fotoO: ['Front', 'Back', 'Clasp'], fotoN: 'The photos are not sent with the message: after sending, attach them in the WhatsApp chat.',
      prezzo: 'How much would you like?', nome: 'Name', manca: 'Brand and model are enough to send.',
      fotoS: 'The photos go separately: once the message is sent, come back to this page to send them to us.', dopoT: 'Now send us the photos', dopoR: 'Tap the button, choose WhatsApp and then the \u201cLuxury Label\u201d chat.', dopoB: 'Send the photos', dopoOk: 'Thank you. If the photos have not reached the chat, tap the button again.',
      m: ['Hello, I would like a valuation of my watch.', 'Brand', 'Model', 'Year', 'Box and papers', 'Condition', 'I would like', 'Name', 'I am sending you the photos now.'] },
    fr: { tit: ['Votre montre', 'Photos', 'Vos coordonn\u00e9es'], scegli: 'Choisissez la marque', altra: 'Autre marque', quale: 'Quelle marque ?', esQuale: 'ex. Patek Philippe', marca: 'Marque', modello: 'Mod\u00e8le ou r\u00e9f\u00e9rence', esMod: 'ex. Submariner 124060', anno: 'Ann\u00e9e d\u2019achat', esAnno: 'ex. 2019',
      sg: 'Bo\u00eete et papiers', sgO: ['Bo\u00eete', 'Papiers', 'Aucun'], cond: '\u00c9tat', condO: ['Comme neuf', 'Bon', 'Traces d\u2019usure'], fotoO: ['Face', 'Dos', 'Fermoir'], fotoN: 'Les photos ne partent pas avec le message : apr\u00e8s l\u2019envoi, joignez-les dans le chat WhatsApp.',
      prezzo: 'Combien souhaitez-vous ?', nome: 'Nom', manca: 'La marque et le mod\u00e8le suffisent pour envoyer.',
      fotoS: 'Les photos partent s\u00e9par\u00e9ment : une fois le message envoy\u00e9, revenez sur cette page pour nous les transmettre.', dopoT: 'Envoyez-nous maintenant les photos', dopoR: 'Touchez le bouton, choisissez WhatsApp puis la discussion \u00abLuxury Label\u00bb.', dopoB: 'Envoyer les photos', dopoOk: 'Merci. Si les photos ne sont pas arriv\u00e9es dans la discussion, touchez \u00e0 nouveau le bouton.',
      m: ['Bonjour, je souhaite faire estimer ma montre.', 'Marque', 'Mod\u00e8le', 'Ann\u00e9e', 'Bo\u00eete et papiers', '\u00c9tat', 'Je souhaiterais', 'Nom', 'Je vous envoie les photos maintenant.'] }
  };
  // L 22/12 (voci 26 e 29): m[8] senza numero di foto (usciva «1 fotos»), nota delle foto più chiara e più grande, quale/esQuale = campo per «Altra marca»
  function MV() { return MOD_V[lingua] || MOD_V.it; }
  // L 22/12 (passo L2, voce 29, scelta 4A di Luca): nel modulo un elenco fisso delle marche, in ordine alfabetico, con «Otra marca» in fondo
  // (MOD_V.altra, col campo per scriverla). Prima erano le marche degli orologi in catalogo (conteggi(OROLOGI), tolta): mancavano Patek Philippe,
  // Panerai, Breguet... e la lista cambiava quando si vendeva l'unico pezzo di una marca
  var MARCHE_VENDI = ['Audemars Piguet', 'Breguet', 'Breitling', 'Bulgari', 'Cartier', 'Chopard', 'Franck Muller', 'Hublot', 'IWC', 'Jaeger-LeCoultre',
    'Montblanc', 'Omega', 'Panerai', 'Patek Philippe', 'Rolex', 'TAG Heuer', 'Tudor', 'Vacheron Constantin', 'Zenith'];
  // L 22/12 (passo L2, voce 26, scelta 3A di Luca): le foto partono davvero, in due tempi. 1) «Pedir tasación por WhatsApp» apre WhatsApp col
  // messaggio come prima: così la chat con la boutique nasce anche per chi non le ha mai scritto. 2) Tornando sul sito (visibilitychange o focus,
  // dopo che la pagina è stata lasciata) sotto il tasto compare «Ora mandaci le foto», col tasto che apre la condivisione del telefono con le foto
  // scelte, così come sono (parte solo col tocco della persona, mai da sola). Solo sugli schermi touch, come «Salva» della prova al polso (voce 68):
  // Chrome per Windows dice di sì a canShare ma apre la condivisione del sistema. Senza condivisione (computer, browser vecchi) o se non parte,
  // resta la nota «allegale nella chat di WhatsApp» (fotoN); sul telefono che condivide, sotto le foto, fotoS dice di tornare qui dopo il messaggio
  function aDito() { return !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches); }
  // versione per computer (passo 1, SPEC 17): vero da 1.024 px di larghezza, la stessa soglia del blocco @media (min-width:1024px) di index.html.
  // Le scelte del JS fatte con PC() valgono dal disegno successivo della pagina (SPEC 1.4); il cuore in testata e il velo dei pannelli no:
  // ci sono sempre e li mostra o nasconde il CSS
  function PC() { return !!(window.matchMedia && window.matchMedia('(min-width:1024px)').matches); }
  function condivide(fs) { try { return aDito() && !!navigator.canShare && fs.length > 0 && navigator.canShare({ files: fs }); } catch (e) { return false; } }
  function puoCondividere() { try { return condivide([new File(['x'], 'foto.jpg', { type: 'image/jpeg' })]); } catch (e) { return false; } }
  function fotoScelte(fm) { return $$('input[name="foto"]', fm).map(function (x) { return x.files && x.files[0]; }).filter(function (x) { return x && x.size; }); }
  var attesaFoto = null, uscita = false; // modulo che aspetta il ritorno da WhatsApp; uscita = dopo l'invio la pagina è stata nascosta o ha perso il focus
  function dopoNota(d) {
    var b = $('[data-condividi]', d), fuoco = document.activeElement === b;
    $('#dopo-riga', d).hidden = true; b.hidden = true; $('.dopo-esito', d).textContent = MV().fotoN;
    if (fuoco) d.focus({ preventScroll: true });
  }
  function mostraDopo(fm) {
    var d = $('.mod-dopo', fm); if (!d) return;
    var si = condivide(fotoScelte(fm)), b = $('[data-condividi]', d);
    $('#dopo-riga', d).hidden = !si; b.hidden = !si; $('.dopo-esito', d).textContent = si ? '' : MV().fotoN;
    d.hidden = false;
    d.scrollIntoView({ block: 'center', behavior: riduci ? 'auto' : 'smooth' });
    (si ? b : d).focus({ preventScroll: true });
  }
  function tornato() {
    if (!attesaFoto || !uscita || document.visibilityState === 'hidden') return;
    var fm = attesaFoto; attesaFoto = null; uscita = false;
    if (document.body.contains(fm)) mostraDopo(fm);
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') { if (attesaFoto) uscita = true; } else tornato(); });
  window.addEventListener('blur', function () { if (attesaFoto) uscita = true; });
  window.addEventListener('focus', tornato);
  // R2 22/12 (controllo L2.1): un secondo tocco mentre la condivisione è ancora aperta non fa niente. Prima il telefono lo rifiutava
  // (InvalidStateError) e dopoNota toglieva tasto e riga, anche se poi le foto partivano con la prima. Il segno vale al massimo 4
  // secondi: se il browser non chiude mai la condivisione, il tocco dopo passa e, se viene rifiutato, resta la nota fotoN
  var condVia = 0;
  function condividiFoto(fm) {
    if (condVia && Date.now() - condVia < 4000) return;
    var d = $('.mod-dopo', fm), p;
    try {
      // stesse foto, byte per byte, ma con nomi tutti diversi (1-…, 2-…): l'iPhone chiama «image.jpg» ogni foto scattata dal modulo e con
      // nomi uguali la condivisione rischierebbe di tenerne una sola
      var fs = fotoScelte(fm).map(function (f, i) { return new File([f], (i + 1) + '-' + f.name, { type: f.type, lastModified: f.lastModified }); });
      if (!condivide(fs)) { dopoNota(d); return; }
      p = navigator.share({ files: fs });
    } catch (e) { dopoNota(d); return; }
    var mio = condVia = Date.now();
    // riuscita: dopoOk dice di toccare di nuovo il tasto, quindi tasto e riga tornano visibili (un rifiuto arrivato prima li aveva nascosti)
    Promise.resolve(p).then(function () {
      if (condVia === mio) condVia = 0;
      $('#dopo-riga', d).hidden = false; $('[data-condividi]', d).hidden = false; $('.dopo-esito', d).textContent = MV().dopoOk;
    }, function (e) { if (condVia === mio) condVia = 0; if (!e || e.name !== 'AbortError') dopoNota(d); });
  }
  function modVendi(marche) {
    var M = MV(), V = TB().vendi;
    var sc = function (nome, tipo, opz, escl) {
      return '<div class="scelte">' + opz.map(function (o, i) { return '<label><input type="' + tipo + '" name="' + nome + '" value="' + esc(o) + '"' + (escl && i === opz.length - 1 ? ' data-escl' : '') + '><span>' + esc(o) + '</span></label>'; }).join('') + '</div>';
    };
    return '<form class="modulo modulo-b" id="modulo-vendi" novalidate>' +
      '<h2 class="mod-tit">' + esc(M.tit[0]) + '</h2>' +
      '<label class="sel">' + esc(M.marca) + ' *<select name="marca" required><option value="">' + esc(M.scegli) + '</option>' + marche + '<option>' + esc(M.altra) + '</option></select></label>' +
      /* L 22/12 (voce 78): required sulla marca serve solo al grigio di «Scegli la marca» (select:invalid): il modulo ha novalidate */ '<label class="altra-marca" hidden>' + esc(M.quale) + '<input name="marcaAltra" autocomplete="off" placeholder="' + esc(M.esQuale) + '"></label>' +
      '<label>' + esc(M.modello) + ' *<input name="modello" autocomplete="off" placeholder="' + esc(M.esMod) + '"></label>' +
      '<label>' + esc(M.anno) + '<input name="anno" inputmode="numeric" autocomplete="off" placeholder="' + esc(M.esAnno) + '"></label>' +
      '<fieldset><legend>' + esc(M.sg) + '</legend>' + sc('sg', 'checkbox', M.sgO, true) + '</fieldset>' +
      '<fieldset><legend>' + esc(M.cond) + '</legend>' + sc('cond', 'radio', M.condO) + '</fieldset>' +
      '<h2 class="mod-tit">' + esc(M.tit[1]) + '</h2>' +
      '<div class="foto3">' + M.fotoO.map(function (o) { return '<label><input type="file" accept="image/*" name="foto"><b>+</b><span>' + esc(o) + '</span></label>'; }).join('') + '</div>' +
      '<p class="mod-nota">' + esc(puoCondividere() ? M.fotoS : M.fotoN) + '</p>' +
      '<label>' + esc(M.prezzo) + '<input name="prezzo" inputmode="numeric" autocomplete="off" placeholder="\u20ac"></label>' +
      '<h2 class="mod-tit">' + esc(M.tit[2]) + '</h2>' +
      '<label>' + esc(M.nome) + '<input name="nome" autocomplete="name"></label>' +
      '<button type="submit" class="btn" aria-disabled="true">' + esc(V.invia) + '</button><p class="piccolo manca">' + esc(M.manca) + '</p>' +
      /* L 22/12 (passo L2, voce 26): secondo passo, nascosto finché non si torna da WhatsApp con le foto scelte (mostraDopo) */
      '<div class="mod-dopo" hidden tabindex="-1"><h2 class="mod-tit">' + esc(M.dopoT) + '</h2><p class="mod-nota" id="dopo-riga">' + esc(M.dopoR).replace(/\S*Luxury Label\S*/, '<span class="unito">$&</span>') + '</p>' +
      '<button type="button" class="btn" data-condividi aria-describedby="dopo-riga">' + esc(M.dopoB) + '</button><p class="mod-nota dopo-esito" aria-live="polite"></p></div>' +
      '<p class="piccolo">' + esc(V.nota) + '</p></form>';
  }
  function modPronto(fm) {
    var ok = !!fm.marca.value && fm.modello.value.trim().length > 1;
    var b = fm.querySelector('button[type="submit"]'); b.setAttribute('aria-disabled', ok ? 'false' : 'true');
    fm.querySelector('.manca').hidden = ok;
    return ok;
  }
  function pagVendi(t) {
    var V = TB().vendi, x = X();
    var marche = MARCHE_VENDI.map(function (m) { return '<option>' + esc(m) + '</option>'; }).join('');
    return eroePagina('valutazione', '', V.titolo, V.testo) +
      '<section class="sez">' + testa('', x.passi) + '<ol class="passi">' + V.passi.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></section>' +
      '<section class="sez">' +
      modVendi(marche) + '</section>';
  }
  function pagLab(t) {
    var L = TB().lab;
    return eroePagina('controllo', L.occhiello, L.titolo, L.testo) +
      '<section class="sez"><ul class="servizi">' + L.servizi.map(function (s) { return '<li><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<a class="btn" href="' + wa(L.msg) + '" target="_blank" rel="noopener">' + esc(L.b) + '</a></section>';
  }
  function pagBoutique(t) {
    var B = TB();
    return eroePagina('benvenuto', B.negozio.occhiello, B.negozio.titolo, B.negozio.testo) + rivista(B, X()) +
      '<section class="garanzie">' + B.garanzie.map(function (g, i) { return '<div><span class="oro">' + ico(['scudo', 'cuore', 'pos', 'cerca'][i] || 'scudo') + '</span><b>' + esc(g[0]) + '</b><p>' + esc(g[1]) + '</p></div>'; }).join('') + '</section>' +
      boutique(B);
  }

  // ---------- percorso (#/relojes, #/p/…) ----------
  // L 22/12 (voce 45): un indirizzo tagliato o scritto a mano (es. «%» da solo) non lascia più la pagina bianca
  function dec(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }
  function rotta() {
    var h = location.hash.replace(/^#\/?/, ''), i = h.indexOf('?'), via = i < 0 ? h : h.slice(0, i), par = {};
    (i < 0 ? '' : h.slice(i + 1)).split('&').forEach(function (kv) { if (!kv) return; var a = kv.split('='); par[dec(a[0])] = dec(a[1] || ''); });
    return { via: via.replace(/\/$/, ''), par: par };
  }
  // L 22/12 (voce 7): lo stato della pagina sta nella sua voce della cronologia, così «Indietro» (del browser o del telefono) la riporta com'era:
  // la posizione e, nel catalogo, filtri, ordine e «Mostra altri». Si salva scorrendo (con un piccolo ritardo), cambiando la lista e prima di aprire un link
  function salva() {
    var s = { y: Math.round(window.scrollY) }, c = ST.ctx === 'cat' ? ST : ST.salvo;
    if (c && $('#lista-cat')) { s.f = c.f; s.ord = c.ord; s.quanti = c.quanti; }
    // L 22/12 (voce 17): la voce in più della finestra «Provalo» (js/polso.js) resta riconoscibile, così la sua X la toglie
    if (history.state && history.state.polso) s.polso = 1;
    try { history.replaceState(s, ''); } catch (e) {}
  }
  var salvaT;
  window.addEventListener('scroll', function () { clearTimeout(salvaT); salvaT = setTimeout(salva, 150); }, { passive: true });
  var osservatore = null; var oscala; var oombra;
  function pagina(resta) {
    // L 22/12 (voci 7 e 50): una pagina nuova parte dall'alto; con «Indietro» torna alla posizione salvata; togliendo un pezzo dal carrello o dalla lista desideri (resta) non si muove
    var r = rotta(), t = T(), h, st = history.state, y0 = resta ? window.scrollY : (st && st.y) || 0;
    // R3 22/12 (scelta d di Luca): senza un modo di fare la prova (provaSi) un vecchio link a #/prova o #/privacy-prova porta alla home: l'indirizzo
    // diventa #/ con replaceState (nessuna voce in più nella cronologia, nessun hashchange), così non resta una pagina vuota o a metà
    if ((r.via === 'prova' || r.via === 'privacy-prova') && !provaSi()) { try { history.replaceState(null, '', '#/'); } catch (e) {} r = { via: '', par: {} }; y0 = 0; }
    if (!r.via) h = home(t);
    else if (r.via === 'tienda') h = negozio(t);
    else if (r.via === 'relojes' || r.via === 'joyas') h = catalogo(r, t);
    else if (r.via.indexOf('p/') === 0) h = prodotto(r.via.slice(2), t);
    else if (r.via === 'carrito') h = pagCarrello(t);
    else if (r.via === 'favoritos') h = pagPreferiti(t);
    else if (r.via === 'prova') h = pagProva(t);
    else if (r.via === 'privacy-prova') h = pagInfoProva(t); // L3 22/12 (voce 33): informativa della prova
    else if (r.via === 'vender') h = pagVendi(t);
    else if (r.via === 'taller') h = pagLab(t);
    else if (r.via === 'boutique') h = pagBoutique(t);
    else h = home(t);
    var m = $('#pagina');
    m.innerHTML = h + piede(t);
    // L 22/12 (voce 64): titolo della linguetta nella lingua scelta; nella pagina di un pezzo il suo nome (prima sempre «Relojes de lujo en Madrid»)
    var pt = r.via.indexOf('p/') === 0 ? CAT.filter(function (z) { return z.s === r.via.slice(2); })[0] : null;
    document.title = pt ? nomeCorto(pt) + ' · Luxury Label' : (t.titoloPagina || 'Luxury Label');
    m.className = 'p-' + (r.via.split('/')[0] || 'home');
    if (PC()) $$('.piede-voce').forEach(function (d) { d.open = true; d.firstChild.tabIndex = -1; }); // computer: le voci del piede sono colonne sempre aperte
    document.documentElement.classList.remove('giu');
    if (r.via === 'relojes' || r.via === 'joyas') listaCat();
    // 20/12 (Luca, come i siti di riferimento): titoli con la maiuscola solo all'inizio e senza punto finale
    $$('#pagina h1, #pagina h2').forEach(function (t) { var n = t.lastChild; while (n && n.nodeType === 1) n = n.lastChild; if (n && n.nodeType === 3 && /[^.]\.\s*$/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/\.\s*$/, ''); });
    window.scrollTo(0, y0);
    // #/tienda?sez=joyas (L 21/12, «Scopri» del blocco dei gioielli): il negozio si apre già sulla sezione Gioielli (se non c'è una posizione salvata)
    if (!resta && !(st && st.y) && r.via === 'tienda' && r.par.sez) { var sz = document.getElementById('sez-' + r.par.sez); if (sz) sz.scrollIntoView(); }
    // i video partono solo quando si vedono (meno batteria); chi preme pausa li ferma
    if (osservatore) osservatore.disconnect();
    if ('IntersectionObserver' in window) {
      osservatore = new IntersectionObserver(function (voci) {
        voci.forEach(function (v) {
          var vid = v.target;
          if (v.intersectionRatio >= 0.25) { if (!vid.hasAttribute('data-fermo') && !vid.hasAttribute('data-finito') && !riduci) { var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {}); } }
          else { vid.pause(); if (!v.isIntersecting && vid.hasAttribute('data-finito')) daCapo(vid); }
        });
      }, { threshold: [0, 0.25] });
      $$('#pagina video').forEach(function (v) { prepara(v); osservatore.observe(v); });
    }
    // scaletta: le righe scendono una dopo l'altro quando la lista entra nello schermo
    if (oscala) oscala.disconnect();
    if ('IntersectionObserver' in window && !riduci) {
      oscala = new IntersectionObserver(function (voci) {
        voci.forEach(function (v) { if (v.isIntersecting) { v.target.classList.add('visto'); oscala.unobserve(v.target); } });
      }, { threshold: 0.2 });
      $$('#pagina .scaletta').forEach(function (s) { oscala.observe(s); });
    } else $$('#pagina .scaletta').forEach(function (s) { s.classList.add('visto'); });
    // 20/12 (Luca, idea 2, poi edera): ombra di poche foglie d'edera sul blocco F, si muove solo quando si vede
    if (oombra) oombra.disconnect();
    if ('IntersectionObserver' in window && !riduci) {
      oombra = new IntersectionObserver(function (voci) { voci.forEach(function (v) { v.target.classList.toggle('vivo', v.isIntersecting); }); });
      $$('#pagina .ombra').forEach(function (o) { oombra.observe(o); });
    }
    var g = $('#gal');
    // L 22/12 (voce 13): trattini e frecce seguono la foto che si vede; le frecce spariscono sulla prima e sull'ultima foto
    if (g) {
      var galStato = function () { var i = Math.round(g.scrollLeft / (g.clientWidth || 1)); $$('.segmenti button').forEach(function (d, k) { d.firstChild.classList.toggle('on', k === i); d.setAttribute('aria-current', String(k === i)); }); frecce($('.gal-freccia.prima'), $('.gal-freccia.dopo'), i <= 0, i >= g.children.length - 1); };
      g.addEventListener('scroll', galStato, { passive: true }); galStato();
    }
    $$('.pref-scorri').forEach(frecceCons);
    // barra in basso con prezzo e carrello: compare solo quando il pulsante nero della scheda è passato sopra (L 21/12, come Halden)
    var bc = $('.barra-compra'), bp = $('.info-h .btn');
    if (bc && bp && 'IntersectionObserver' in window) { bc.classList.add('nascosta'); new IntersectionObserver(function (v) { bc.classList.toggle('nascosta', v[0].isIntersecting || v[0].boundingClientRect.top > 0); }).observe(bp); }
    pila();
    salva();
  }
  var riduci = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 20/12 (Luca): niente loop e niente rallentamento: il video arriva in fondo e resta sull'ultimo fotogramma;
  // quando esce del tutto dallo schermo torna all'inizio e, quando si rivede, riparte (come fa Swarovski)
  function iconaVideo(vd, play) { var b = vd.parentNode.querySelector('[data-pausa]'); if (!b) return; b.setAttribute('aria-label', play ? X().play : X().pausa); b.querySelector('path').setAttribute('d', play ? 'M8 5l11 7-11 7z' : 'M9 6v12M15 6v12'); }
  function daCapo(vd) { vd.removeAttribute('data-finito'); try { vd.currentTime = 0; } catch (e) {} iconaVideo(vd, false); }
  // L 21/12 (v83, confronto con Tiffany): durante il video, in basso al centro, riga piccola col nome del pezzo e frase grande su 2 righe sopra «Scopri ora».
  // Quando arriva il fondo la frase grande vola verso l'alto a sinistra rimpicciolendo e sfuma; lì compare la stessa frase piccola (.cart-et).
  // Misure in px del riquadro (k corregge se un genitore è scalato).
  function dueRighe(ti) {
    var bx = ti.parentNode, riga = bx.parentNode.classList.contains('tit-riga'); bx.style.maxWidth = ''; bx.style.fontSize = ''; ti.style.whiteSpace = 'nowrap';
    var w = ti.offsetWidth, lib = bx.offsetWidth; ti.style.whiteSpace = '';
    if (riga) lib = Math.round(lib * 0.92);
    // una riga: se la frase non ci sta, si rimpicciolisce quanto basta
    if (riga) { if (w > lib) bx.style.fontSize = (parseFloat(getComputedStyle(bx).fontSize) * lib / w - 0.3).toFixed(1) + 'px'; return; }
    // L 21/12 (v85): frase corta su una riga, lunga su 2 (va a capo da sola); quella che starebbe in una riga ma toccherebbe i bordi va su 2
    if (w <= lib && w > lib * 0.96) bx.style.maxWidth = Math.ceil(w * 0.62) + 'px';
  }
  function posaTitolo(ca, anima) {
    var et = ca.querySelector('.cart-et'), te = ca.querySelector('.cart-testa'), ti = te && te.querySelector('.cart-tit span'); if (!et || !ti) return;
    dueRighe(ti);
    var tr = '';
    if (ca.classList.contains('bianco')) {
      var prima = te.style.transform; te.style.transition = 'none'; te.style.transform = '';
      var b = te.getBoundingClientRect(), r = ti.getBoundingClientRect(), q = et.getBoundingClientRect(), k = b.width ? te.offsetWidth / b.width : 1;
      var s = parseFloat(getComputedStyle(et).fontSize) / parseFloat(getComputedStyle(ti).fontSize);
      tr = 'translate(' + Math.round(((q.left - b.left) - (r.left - b.left) * s) * k) + 'px,' + Math.round(((q.top - b.top) - (r.top - b.top) * s) * k) + 'px) scale(' + s.toFixed(3) + ')';
      te.style.transform = prima; void te.offsetWidth; te.style.transition = '';
    }
    if (!anima) te.style.transition = 'none';
    te.style.transform = tr;
    if (!anima) { void te.offsetWidth; te.style.transition = ''; }
  }
  window.addEventListener('resize', function () { $$('.con-video').forEach(function (ca) { if (ca.querySelector('.cart-bianco')) posaTitolo(ca, false); }); });
  function prepara(vd) {
    // riquadro in evidenza: poco prima della fine il video sfuma sul pezzo su fondo bianco; quando riparte torna il video
    var ca = vd.closest && vd.closest('.con-video');
    if (ca && ca.querySelector('.cart-bianco')) {
      if (riduci) ca.classList.add('bianco');
      posaTitolo(ca, false);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { posaTitolo(ca, false); });
      vd.addEventListener('timeupdate', function () { if (vd.duration && vd.currentTime > vd.duration - 0.9 && !ca.classList.contains('bianco')) { ca.classList.add('bianco'); posaTitolo(ca, true); } });
      vd.addEventListener('play', function () { if (vd.currentTime < 0.5 && ca.classList.contains('bianco')) { ca.classList.remove('bianco'); posaTitolo(ca, true); } });
    }
    vd.addEventListener('play', function () { if (vd.hasAttribute('data-finito')) daCapo(vd); iconaVideo(vd, false); });
    vd.addEventListener('ended', function () { vd.setAttribute('data-finito', ''); iconaVideo(vd, true); });
  }
  // la carta sotto si scurisce mentre la successiva le scorre sopra
  function pila() {
    $$('.stacco').forEach(function (st) { var or = st.firstElementChild, su = or && or.nextElementSibling; if (!su) return; var vt = su.getBoundingClientRect().top, oh = or.offsetHeight, ko = Math.min(1, Math.max(0, (oh - vt) / oh)); or.style.setProperty('--buio', (ko * 0.5).toFixed(3)); });
    var c = $$('.carta'), vh = window.innerHeight;
    for (var i = 0; i < c.length - 1; i++) { var top = c[i + 1].getBoundingClientRect().top, k = Math.min(1, Math.max(0, 1 - top / vh)); c[i].style.setProperty('--buio', (k * 0.7).toFixed(3)); }
  }
  window.addEventListener('scroll', pila, { passive: true });
  // L 22/12 (voci 17 e 71): cambiando pagina (link o Indietro) si chiudono anche la finestra della prova e la prova aperta in grande
  window.addEventListener('hashchange', function () { if (window.POLSO) window.POLSO.chiudi(); chiudi(); pagina(); });
  var avvisoT;
  function avviso(s) {
    var a = $('#avviso'); if (!a) { a = document.createElement('div'); a.id = 'avviso'; a.setAttribute('role', 'status'); document.body.appendChild(a); }
    a.textContent = s; a.classList.add('su'); clearTimeout(avvisoT); avvisoT = setTimeout(function () { a.classList.remove('su'); }, 2600);
  }
  function aggiornaConta() { var n = carrello().length, c = $('.conta'); if (c) { c.textContent = n; c.hidden = !n; } }
  // R4-1 22/12 (controllo R3, punto 4): carrello o lista desideri cambiati in un'altra scheda del sito (l'evento «storage» arriva solo alle
  // ALTRE schede). Prima questa restava com'era: sul carrello 1 riga e «Finalizar compra» con un pezzo solo, mentre quello salvato ne aveva 2.
  // Ora si aggiornano il numero sulla borsa e quello della lista desideri; carrello e lista desideri, se sono la pagina aperta, si ridisegnano
  // (restando dove sono); nelle altre pagine i tasti «Añadir al carrito», le borse delle schede e il cuore seguono quello che è salvato.
  // e.key null = memoria del sito svuotata. Nessun giro: il ridisegno del carrello scrive solo se toglie pezzi non più acquistabili
  window.addEventListener('storage', function (e) {
    if (e.key !== null && e.key !== 'll-carrello' && e.key !== 'll2-preferiti') return;
    var c = carrello(), pr = preferiti(), S = TB().scheda, v = rotta().via;
    aggiornaConta(); $$('.conta-pref').forEach(function (z) { z.textContent = pr.length || ''; });
    if (v === 'carrito' || v === 'favoritos') { pagina(true); return; }
    $$('[data-aggiungi]').forEach(function (b) { var den = c.indexOf(+b.getAttribute('data-aggiungi')) >= 0; if (b.classList.contains('tf-borsa')) { b.classList.toggle('preso', den); b.setAttribute('aria-pressed', String(den)); } else b.textContent = den ? S.aggiunto : S.aggiungi; });
    $$('[data-pref]').forEach(function (b) { b.setAttribute('aria-pressed', String(pr.indexOf(+b.getAttribute('data-pref')) >= 0)); });
  });

  function disegna() {
    var t = T();
    document.documentElement.lang = lingua;
    // versione per computer (passo 1, SPEC 3): velo scuro sotto menu, filtri, Dettagli e Domande; solo-pc = nascosto sotto i 1.024 px
    $('#app').innerHTML = testata(t) + '<main id="pagina"></main>' + menu(t) + cerca(t) + filtri(t) + '<div class="velo-ombra solo-pc" data-ombra aria-hidden="true"></div>';
    pagina();
  }

  // ---------- aprire e chiudere ----------
  var ultimo = null, ultimoF = null;
  function chiudiFiltri() {
    var v = $('#filtri'); v.classList.remove('aperto'); v.setAttribute('aria-hidden', 'true');
    // L 22/12 (voce 0): la pagina torna a scorrere (resta ferma solo se sotto è ancora aperta la ricerca)
    if (!$('.velo.aperto')) document.documentElement.classList.remove('blocca');
    if (ST.ctx === 'cat') listaCat(); else corpoCerca($('#q').value);
    // L 22/12 (voce 18, ritocco R): se il tasto di partenza è stato ridisegnato, il focus va sul tasto dei filtri del pannello ancora aperto (la
    // ricerca), non su quello della pagina coperta
    if (ultimoF && document.body.contains(ultimoF)) ultimoF.focus(); else { var b = $('.velo.aperto [data-apri="filtri"]') || $('[data-apri="filtri"]'); if (b) b.focus(); }
  }
  function apri(id) {
    var v = $('#' + id); if (!v) return;
    if (id !== 'filtri') ultimo = document.activeElement;
    v.classList.add('aperto'); v.setAttribute('aria-hidden', 'false'); document.documentElement.classList.add('blocca');
    if (id === 'cerca') {
      v.classList.remove('giu'); ST.vista = 'anteprima';
      // L 22/12 (voci 46 e 47): i filtri del catalogo si mettono da parte e tornano uguali chiudendo la ricerca; ogni ricerca parte senza filtri
      if (ST.ctx === 'cat' && $('#lista-cat')) ST.salvo = { f: ST.f, ord: ST.ord, quanti: ST.quanti, base: ST.baseCat };
      ST.ctx = 'cerca'; ST.f = vuoti(); ST.ord = 'ril'; ST.qc = 24; ST.q = '';
      $('#q').value = ''; corpoCerca(''); setTimeout(function () { $('#q').focus(); }, 60);
    }
    else if (id === 'filtri') { ultimoF = document.activeElement; corpoFiltri(); var c = $('button', v); if (c) c.focus({ preventScroll: true }); return; }
    else { var b = $('button, a', v); if (b) b.focus({ preventScroll: true }); }
  }
  function chiudi() {
    clearTimeout(attesa);
    if ($('#cerca.aperto')) {
      $$('#cerca-corpo video').forEach(function (v) { v.pause(); }); // voce 53
      // L 22/12 (voce 46): chiudendo la ricerca nel catalogo tornano i suoi filtri, così lista, pannello e «Mostra N risultati» vanno d'accordo
      if ($('#lista-cat')) { if (ST.salvo) { ST.ctx = 'cat'; ST.f = ST.salvo.f; ST.ord = ST.salvo.ord; ST.quanti = ST.salvo.quanti; ST.baseCat = ST.salvo.base; } else catalogo(rotta(), T()); }
      ST.salvo = null;
    }
    $$('.velo.aperto').forEach(function (v) { v.classList.remove('aperto'); v.setAttribute('aria-hidden', 'true'); });
    document.documentElement.classList.remove('blocca');
    if (ultimo && ultimo.focus) ultimo.focus({ preventScroll: true });
  }

  document.addEventListener('click', function (e) {
    if (e.target.hasAttribute && e.target.hasAttribute('data-ombra')) { if ($('#filtri.aperto')) chiudiFiltri(); else chiudi(); return; } // versione per computer (passo 1, SPEC 3): clic sul velo scuro = X, come Esc
    var el = e.target.closest('button, a'); if (!el) return;
    var hr = el.tagName === 'A' ? el.getAttribute('href') || '' : '';
    // L 22/12 (voce 49): logo e voci che portano alla pagina dove si è già: si chiude il menu e si torna in cima (prima non succedeva niente).
    // Ritocco R: con «riduci movimento» senza animazione, come il resto del sito (anche le frecce dei Nuovi arrivi, qui sotto)
    if (hr.charAt(0) === '#' && hr === (location.hash.length > 1 ? location.hash : '#/')) { e.preventDefault(); chiudi(); window.scrollTo({ top: 0, behavior: riduci ? 'auto' : 'smooth' }); return; }
    if (hr.charAt(0) === '#') salva(); // L 22/12 (voce 7): prima di cambiare pagina si salva dove si era, per tornarci con «Indietro»
    if (el.hasAttribute('data-arrivi')) { var gr = el.closest('.arrivi').querySelector('.arrivi-giro'), cs = gr.children, n2 = Math.max(0, Math.min(cs.length - 1, puntiArrivi(gr) + +el.getAttribute('data-arrivi'))); gr.scrollTo({ left: cs[n2].offsetLeft - gr.offsetLeft - parseFloat(getComputedStyle(gr).paddingLeft), behavior: riduci ? 'auto' : 'smooth' }); return; }
    if (el.hasAttribute('data-pausa')) { var vd = el.parentNode.querySelector('video'); var ferma = !vd.paused; if (ferma) { vd.setAttribute('data-fermo', ''); vd.pause(); } else { vd.removeAttribute('data-fermo'); vd.play(); } el.setAttribute('aria-label', ferma ? X().play : X().pausa); el.querySelector('path').setAttribute('d', ferma ? 'M8 5l11 7-11 7z' : 'M9 6v12M15 6v12'); return; }
    if (el.hasAttribute('data-condividi')) { condividiFoto(el.closest('form')); return; } // L 22/12 (passo L2, voce 26): foto del modulo Vendi
    // L 21/12: la borsa piena sulle schede toglie il pezzo dal carrello (prima si poteva solo aggiungere)
    // L 22/12: la borsa non sta più dentro il link (voce 74), quindi non serve fermarlo; un pezzo che non si compra online non entra (voce 4);
    // si scrive sulla lista com'è salvata, così dei pezzi non più acquistabili avvisa la pagina del carrello (voce 24); aria-pressed segue la borsa (voce 75)
    if (el.hasAttribute('data-aggiungi')) { var id = +el.getAttribute('data-aggiungi'), c = idsDi('ll-carrello'), via = el.classList.contains('tf-borsa') && c.indexOf(id) >= 0;
      if (!via && !compra(pezzo(id))) return;
      c = via ? c.filter(function (z) { return z !== id; }) : (c.indexOf(id) < 0 ? c.concat([id]) : c); scrivi('ll-carrello', JSON.stringify(c)); aggiornaConta();
      $$('[data-aggiungi="' + id + '"]').forEach(function (b) { if (b.classList.contains('tf-borsa')) { b.classList.toggle('preso', !via); b.setAttribute('aria-pressed', String(!via)); } else b.textContent = via ? TB().scheda.aggiungi : TB().scheda.aggiunto; });
      // R3 22/12 (scelta c): se sotto c'è la pagina del carrello (borsa toccata nella ricerca aperta sopra) si ridisegna subito: righe, totale e
      // tasto («Finalizar compra» con 1 pezzo, «Terminar por WhatsApp» con 2 o più) seguono il carrello
      if (rotta().via === 'carrito') pagina(true);
      avviso(via ? TOLTO[lingua] : TB().scheda.aggiunto); return; }
    if (el.hasAttribute('data-togli')) { var idt = +el.getAttribute('data-togli'); scrivi('ll-carrello', JSON.stringify(carrello().filter(function (z) { return z !== idt; }))); aggiornaConta(); pagina(true); return; } // L 22/12 (voce 50): la pagina resta dov'è
    if (el.hasAttribute('data-pref')) { var idp = +el.getAttribute('data-pref'), pr = preferiti(), on = pr.indexOf(idp) < 0; pr = on ? pr.concat([idp]) : pr.filter(function (z) { return z !== idp; }); scrivi('ll2-preferiti', JSON.stringify(pr)); el.setAttribute('aria-pressed', on); $$('.conta-pref').forEach(function (c) { c.textContent = pr.length || ''; }); avviso(on ? X().salvato : LISTA_D[lingua][1]); return; }
    if (el.hasAttribute('data-altri')) { if (el.closest('#cerca')) { ST.qc += 24; corpoCerca($('#q').value); } else { ST.quanti += 24; listaCat(); } return; }
    // L 21/12: «Provalo» apre la finestra della prova al polso (js/polso.js, la stessa della r12); senza servizio fa vedere l'esempio
    if (el.hasAttribute('data-prova-grande')) { if (window.POLSO) window.POLSO.grande(+el.getAttribute('data-prova-grande'), lingua); return; }
    if (el.hasAttribute('data-polso')) {
      var sp = dec((location.hash.split('/p/')[1] || '').split('?')[0]), pp = CAT.filter(function (z) { return z.s === sp; })[0], presto = pp && pp.t !== 'r' ? X().ditoPresto : X().polsoPresto;
      // L 22/12 (voce 25, scelta A di Luca): senza servizio vero, ponte o esempio del pezzo la finestra non si apre: subito l'avviso «arriva a breve».
      // L3 22/12 (scelta 9B di Luca): POLSO.pronta() col ponte di prova chiede prima se è acceso (al massimo 4 secondi); intanto il
      // tasto gira (aria-busy) e un secondo tocco non fa niente. Spento, errore o tempo scaduto = «arriva a breve». Se intanto si
      // cambia pagina o lingua (il tasto non c'è più), la finestra non si apre
      if (!window.POLSO || !window.POLSO.pronta || !pp) { avviso(presto); return; }
      if (el.getAttribute('aria-busy') === 'true') return;
      el.setAttribute('aria-busy', 'true');
      window.POLSO.pronta(pp.id).then(function (si) {
        el.removeAttribute('aria-busy');
        if (!document.body.contains(el)) return;
        if (!si) { avviso(presto); return; }
        window.POLSO.apri({ id: pp.id, slug: pp.s, tipo: pp.t === 'r' ? 'polso' : 'dito', nome: nomeCorto(pp), nomeWa: pp.n, mm: pp.mm, prezzo: prezzoDi(pp),
          foto: pp.f.slice(0, 2).map(function (x) { return FOTO + (x[2] || x[0]); }), wa: wa }, lingua);
      });
      return;
    }
    if (el.hasAttribute('data-apri')) { apri(el.getAttribute('data-apri')); return; }
    if (el.hasAttribute('data-chiudi-filtri')) { chiudiFiltri(); return; }
    if (el.hasAttribute('data-mostra-ris')) { ST.vista = 'risultati'; corpoCerca($('#q').value); $('#cerca').scrollTop = 0; return; }
    if (el.hasAttribute('data-azzera')) { ST.f = vuoti(); corpoFiltri(); return; }
    if (el.hasAttribute('data-riga')) { var k = el.getAttribute('data-riga'); aperti[k] = !aperti[k]; el.setAttribute('aria-expanded', aperti[k]); el.nextElementSibling.classList.toggle('aperto', aperti[k]); return; }
    if (el.hasAttribute('data-chiudi')) { chiudi(); if (el.tagName === 'BUTTON') return; }
    if (el.hasAttribute('data-lingua')) {
      lingua = el.getAttribute('data-lingua'); scrivi('ll2-lingua', lingua);
      salva(); // L 22/12 (voce 7): cambiando lingua restano filtri e posizione (prima la pagina ripartiva da capo)
      if (/[?&]lang=/.test(location.search)) history.replaceState(history.state, '', location.pathname + location.search.replace(/([?&]lang=)[a-z]{2}/, '$1' + lingua) + location.hash);
      disegna(); if (!el.hasAttribute('data-resta')) apri('menu'); return;
    }
    if (el.hasAttribute('data-cerca')) { var q = $('#q'); q.value = el.getAttribute('data-cerca'); ST.vista = 'anteprima'; corpoCerca(q.value); $('#cerca').scrollTop = 0; return; }
    if (el.hasAttribute('data-reimposta')) { var q0 = $('#q'); q0.value = ''; ST.vista = 'anteprima'; corpoCerca(''); q0.focus(); return; }
    if (el.hasAttribute('data-pref-via')) { var idv = +el.getAttribute('data-pref-via'), pv = preferiti().filter(function (z) { return z !== idv; }); scrivi('ll2-preferiti', JSON.stringify(pv)); $$('.conta-pref').forEach(function (c) { c.textContent = pv.length || ''; }); pagina(true); return; }
    if (el.hasAttribute('data-tutti-carrello')) { var ct = idsDi('ll-carrello'); preferiti().forEach(function (z) { if (compra(pezzo(z)) && ct.indexOf(z) < 0) ct.push(z); }); /* L 22/12 (voce 4): solo i pezzi che si comprano online */ scrivi('ll-carrello', JSON.stringify(ct)); aggiornaConta(); avviso(TB().scheda.aggiunto); pagina(true); return; }
    if (el.hasAttribute('data-scorri')) { var sc = el.parentNode.querySelector('.pref-scorri'); sc.scrollBy({ left: (+el.getAttribute('data-scorri') || 1) * sc.clientWidth * 0.8, behavior: riduci ? 'auto' : 'smooth' }); return; }
    // L 22/12 (voce 13): frecce e trattini della galleria del pezzo
    if (el.hasAttribute('data-gal')) { var gl = $('#gal'); if (gl) gl.scrollBy({ left: +el.getAttribute('data-gal') * gl.clientWidth, behavior: riduci ? 'auto' : 'smooth' }); return; }
    if (el.hasAttribute('data-foto')) { var gf = $('#gal'); if (gf) gf.scrollTo({ left: +el.getAttribute('data-foto') * gf.clientWidth, behavior: riduci ? 'auto' : 'smooth' }); return; }
    if (el.classList.contains('voce') && el.tagName === 'BUTTON') {
      var aperta = el.getAttribute('aria-expanded') === 'true';
      $$('.voce[aria-expanded="true"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); b.querySelector('.segno').innerHTML = ico('piu'); $('#' + b.getAttribute('aria-controls')).classList.remove('aperto'); });
      if (!aperta) { el.setAttribute('aria-expanded', 'true'); el.querySelector('.segno').innerHTML = ico('meno'); $('#' + el.getAttribute('aria-controls')).classList.add('aperto'); }
      return;
    }
    if (el.closest('.velo') && el.tagName === 'A' && el.getAttribute('href').charAt(0) === '#') chiudi();
  });
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'modulo-vendi') return;
    e.preventDefault();
    var fm = e.target, M = MV();
    if (!modPronto(fm)) { (fm.marca.value ? fm.modello : fm.marca).focus(); return; }
    var d = new FormData(fm), r = [M.m[0]];
    var riga = function (k, v) { v = (v || '').toString().trim(); if (v) r.push(M.m[k] + duePunti() + v); };
    var mq = (d.get('marcaAltra') || '').toString().trim(); // L 22/12 (voce 29): con «Altra marca» va nel messaggio la marca scritta
    riga(1, d.get('marca') === M.altra && mq ? mq : d.get('marca')); riga(2, d.get('modello')); riga(3, d.get('anno')); riga(4, d.getAll('sg').join(', ')); riga(5, d.get('cond'));
    var pz = (d.get('prezzo') || '').toString().replace(/[^\d.,]/g, ''); if (pz) riga(6, pz + ' \u20ac');
    riga(7, d.get('nome'));
    var nf = d.getAll('foto').filter(function (x) { return x && x.size; }).length;
    if (nf) r.push(M.m[8]); // L 22/12 (voce 26): senza il numero (usciva «1 fotos»)
    // L 22/12 (passo L2, voce 26): con foto scelte e un telefono che sa condividerle, tornando da WhatsApp compare il secondo passo (mostraDopo)
    var dp = $('.mod-dopo', fm); if (dp) dp.hidden = true;
    attesaFoto = nf && puoCondividere() ? fm : null; uscita = false;
    window.open(wa(r.join('\n')), '_blank', 'noopener');
  });
  // modulo Vendi: scatola/garanzia insieme oppure «Nessuna», anteprima delle foto, tasto attivo con marca e modello
  ['input', 'change'].forEach(function (tipo) {
    document.addEventListener(tipo, function (e) {
      var x = e.target, fm = x.closest && x.closest('#modulo-vendi'); if (!fm) return;
      // L 22/12 (voce 29): con «Altra marca» compare il campo per scriverla
      if (x.name === 'marca') { var am = fm.querySelector('.altra-marca'); if (am) am.hidden = x.value !== MV().altra; }
      if (tipo === 'change' && x.name === 'sg' && x.checked) {
        fm.querySelectorAll('input[name="sg"]').forEach(function (y) { if (y !== x && (x.hasAttribute('data-escl') || y.hasAttribute('data-escl'))) y.checked = false; });
      }
      if (tipo === 'change' && x.type === 'file') {
        var l = x.parentNode, v = l.querySelector('img'); if (v) v.remove();
        if (x.files && x.files[0]) { var im = document.createElement('img'); im.alt = ''; im.src = URL.createObjectURL(x.files[0]); l.appendChild(im); l.classList.add('piena'); } else l.classList.remove('piena');
      }
      modPronto(fm);
    });
  });
  // L 22/12 (voce 18, ritocco R): spuntando una casella il pannello dei filtri si ridisegna e il focus finiva sulla pagina: torna sulla stessa casella
  function rimetti(a, k, v) { var y = $$('#filtri input[' + a + '="' + k + '"]').filter(function (z) { return z.value === v; })[0]; if (y) y.focus(); }
  document.addEventListener('change', function (e) {
    var x = e.target;
    if (x.hasAttribute('data-ord')) { ST.ord = x.value; corpoFiltri(); var r = $('[data-ord][value="' + ST.ord + '"]'); if (r) r.focus(); return; }
    if (x.hasAttribute('data-f')) { ST.f[x.getAttribute('data-f')] = x.checked; corpoFiltri(); rimetti('data-f', x.getAttribute('data-f'), x.value); }
    if (x.hasAttribute('data-g')) { var g = ST.f[x.getAttribute('data-g')]; if (x.checked) g[x.value] = 1; else delete g[x.value]; corpoFiltri(); rimetti('data-g', x.getAttribute('data-g'), x.value); }
    if (x.hasAttribute('data-p')) { ST.f[x.getAttribute('data-p')] = x.value.replace(/\D/g, ''); corpoFiltri(); }
  });
  document.addEventListener('scroll', function (e) {
    var el = e.target; if (!el.classList || !el.classList.contains('scorri-foto')) return;
    var i = Math.round(el.scrollLeft / el.clientWidth), tt = el.parentNode.querySelectorAll('.tacche i');
    for (var j = 0; j < tt.length; j++) tt[j].classList.toggle('on', j === i);
  }, true);
  document.addEventListener('scroll', function (e) { var el = e.target; if (el.classList && el.classList.contains('pref-scorri')) frecceCons(el); }, true); // L 22/12 (voce 13)
  // testata che si nasconde scorrendo giù e torna scorrendo su (pagina e ricerca)
  var ultimaY = new WeakMap();
  document.addEventListener('scroll', function (e) {
    var el = e.target === document ? document.documentElement : e.target;
    if (el !== document.documentElement && el.id !== 'cerca') return;
    var y = el.scrollTop, prima = ultimaY.get(el) || 0, d = y - prima;
    if (Math.abs(d) < 6) return;
    ultimaY.set(el, y);
    el.classList.toggle('giu', d > 0 && y > 120);
  }, true);
  var attesa;
  document.addEventListener('input', function (e) { if (e.target.hasAttribute('data-anno')) { cursoreAnno(e.target); return; } if (e.target.id === 'q') { ST.vista = 'anteprima'; clearTimeout(attesa); attesa = setTimeout(function () { corpoCerca(e.target.value); }, 120); } });
  document.addEventListener('keydown', function (e) {
    // L 22/12 (voce 44): Invio (o «Cerca» sulla tastiera del telefono) nel campo di ricerca apre tutti i risultati, come «Vedi tutto»
    if (e.key === 'Enter' && e.target.id === 'q' && !e.isComposing) { if (e.target.value.trim().length > 1) { e.preventDefault(); clearTimeout(attesa); ST.vista = 'risultati'; corpoCerca(e.target.value); e.target.blur(); $('#cerca').scrollTop = 0; } return; }
    if (e.key === 'Tab') { tabNelPannello(e); return; } // voce 18, ritocco R
    if (e.key !== 'Escape') return; if ($('#filtri.aperto')) chiudiFiltri(); else chiudi();
  });

  // L 22/12 (voce 18, ritocco R): con un pannello aperto (menu, ricerca, filtri, dettagli e domande del pezzo) il Tab resta dentro: dall'ultima
  // fermata si torna alla prima e Maiusc+Tab dalla prima va all'ultima (prima usciva sulla pagina coperta e il segno del focus spariva).
  // Pannello di sopra = l'ultimo aperto nella pagina (i filtri stanno sopra la ricerca). La finestra della prova al polso pensa da sé (js/polso.js)
  function pannelloSopra() { if ($('#polso, .polso-grande')) return null; var ap = $$('.velo.aperto'); return ap[ap.length - 1] || null; }
  function fermate(v) {
    return $$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]', v)
      .filter(function (x) { return x.tabIndex >= 0 && x.getClientRects().length > 0 && getComputedStyle(x).visibility !== 'hidden'; });
  }
  function tabNelPannello(e) {
    var v = pannelloSopra(); if (!v) return;
    var fz = fermate(v), i = fz.indexOf(document.activeElement);
    if (fz.length && (e.shiftKey ? i === 0 : i === fz.length - 1)) { e.preventDefault(); fz[e.shiftKey ? fz.length - 1 : 0].focus(); }
  }
  // se il focus finisce comunque fuori dal pannello di sopra (per esempio dopo che una sua parte si è ridisegnata), torna alla sua prima fermata
  document.addEventListener('focusin', function (e) {
    var v = pannelloSopra(); if (!v || v.contains(e.target)) return;
    var fz = fermate(v); if (fz.length) fz[0].focus();
  });

  // L 22/12 (voce 7): la posizione la rimette il sito (salva() e pagina()), non il browser, che con le pagine ridisegnate sbaglierebbe
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  // R4-1 22/12 (controllo R3, punto 6): in francese prima di « : ; ? ! » e dentro « » c'è uno spazio normale, e al telefono la riga poteva
  // andare a capo proprio lì, lasciando il segno da solo a inizio riga («Réparez-vous des montres achetées ailleurs / ?» nelle domande del
  // fondo pagina a 360 px, «… Nous ne la conservons pas / : notre service…» nell'informativa). Solo in francese, nella pagina quello spazio
  // diventa uno spazio che non va a capo: U+00A0, largo come lo spazio normale e presente nei caratteri del sito (U+202F, lo spazio stretto,
  // in Cormorant e Manrope non c'è). Fatto dal codice (NBSP, sopra), mai scritto nel .js (regola 15: Windows Defender cancella il file).
  // Lo fa un osservatore su tutto quello che si scrive nella pagina (pagine, menu, ricerca, filtri, avvisi, finestra della prova); i testi
  // nei file restano come sono, i messaggi di WhatsApp non cambiano e le voci delle tendine (<option>, il loro testo è anche il valore) neppure
  function spaziFr(n) {
    var no = /^(SCRIPT|STYLE|TEXTAREA|OPTION)$/;
    if (n.nodeType === 3) {
      var su = n.parentNode, v = n.nodeValue;
      if (!v || (su && no.test(su.nodeName))) return;
      var w = v.replace(/ ([:;?!\u00bb])/g, NBSP + '$1').replace(/\u00ab /g, '\u00ab' + NBSP);
      if (w !== v) n.nodeValue = w;
    } else if (n.nodeType === 1 && !no.test(n.nodeName)) {
      var tw = document.createTreeWalker(n, 4, null, false), t; // 4 = NodeFilter.SHOW_TEXT
      while ((t = tw.nextNode())) spaziFr(t);
    }
  }
  if (window.MutationObserver) new MutationObserver(function (l) {
    if (lingua !== 'fr') return;
    l.forEach(function (m) { if (m.type === 'characterData') spaziFr(m.target); else for (var i = 0; i < m.addedNodes.length; i++) spaziFr(m.addedNodes[i]); });
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  disegna();
})();
