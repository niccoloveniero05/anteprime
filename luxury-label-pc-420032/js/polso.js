// Copiata dal sito vecchio (sito/js/polso.js) nel sito-v2 il 21/12 (L: «sviluppa la modalità per la prova al polso»).
// In più: modalità esempio per le anteprime (POLSO_DEMO in polso-dati.js) finché il servizio con l'IA è spento.
// Prova al polso (18/12/2026, progetto clienti/luxury-label/progetti/01-prova-al-polso).
// Nunzio (vocale del 18/12): «far vedere direttamente l'orologio al polso quando lo guardano sul web», come il concorrente
// Gold Rush. 18/12 sera (Luca): solo la prova sulla foto del cliente («lasciamo solo la funzione il tuo polso»); tolti il
// polso modello fatto con l'IA («il braccio sembra gonfio e storto»), la misura del polso e i pulsanti che facevano la
// stessa cosa («troppi pulsanti»); WhatsApp solo dopo il risultato. Poi (Luca: «metti che si può direttamente anche
// scattare la foto»): al telefono «Scatta la foto» (apre subito la fotocamera) e «Scegli dalla galleria»; al computer
// solo «Carica la foto». Copia di prima in D:\Servizi Niccolò\clienti\luxury-label\sito-3d-18-12\prova-polso\r12-v1-18-12.
// La prova passa dal servizio vero (progetti/01-prova-al-polso/servizio-pages/): finché POLSO_SERVIZIO è vuoto il servizio è
// spento (anteprima: ponte di prova o esempi).
// Nei .js del sito mai spazi speciali (U+00A0, U+202F): Defender cancella il file (regola 15 della scheda).
// 22/12 (L, controllo del 21/12, passo S5): voci 3, 14-17, 19, 25, 33 (ponte), 42, 58, 60, 65-73; commenti «L 22/12 (voce N)».
// 22/12 (L, passo L3): interruttore del ponte (scelta 9B), servizio vero (campi, casella anti-robot, risposte), consenso con
// l'informativa (voce 33, pagina #/privacy-prova), pulizia di «Le tue prove» al caricamento; commenti «L3 22/12».
(function () {
  'use strict';

  var SERVIZIO = window.POLSO_SERVIZIO || '';      // indirizzo del servizio vero; vuoto = spento
  var TURNSTILE = window.POLSO_TURNSTILE || '';    // chiave pubblica Turnstile (anti-robot): il servizio vero la vuole sempre
  var PONTE = window.POLSO_PONTE || '';            // 21/12 (L): ponte di prova, Claude passa la foto al ChatGPT di Elia
  // L3 22/12 (servizio vero, punto 1): il servizio è acceso solo con l'indirizzo E la chiave anti-robot. Col solo indirizzo la
  // finestra dice t.spento e non manda niente a nessuno, né al servizio (risponderebbe 403 «robot») né al ponte
  var ACCESO = !!(SERVIZIO && TURNSTILE);
  // L 22/12 (voce 33, parte del ponte): senza servizio vero la prova passa dal ponte, e il consenso dice dove va davvero la foto.
  // L3 22/12: il ponte vale solo con POLSO_SERVIZIO e POLSO_TURNSTILE vuoti tutti e due (sul dominio vero POLSO_PONTE va vuoto)
  var VIA_PONTE = !SERVIZIO && !TURNSTILE && !!PONTE;
  // R3 22/12 (scelta d di Luca): c'è un modo di fare la prova? Servizio vero configurato (ACCESO), ponte di prova dell'anteprima (VIA_PONTE)
  // o, senza servizio, almeno un esempio in POLSO_DEMO. Se no app.js non fa vedere niente della prova (provaSi: voce del menu, «Provalo»,
  // pagine #/prova e #/privacy-prova). Col solo indirizzo del servizio, senza la chiave anti-robot, la prova resta nascosta
  var DISPONIBILE = ACCESO || VIA_PONTE || (!SERVIZIO && Object.keys(window.POLSO_DEMO || {}).length > 0);
  // colore della giacca dopo il risultato (L 18/12 sera: «puoi cambiare il colore della giacca almeno per vedere come sta»)
  var GIACCHE = [['com', ''], ['blu', '#1d2740'], ['nero', '#151515'], ['grigio', '#74777c'], ['cammello', '#b48c5e']];
  var MAX_PROVE = 4;                               // «Le tue prove» tenute nel telefono (mai sul server)
  var CONSENSO_V = 'v2';                           // L3 22/12: versione del testo del consenso del servizio vero (TESTI.*.consenso)

  // L3 22/12 (voce 33 e servizio vero, punti 5 e 6): consenso del servizio vero coi fatti di NOTE-INFORMATIVA.md (sezione 4) e
  // link «info» all'informativa (#/privacy-prova, js/informativa-prova.js); robot (403 «robot» o gettone che non arriva),
  // mese (tetto del mese pieno), spento (prova non attiva: servizio senza segreti o senza chiave anti-robot, ponte spento),
  // validi per orologi e anelli. Tolto «pausa», non più usato. Proposte da far approvare a Nunzio prima del dominio vero.
  // Cambiando il testo del consenso va cambiata anche CONSENSO_V (più sotto), così la casella si richiede
  // R2 22/12 (controllo L3, punto 2): t.robot non promette più una casella da spuntare: con appearance 'interaction-only' di solito non si
  // vede e, se lo script di Cloudflare non arriva, non c'è proprio. Ora dice di riprovare e di spuntarla solo se compare
  var TESTI = {
    es: {
      bottone: 'Pruébatelo en la muñeca', occhiello: 'Prueba virtual',
      guida: 'Apoya el brazo en una mesa, con el dorso de la mano hacia arriba y buena luz. Fotografía la muñeca desde arriba, encuadrada como en el dibujo.',
      carica: 'Subir foto de tu muñeca', scatta: 'Hacer foto', galleria: 'Elegir de la galería', cambia: 'Cambiar foto',
      consenso: 'Acepto que mi foto se envíe a OpenAI (Estados Unidos) para crear la prueba. Nosotros no la guardamos; OpenAI puede conservar la foto y el resultado hasta 30 días para sus controles contra abusos.', info: 'Más información',
      consensoPonte: 'Acepto que mi foto pase por nuestro servidor de pruebas: nuestro equipo la usa para crear la prueba con ChatGPT y la borramos en un plazo de 24 horas.',
      crea: 'Crear mi prueba', attesa: 'Colocando el reloj en tu muñeca. Puede tardar hasta un minuto.',
      apri: 'No podemos abrir esta foto: elige otra.', rete: 'Algo no ha funcionado. Vuelve a intentarlo en un momento.',
      limite: 'Has llegado a las pruebas de hoy. Vuelve mañana o ven a probarlo a la boutique.', mese: 'Se han agotado las pruebas de este mes. Ven a probarlo a la boutique o escríbenos por WhatsApp.',
      robot: 'No hemos podido comprobar que no eres un robot. Vuelve a intentarlo en un momento; si aparece una casilla, márcala.',
      ponte: 'Prueba interna: estamos preparando tu prueba a mano, tarda 2-3 minutos. Deja esta página abierta.', ponteNo: 'La prueba no ha llegado. Vuelve a intentarlo más tarde.', esempio: 'Vista previa: ejemplo hecho con una muñeca de prueba. Con la web publicada, la prueba usa tu foto.', spento: 'La prueba no está disponible ahora. Inténtalo más tarde o ven a la boutique.',
      salva: 'Guardar la foto', altra: 'Hacer otra prueba',
      chiedi: 'Pedir este reloj por WhatsApp', msgChiedi: 'Hola, me he probado en vuestra web: {nome}. Me interesa.',
      nota: 'Simulación orientativa creada con IA: tamaño y detalles pueden variar. El reloj real te espera en la boutique.',
      prove: 'Tus pruebas', nopolso: 'En la foto no vemos una muñeca. Haz una foto de tu muñeca, con el dorso de la mano hacia arriba.', vedi: 'Ver el reloj', chiudi: 'Cerrar',
      giacca: 'Cambia el color de la chaqueta', colori: { com: 'Como en tu foto', blu: 'Azul noche', nero: 'Negro', grigio: 'Gris', cammello: 'Camel' }
    },
    en: {
      bottone: 'Try it on your wrist', occhiello: 'Virtual try-on',
      guida: 'Rest your arm on a table, back of the hand up, in good light. Photograph your wrist from above, framed as in the drawing.',
      carica: 'Upload a photo of your wrist', scatta: 'Take a photo', galleria: 'Choose from gallery', cambia: 'Change photo',
      consenso: 'I agree that my photo is sent to OpenAI (United States) to create the try-on. We do not keep it; OpenAI may keep the photo and the result for up to 30 days for abuse monitoring.', info: 'More information',
      consensoPonte: 'I agree that my photo goes through our test server: our team uses it to create the try-on with ChatGPT and we delete it within 24 hours.',
      crea: 'Create my try-on', attesa: 'Putting the watch on your wrist. It can take up to a minute.',
      apri: 'We cannot open this photo: please choose another one.', rete: 'Something went wrong. Please try again shortly.',
      limite: 'You have used today\'s try-ons. Come back tomorrow or try it at the boutique.', mese: 'This month\'s try-ons have run out. Come and try it in the boutique or message us on WhatsApp.',
      robot: 'We could not check that you are not a robot. Please try again shortly; if a box appears, tick it.',
      ponte: 'Internal test: we are preparing your try-on by hand, it takes 2-3 minutes. Keep this page open.', ponteNo: 'The try-on did not arrive. Please try again later.', esempio: 'Preview: an example made with a test wrist. Once the site is live, the try-on uses your photo.', spento: 'The try-on is not available right now. Try again later or visit the boutique.',
      salva: 'Save the photo', altra: 'Try again',
      chiedi: 'Ask about this watch on WhatsApp', msgChiedi: 'Hello, I tried this on your website: {nome}. I am interested.',
      nota: 'Indicative AI simulation: size and details may vary. The real watch is waiting for you at the boutique.',
      prove: 'Your try-ons', nopolso: 'We can\'t see a wrist in the photo. Take a photo of your wrist, back of the hand facing up.', vedi: 'See the watch', chiudi: 'Close',
      giacca: 'Change the jacket colour', colori: { com: 'As in your photo', blu: 'Navy', nero: 'Black', grigio: 'Grey', cammello: 'Camel' }
    },
    it: {
      bottone: 'Provalo al polso', occhiello: 'Prova virtuale', // L 22/12 (voce 58): stesso titolo della pagina «Prova al polso» e del lettore di schermo
      guida: 'Appoggia il braccio su un tavolo, col dorso della mano in alto e buona luce. Fotografa il polso dall\'alto, inquadrato come nel disegno.',
      carica: 'Carica la foto del tuo polso', scatta: 'Scatta la foto', galleria: 'Scegli dalla galleria', cambia: 'Cambia foto',
      consenso: 'Accetto che la mia foto venga inviata a OpenAI (Stati Uniti) per creare la prova. Noi non la salviamo; OpenAI può tenere la foto e il risultato fino a 30 giorni per i controlli contro gli abusi.', info: 'Informativa',
      consensoPonte: 'Accetto che la mia foto passi dal nostro server di prova: il nostro team la usa per creare la prova con ChatGPT e la cancelliamo entro 24 ore.',
      crea: 'Crea la mia prova', attesa: 'Mettiamo l\'orologio al tuo polso. Può volerci fino a un minuto.',
      apri: 'Non riusciamo ad aprire questa foto: scegline un\'altra.', rete: 'Qualcosa non ha funzionato. Riprova tra poco.',
      limite: 'Hai finito le prove di oggi. Torna domani o vieni a provarlo in boutique.', mese: 'Le prove di questo mese sono finite. Vieni a provarlo in boutique o scrivici su WhatsApp.',
      robot: 'Non siamo riusciti a verificare che non sei un robot. Riprova tra poco; se compare una casella, spuntala.',
      ponte: 'Prova interna: stiamo preparando la tua prova a mano, ci vogliono 2-3 minuti. Lascia aperta questa pagina.', ponteNo: 'La prova non è arrivata. Riprova più tardi.', esempio: 'Anteprima: esempio fatto con un polso di prova. Col sito online la prova usa la tua foto.', spento: 'La prova adesso non è disponibile. Riprova più tardi o vieni in boutique.',
      salva: 'Salva la foto', altra: 'Fai un\'altra prova',
      chiedi: 'Chiedi questo orologio su WhatsApp', msgChiedi: 'Ciao, ho provato sul vostro sito: {nome}. Mi interessa.',
      nota: 'Simulazione indicativa creata con l\'IA: misura e dettagli possono variare. L\'orologio vero ti aspetta in boutique.',
      prove: 'Le tue prove', nopolso: 'Nella foto non vediamo un polso. Fai una foto del tuo polso, col dorso della mano in alto.', vedi: 'Vedi l\'orologio', chiudi: 'Chiudi',
      giacca: 'Cambia il colore della giacca', colori: { com: 'Come nella tua foto', blu: 'Blu notte', nero: 'Nero', grigio: 'Grigio', cammello: 'Cammello' }
    },
    fr: {
      bottone: 'Essayez-la au poignet', occhiello: 'Essayage virtuel',
      guida: 'Posez le bras sur une table, le dos de la main vers le haut, avec une bonne lumière. Photographiez le poignet d\'en haut, cadré comme sur le dessin.',
      carica: 'Ajouter une photo de votre poignet', scatta: 'Prendre une photo', galleria: 'Choisir dans la galerie', cambia: 'Changer de photo',
      consenso: 'J\'accepte que ma photo soit envoyée à OpenAI (États-Unis) pour créer l\'essai. Nous ne la conservons pas ; OpenAI peut conserver la photo et le résultat jusqu\'à 30 jours pour ses contrôles contre les abus.', info: 'En savoir plus',
      consensoPonte: 'J\'accepte que ma photo passe par notre serveur de test : notre équipe l\'utilise pour créer l\'essai avec ChatGPT et nous la supprimons sous 24 heures.',
      crea: 'Créer mon essai', attesa: 'Nous posons la montre sur votre poignet. Cela peut prendre jusqu\'à une minute.',
      apri: 'Nous ne pouvons pas ouvrir cette photo : choisissez-en une autre.', rete: 'Une erreur s\'est produite. Réessayez dans un instant.',
      limite: 'Vous avez utilisé les essais du jour. Revenez demain ou venez l\'essayer en boutique.', mese: 'Les essais de ce mois sont épuisés. Venez l\'essayer en boutique ou écrivez-nous sur WhatsApp.',
      robot: 'Nous n\'avons pas pu vérifier que vous n\'êtes pas un robot. Réessayez dans un instant. Si une case apparaît, cochez-la.',
      ponte: 'Test interne : nous préparons votre essai à la main, cela prend 2-3 minutes. Laissez cette page ouverte.', ponteNo: 'L\'essai n\'est pas arrivé. Réessayez plus tard.', esempio: 'Aperçu : exemple réalisé avec un poignet de test. Avec le site en ligne, l\'essai utilise votre photo.', spento: 'L\'essai n\'est pas disponible pour le moment. Réessayez plus tard ou venez en boutique.',
      salva: 'Enregistrer la photo', altra: 'Refaire un essai',
      chiedi: 'Demander cette montre sur WhatsApp', msgChiedi: 'Bonjour, j\'ai essayé sur votre site : {nome}. Cela m\'intéresse.',
      nota: 'Simulation indicative créée par IA. Taille et détails peuvent varier. La vraie montre vous attend en boutique.',
      prove: 'Vos essais', nopolso: 'Nous ne voyons pas de poignet sur la photo. Prenez votre poignet en photo, dos de la main vers le haut.', vedi: 'Voir la montre', chiudi: 'Fermer',
      giacca: 'Changer la couleur de la veste', colori: { com: 'Comme sur votre photo', blu: 'Bleu nuit', nero: 'Noir', grigio: 'Gris', cammello: 'Camel' }
    }
  };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function f(s, v) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function leggi(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function scrivi(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function testi(l) { return TESTI[l] || TESTI.es; }

  var ICONA = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="7"/><path d="M12 9.5L13 3h6l1 6.5M12 22.5L13 29h6l1-6.5M16 12.5V16l2.5 2"/></svg>';
  var X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
  var FOTOCAMERA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 8h3.5l2-3h6l2 3h3.5v11.5h-17z"/><circle cx="12" cy="13.5" r="3.5"/></svg>';
  var GALLERIA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17"/><circle cx="15.5" cy="9" r="1.5"/></svg>';
  // telefono o tablet (dito): lì il pulsante «Scatta la foto» apre direttamente la fotocamera; al computer non servirebbe
  function aDito() { return !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches); }
  // input della foto: trasparente sopra tutto il pulsante (si tocca lui, anche su iPhone; col tasto Tab si raggiunge)
  function sceltaFoto(classe, icona, testo, scatta) {
    return '<label class="btn ' + classe + ' pieno polso-carica">' + icona + '<span>' + esc(testo) + '</span>' +
      '<input type="file" accept="image/*"' + (scatta ? ' capture="environment"' : '') + ' aria-label="' + esc(testo) + '"></label>';
  }
  // 22/12 (L): le foto ufficiali del modello (prima in img/rif/ ed elencate in js/polso-rif.js) non stanno più nel sito pubblico:
  // il sito non le manda più. Col ponte le allega dal PC chi fa la prova (lavoro.js), il servizio vero le prende dal suo KV
  // «RIF». Le copie tolte dal sito sono in D:/tmp-ll/fix-21-12/rif-tolte-dal-sito/
  // 21/12 (L): disegni della guida fatti col ChatGPT di Elia (linee nere su fondo trasparente)
  function mano(cosa) {
    return '<img class="polso-sagoma" src="img/prova/' + (cosa === 'dito' ? 'mano-anello' : 'polso-orologio') + '.webp" width="640" height="640" alt="">';
  }



  // ---------- la finestra ----------
  // { o: orologio, t: testi, l: lingua, giro: numero della prova (sale con «Cambia foto» e «Fai un'altra prova»), foto: Blob,
  //   risultato: dataURL, prima: elemento da rifocalizzare }
  var stato = null;
  // L 22/12 (voce 72): mentre la finestra (o una prova aperta in grande) è aperta, il resto della pagina è «inert»: col tasto
  // Tab e col lettore di schermo si resta lì dentro. Restituisce la funzione che rimette la pagina com'era
  function isola(el) {
    var tolti = [];
    for (var x = el; x && x.parentNode && x !== document.body; x = x.parentNode) {
      Array.prototype.forEach.call(x.parentNode.children, function (s) { if (s !== x && !s.inert) { s.inert = true; tolti.push(s); } });
    }
    return function () { tolti.forEach(function (s) { s.inert = false; }); };
  }
  // L 22/12 (voce 17): Indietro (tasto o gesto del telefono) chiude la finestra e resta sulla pagina. All'apertura c'è una voce
  // in più nella cronologia, con lo stesso indirizzo (niente hashchange); chiudendo con la X, Esc o il fondo la si toglie
  var voceStoria = false, liberaPagina = null, grandeVia = null;
  function indietro() { voceStoria = false; chiudi(); }   // con Indietro la voce della cronologia è già andata
  // vai = indirizzo dove andare subito dopo (link «Vedi l'orologio» dentro la finestra): prende il posto della voce in più
  function chiudi(vai) {
    if (typeof vai !== 'string') vai = '';
    if (grandeVia) grandeVia(false);
    togliRobot();   // L3 22/12 (servizio vero, punto 3e): via la casella anti-robot di questa finestra e il suo gettone
    window.removeEventListener('popstate', indietro);
    window.removeEventListener('keydown', tasti, true);
    if (voceStoria) {
      voceStoria = false;
      if (history.state && history.state.polso) { if (vai) location.replace(vai); else history.back(); vai = ''; }
    }
    if (vai) location.hash = vai;
    var v = document.getElementById('polso');
    if (!v) return;
    v.removeAttribute('id');   // una finestra che sta sparendo non si confonde con una nuova
    v.classList.remove('aperta');
    document.documentElement.classList.remove('blocca');
    if (liberaPagina) { liberaPagina(); liberaPagina = null; }
    setTimeout(function () { if (v.parentNode) v.parentNode.removeChild(v); }, 260);
    if (stato && stato.prima && stato.prima.focus && document.body.contains(stato.prima)) stato.prima.focus();
    stato = null;
  }
  // L 22/12 (voce 65): mentre si aspetta la prova Esc non chiude (la prova andrebbe persa): resta la X. Con una prova aperta
  // in grande, Esc chiude prima quella (voce 71). L'Esc della finestra non arriva al resto del sito (menu e ricerca)
  function tasti(e) {
    if (e.key !== 'Escape' || grandeVia) return;
    e.stopPropagation();
    var v = document.getElementById('polso');
    if (v && v.classList.contains('in-attesa')) return;
    chiudi();
  }

  // o = { id, slug, nome (nella lingua di chi guarda), nomeWa (quello del catalogo, per i messaggi alla boutique), mm, prezzo,
  //       foto: [url, url] (foto vere del catalogo, per il servizio), wa: function(testo) → link WhatsApp }
  // 21/12 (L): prova al dito per gli anelli: stessa finestra, cambiano testi, sagoma e istruzioni
  // L 22/12 (voce 60): «nopolso» chiede la stessa posa della guida (mano alzata, dorso verso di sé), non più «dorso in alto».
  // L3 22/12: tolto «spento» degli anelli («si accende col sito online»): vale il t.spento nuovo, uguale per orologi e anelli
  var DITO = {
    es: { bottone: 'Pruébatelo en el dedo', guida: 'Levanta el dedo en el que quieres el anillo, con el dorso de la mano hacia ti y buena luz, y hazle una foto de cerca. Si no eliges, lo ponemos en el índice.',
      carica: 'Sube la foto de tu mano', attesa: 'Ponemos el anillo en tu dedo. Puede tardar hasta un minuto.', chiedi: 'Pedir este anillo por WhatsApp', msgChiedi: 'Hola, me he probado en vuestra web: {nome}. Me interesa.',
      nota: 'Simulación orientativa creada con IA: medida y detalles pueden variar. El anillo real te espera en la boutique.', nopolso: 'En la foto no vemos una mano. Haz una foto de tu mano levantada, con el dorso hacia ti.', vedi: 'Ver el anillo' },
    en: { bottone: 'Try it on your finger', guida: 'Raise the finger you want the ring on, back of the hand towards you, in good light, and take a close photo. If you don\'t choose, we put it on the index finger.',
      carica: 'Upload a photo of your hand', attesa: 'We are putting the ring on your finger. It can take up to a minute.', chiedi: 'Ask about this ring on WhatsApp', msgChiedi: 'Hello, I tried this on your website: {nome}. I am interested.',
      nota: 'Indicative AI simulation: size and details may vary. The real ring is waiting for you in the boutique.', nopolso: 'We can\'t see a hand in the photo. Take a photo of your raised hand, back of the hand towards you.', vedi: 'See the ring' },
    it: { bottone: 'Provalo al dito', guida: 'Alza il dito su cui vuoi l\'anello, col dorso della mano verso di te e buona luce, e fotografalo da vicino. Se non scegli, lo mettiamo sull\'indice.',
      carica: 'Carica la foto della tua mano', attesa: 'Mettiamo l\'anello al tuo dito. Può volerci fino a un minuto.', chiedi: 'Chiedi questo anello su WhatsApp', msgChiedi: 'Ciao, ho provato sul vostro sito: {nome}. Mi interessa.',
      nota: 'Simulazione indicativa creata con l\'IA: misura e dettagli possono variare. L\'anello vero ti aspetta in boutique.', nopolso: 'Nella foto non vediamo una mano. Fai una foto della mano alzata, col dorso verso di te.', vedi: 'Vedi l\'anello' },
    fr: { bottone: 'Essayez-la au doigt', guida: 'Levez le doigt où vous voulez la bague, dos de la main vers vous, avec une bonne lumière, et prenez-le en photo de près. Sinon, nous la mettons à l\'index.',
      carica: 'Ajouter une photo de votre main', attesa: 'Nous mettons la bague à votre doigt. Cela peut prendre jusqu\'à une minute.', chiedi: 'Demander cette bague sur WhatsApp', msgChiedi: 'Bonjour, j\'ai essayé sur votre site : {nome}. Cela m\'intéresse.',
      nota: 'Simulation indicative créée par IA : taille et détails peuvent varier. La vraie bague vous attend en boutique.', nopolso: 'Nous ne voyons pas de main sur la photo. Prenez en photo votre main levée, dos de la main vers vous.', vedi: 'Voir la bague' }
  };
  function apri(o, lingua) {
    var t = testi(lingua);
    if (o.tipo === 'dito') { var d = {}, k; for (k in t) d[k] = t[k]; for (k in DITO[lingua] || DITO.es) d[k] = (DITO[lingua] || DITO.es)[k]; t = d; }
    stato = { o: o, t: t, l: lingua, giro: 0, prima: document.activeElement };
    var v = document.createElement('div');
    v.className = 'polso-velo'; v.id = 'polso';
    v.innerHTML = '<div class="polso-finestra" role="dialog" aria-modal="true" aria-labelledby="polso-titolo">' +
      '<div class="polso-testa"><div><span class="occhiello">' + esc(t.occhiello) + '</span><h2 id="polso-titolo">' + esc(t.bottone) + '</h2></div>' +
        '<button type="button" class="polso-chiudi" aria-label="' + esc(t.chiudi) + '">' + X + '</button></div>' +
      '<p class="polso-nome">' + esc(o.nome) + (o.prezzo ? ' <span>' + esc(o.prezzo) + '</span>' : '') + '</p>' +

      // 1. la foto: la guida, poi al telefono «Scatta la foto» (fotocamera posteriore) e «Scegli dalla galleria»; al computer «Carica la foto»
      '<div class="polso-passo" data-passo="foto">' +
        '<div class="polso-guida">' + mano(o.tipo) + '<p>' + esc(t.guida) + '</p></div>' +
        (aDito()
          ? sceltaFoto('oro', FOTOCAMERA, t.scatta, true) + sceltaFoto('vuoto', GALLERIA, t.galleria, false)
          : sceltaFoto('oro', GALLERIA, t.carica, false)) +
      '</div>' +

      // 2. la foto scelta, il consenso e il via. L3 22/12 (voce 33): col servizio vero il consenso ha il link all'informativa
      // (#/privacy-prova), in una scheda nuova così la prova in corso resta com'è; il testo del ponte resta senza link
      '<div class="polso-passo" data-passo="conferma" hidden>' +
        '<figure class="polso-foto polso-mia"><img alt=""></figure>' +
        '<label class="polso-consenso"><input type="checkbox"> <span>' + (VIA_PONTE ? esc(t.consensoPonte)
          : esc(t.consenso) + ' <a href="#/privacy-prova" target="_blank" rel="noopener">' + esc(t.info) + '</a>') + '</span></label>' +
        '<button type="button" class="btn oro pieno polso-crea" disabled>' + esc(t.crea) + '</button>' +
        '<button type="button" class="polso-altra">' + esc(t.cambia) + '</button></div>' +

      // 3. il risultato, poi WhatsApp
      '<div class="polso-passo" data-passo="risultato" hidden>' +
        '<figure class="polso-foto polso-esito"><img alt="' + esc(o.nome) + '"><img class="polso-sotto" alt="" hidden></figure>' +
        '<div class="polso-giacche"' + (o.tipo === 'dito' ? ' hidden' : '') + ' role="group" aria-label="' + esc(t.giacca) + '"><p>' + esc(t.giacca) + ' <b></b></p><div>' +
          GIACCHE.map(function (g) {
            return '<button type="button" class="polso-giacca' + (g[1] ? '' : ' com') + '" data-g="' + g[0] + '" aria-pressed="false" aria-label="' + esc(t.colori[g[0]]) + '" title="' + esc(t.colori[g[0]]) + '"' + (g[1] ? ' style="--g:' + g[1] + '"' : '') + '></button>';
          }).join('') + '</div></div>' +
        // 21/12 (L): dopo la prova solo due scelte semplici, salvare o rifare; WhatsApp resta come link sotto
        '<div class="polso-scelte"><button type="button" class="btn pieno polso-salva">' + esc(t.salva) + '</button>' +
        '<button type="button" class="btn vuoto pieno polso-altra polso-rifai">' + esc(t.altra) + '</button></div>' +
        '<a class="polso-wa" href="' + o.wa(f(t.msgChiedi, { nome: o.nomeWa || o.nome })) + '" target="_blank" rel="noopener">' + esc(t.chiedi) + '</a></div>' +

      // L3 22/12 (servizio vero, punto 3): la casella anti-robot sta fuori dai passi, così si vede anche col risultato (il cambio
      // giacca chiede un gettone nuovo); compare solo quando Cloudflare chiede di toccarla (appearance 'interaction-only')
      '<div class="polso-robot"></div>' +
      '<p class="polso-messaggio" role="status" aria-live="polite"></p>' +
      '<div class="polso-prove" hidden><span>' + esc(t.prove) + '</span><div></div></div>' +
      '<p class="polso-nota">' + esc(t.nota) + '</p>' +
    '</div>';
    document.body.appendChild(v);
    document.documentElement.classList.add('blocca');
    liberaPagina = isola(v);
    try { history.pushState({ polso: 1 }, ''); voceStoria = true; window.addEventListener('popstate', indietro); } catch (e) { voceStoria = false; }
    requestAnimationFrame(function () { v.classList.add('aperta'); });
    window.addEventListener('keydown', tasti, true);
    // L 22/12 (voce 65): durante l'attesa il tocco sul fondo scuro non chiude (resta la X)
    v.addEventListener('click', function (e) { if (e.target === v && !v.classList.contains('in-attesa')) chiudi(); });
    v.querySelector('.polso-chiudi').addEventListener('click', function () { chiudi(); });
    collega(v);
    disegnaProve(v, lingua);
    v.querySelector('.polso-chiudi').focus();
  }

  // L 22/12 (voce 72): a ogni passo il focus va sul primo comando del passo nuovo (prima si perdeva, perché il tasto della
  // foto spariva): casella del consenso, «Salva la foto», primo tasto della foto. Senza far scorrere la finestra
  function passo(v, nome) {
    Array.prototype.forEach.call(v.querySelectorAll('.polso-passo'), function (x) { x.hidden = x.getAttribute('data-passo') !== nome; });
    var el = v.querySelector(nome === 'conferma' ? '.polso-consenso input' : nome === 'risultato' ? '.polso-salva' : '.polso-carica input');
    if (el) el.focus({ preventScroll: true });
  }
  // fine dell'attesa: via la rotellina e «Crea» di nuovo toccabile, ma solo con la casella del consenso spuntata
  function riaccendi(v) {
    var c = v.querySelector('.polso-consenso input');
    v.querySelector('.polso-crea').disabled = !(c && c.checked);
    v.classList.remove('in-attesa');
  }
  // L 22/12 (voce 14): il messaggio (attesa, errori) sta sotto i passi e al telefono, con una foto verticale, finiva sotto lo
  // schermo. Scritto il messaggio, la finestra scorre quanto basta per farlo vedere (il tasto «Crea» resta in vista).
  // Scorre solo la finestra, mai la pagina sotto. fermo = non scorrere (messaggi che accompagnano il risultato)
  function messaggio(v, testo, fermo) {
    var m = v.querySelector('.polso-messaggio'), f = v.querySelector('.polso-finestra');
    m.textContent = testo || '';
    if (!testo || fermo || !f) return;
    var r = m.getBoundingClientRect(), rf = f.getBoundingClientRect();
    if (r.bottom > rf.bottom - 12) f.scrollTop += r.bottom - rf.bottom + 12;
    else if (r.top < rf.top) f.scrollTop -= rf.top - r.top + 12;
  }

  // ---------- la foto del cliente ----------
  // si rimpicciolisce nel telefono (1024 px, JPEG): parte meno pesante e senza i dati della foto (posizione GPS ecc.)
  function prepara(file) {
    return new Promise(function (ok, no) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        var s = Math.min(1, 1024 / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) { b ? ok({ blob: b, url: c.toDataURL('image/jpeg', 0.8) }) : no(); }, 'image/jpeg', 0.86);
      };
      img.onerror = function () { URL.revokeObjectURL(url); no(); };
      img.src = url;
    });
  }

  function collega(v) {
    var t = stato.t;
    var crea = v.querySelector('.polso-crea'), consenso = v.querySelector('.polso-consenso input');
    // il consenso dato una volta resta ricordato in questo telefono (si può sempre togliere la spunta).
    // L 22/12 (voce 33, parte del ponte): vale solo per il testo a cui è stato dato: CONSENSO_V = testo del servizio vero,
    // 'ponte' = testo del ponte di prova. Così chi l'aveva dato per un testo trova la casella vuota davanti all'altro.
    // L3 22/12 (voce 33, parte 3): testo nuovo del servizio vero = versione 'v2' (la spunta data al testo '1' non vale più)
    var versione = VIA_PONTE ? 'ponte' : CONSENSO_V;
    if (leggi('ll-polso-consenso') === versione) { consenso.checked = true; crea.disabled = false; }
    Array.prototype.forEach.call(v.querySelectorAll('.polso-carica input'), function (inp) { inp.addEventListener('change', foto); });
    function foto(e) {
      var inp = e.target, file = inp.files && inp.files[0], mio = stato; inp.value = '';
      if (!file || !mio) return;
      prepara(file).then(function (x) {
        if (stato !== mio) return;
        stato.foto = x.blob;
        v.querySelector('.polso-mia img').src = x.url;
        messaggio(v, '');
        passo(v, 'conferma');
        if (ACCESO) robot(v);
      }, function () { if (stato === mio) messaggio(v, t.apri); });   // L 22/12 (voce 67): foto che il browser non sa aprire (HEIC al computer)
    }
    consenso.addEventListener('change', function () {
      crea.disabled = !consenso.checked || v.classList.contains('in-attesa');
      scrivi('ll-polso-consenso', consenso.checked ? versione : '0');
    });
    // L 22/12 (voci 15 e 16): «Cambia foto» e «Fai un'altra prova» ripartono da zero, anche durante l'attesa: la prova in corso
    // non conta più (giro nuovo: la sua risposta, se arriva, si butta), «Crea» torna come vuole il consenso e la giacca non
    // riporta la foto della prova di prima
    Array.prototype.forEach.call(v.querySelectorAll('.polso-altra'), function (b) {
      b.addEventListener('click', function () {
        if (!stato) return;
        stato.giro++;
        stato.foto = null; stato.varianti = null; stato.grezzo = null; stato.verde = null; stato.voluto = null; stato.risultato = null;
        riaccendi(v); messaggio(v, ''); passo(v, 'foto');
      });
    });
    crea.addEventListener('click', function () {
      if (!stato || !stato.foto) return;
      if (VIA_PONTE) { ponte(v); return; }
      if (ACCESO) { invia(v); return; }
      // L3 22/12 (servizio vero, punto 1): indirizzo del servizio senza chiave anti-robot = prova non attiva, non parte niente
      if (SERVIZIO) { messaggio(v, t.spento); return; }
      esempio(v);
    });
    v.querySelector('.polso-salva').addEventListener('click', salva);
    // L 22/12 15:19: finita la dissolvenza del risultato, l'immagine di prima che stava sotto se ne va
    var esito = v.querySelector('.polso-esito img');
    function fineSfuma(e) { if (e && e.target !== esito) return; var s = v.querySelector('.polso-sotto'); s.hidden = true; s.removeAttribute('src'); esito.classList.remove('polso-appare'); }
    esito.addEventListener('animationend', fineSfuma);
    esito.addEventListener('animationcancel', fineSfuma);
    stato.fineSfuma = fineSfuma;
    // un colore già fatto si rivede subito (niente nuova chiamata); uno nuovo parte dalla prova appena fatta
    Array.prototype.forEach.call(v.querySelectorAll('.polso-giacca'), function (b) {
      b.addEventListener('click', function () {
        var g = b.getAttribute('data-g');
        if (!stato || !stato.varianti || v.classList.contains('in-attesa')) return;
        // L 22/12 (voce 69): il colore voluto è sempre l'ultimo toccato, anche se è già pronto (un calcolo più lento di un
        // colore toccato prima non lo copre più)
        stato.voluto = g;
        if (stato.varianti[g]) { mostra(v, g); return; }
        // 21/12 (L): la giacca si fa una volta sola in verde (IA), poi i colori li fa il codice, subito
        if (stato.verde) { colora(v, g); return; }
        // L3 22/12: stessa regola di «Crea» (col solo indirizzo del servizio non si manda niente)
        if (stato.grezzo) { if (VIA_PONTE) ponte(v, 'verde'); else if (ACCESO) invia(v, 'verde'); else messaggio(v, stato.t.spento); }
      });
    });
  }

  // anteprima senza servizio: per i pezzi con un esempio già fatto (ChatGPT, a mano) si mostra quello, dopo la stessa attesa
  function esempio(v) {
    var t = stato.t, o = stato.o, crea = v.querySelector('.polso-crea'), mio = stato, giro = stato.giro;
    function vivo() { return stato === mio && stato.giro === giro; }
    var u = (window.POLSO_DEMO || {})[o.id];
    if (!u) { messaggio(v, t.spento); return; }
    crea.disabled = true; v.classList.add('in-attesa'); messaggio(v, t.attesa);
    setTimeout(function () {
      if (!vivo()) return;
      firma(u).then(function (url) {
        if (!vivo()) return;
        stato.varianti = { com: url }; stato.voluto = null; mostra(v, 'com', true);
        riaccendi(v); passo(v, 'risultato'); messaggio(v, t.esempio, true);
      });
    }, 2600);
  }
  // 21/12 (L): la foto va al ponte (progetti/01-prova-al-polso/ponte), Claude la passa al ChatGPT di Elia e rimette il risultato
  function ponte(v, giacca) {
    var t = stato.t, o = stato.o, l = stato.l, crea = v.querySelector('.polso-crea'), mio = stato, giro = stato.giro;
    if (!VIA_PONTE) { messaggio(v, t.spento); return; }   // L3 22/12: col servizio vero (anche senza chiave) al ponte non va niente
    // L 22/12 (voci 16 e 42): la risposta di una prova vecchia (dopo «Cambia foto», «Fai un'altra prova» o dopo aver chiuso
    // la finestra, anche se poi se n'è aperta un'altra) non tocca più niente
    function vivo() { return stato === mio && stato.giro === giro; }
    var d = new FormData();
    if (giacca) { d.append('foto', stato.grezzo, 'prova.jpg'); d.append('giacca', giacca); }
    else d.append('foto', stato.foto, 'polso.jpg');
    // L 22/12 (voce 3, parte del sito): anche l'id del pezzo del catalogo (il ponte lo controlla e lo dà a chi fa la prova).
    // L3 22/12: il nome qui resta (manda.js del ponte lo vuole); al servizio vero non si manda più
    d.append('id', String(o.id)); d.append('nome', o.nomeWa || o.nome); if (o.tipo === 'dito') d.append('tipo', 'dito'); d.append('mm', String(o.mm || ''));
    (o.foto || []).slice(0, 2).forEach(function (u) { d.append('orologio', u); });
    crea.disabled = true; v.classList.add('in-attesa'); messaggio(v, t.ponte);
    var fine = Date.now() + 15 * 60000, id = '', timer = 0, inVolo = false, finito = false;
    function smetti() { finito = true; clearTimeout(timer); document.removeEventListener('visibilitychange', torna); }
    function basta(testo) { smetti(); if (!vivo()) return; riaccendi(v); messaggio(v, testo); }
    // L 22/12 (voce 66): si chiede sempre al ponte prima di dire che è tardi (dopo una pausa del telefono la prova può essere
    // pronta), e tornando sulla pagina si chiede subito, senza aspettare il giro dei 5 secondi
    function torna() { if (document.visibilityState === 'visible') chiedi(); }
    function chiedi() {
      clearTimeout(timer);
      if (finito || inVolo) return;
      if (!vivo()) return smetti();
      inVolo = true;
      fetch(PONTE + 'stato?id=' + encodeURIComponent(id), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (k) {
        inVolo = false;
        if (finito) return;
        if (!vivo()) return smetti();
        if (k.stato === 'fatto' && k.immagine) { smetti(); return arrivata('data:image/jpeg;base64,' + k.immagine); }
        if (k.stato === 'nopolso') return basta(t.nopolso);
        if (k.stato === 'errore' || k.stato === 'sparita') return basta(t.ponteNo);
        if (Date.now() > fine) return basta(t.ponteNo);
        timer = setTimeout(chiedi, 5000);
      }, function () {
        inVolo = false;
        if (finito) return;
        if (!vivo()) return smetti();
        if (Date.now() > fine) return basta(t.ponteNo);
        timer = setTimeout(chiedi, 8000);
      });
    }
    function arrivata(grezza) {
      if (giacca === 'verde') { stato.verde = grezza; basta(''); return colora(v, stato.voluto); }
      if (!giacca) fetch(grezza).then(function (r) { return r.blob(); }).then(function (bl) { if (vivo()) stato.grezzo = bl; });
      return firma(grezza).then(function (url) {
        if (!vivo()) return;
        // L 22/12 (voce 15): una prova nuova (senza giacca) riparte da zero, anche la manica verde della prova di prima
        if (!giacca) { stato.varianti = {}; stato.verde = null; stato.voluto = null; }
        stato.varianti[giacca || 'com'] = url; mostra(v, giacca || 'com', true);
        basta(''); passo(v, 'risultato');
        salvaProva(o, url, function () { disegnaProve(v, l); });
      });
    }
    fetch(PONTE + 'manda', { method: 'POST', body: d }).then(function (r) {
      if (r.status === 429) throw new Error('limite');
      // L3 22/12 (scelta 9B): ponte spento fuori dalle sessioni di prova (anche se l'hanno spento dopo l'apertura della finestra):
      // manda.js risponde 503 {"errore":"spento"} e chi prova legge «la prova adesso non è disponibile», non l'errore generico
      if (r.status === 503) return r.json().catch(function () { return null; }).then(function (j) { throw new Error(j && j.errore === 'spento' ? 'spento' : 'codice 503'); });
      if (!r.ok) throw new Error('codice ' + r.status);
      return r.json();
    }).then(function (j) {
      if (!vivo()) return smetti();
      id = String((j && j.id) || '');
      document.addEventListener('visibilitychange', torna);
      chiedi();
    }).catch(function (e) {
      var m = e && e.message;
      // L 22/12 (voce 67): a chi prova un messaggio che dice cosa fare; il dettaglio tecnico solo nella console
      if (m !== 'limite' && m !== 'spento' && window.console) console.warn('prova al polso (ponte):', m || e, '- foto ' + Math.round(((mio.foto && mio.foto.size) || 0) / 1024) + ' KB');
      basta(m === 'limite' ? t.limite : m === 'spento' ? t.spento : t.rete);
    });
  }
  // la manica verde «da green screen» diventa del colore scelto: il verde si toglie, restano luci e pieghe
  function colora(v, g) {
    var hex = (GIACCHE.filter(function (x) { return x[0] === g; })[0] || [])[1];
    if (!hex || !stato || !stato.verde) return Promise.resolve();
    var mio = stato, giro = stato.giro;
    function vivo() { return stato === mio && stato.giro === giro; }
    return new Promise(function (ok) {
      var img = new Image();
      // L 22/12 (voce 70): se l'immagine della manica verde arriva rotta, l'attesa finisce lo stesso e un nuovo tocco la richiede
      img.onerror = function () { if (vivo()) { stato.verde = null; messaggio(v, stato.t.rete); } ok(); };
      img.onload = function () {
        if (!vivo()) return ok();
        var c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
        var x = c.getContext('2d'); x.drawImage(img, 0, 0);
        var dati = x.getImageData(0, 0, c.width, c.height), p = dati.data, i, verdi = [];
        for (i = 0; i < p.length; i += 4) if (p[i + 1] - Math.max(p[i], p[i + 2]) > 33) verdi.push(p[i + 1]);
        verdi.sort(function (a, b) { return a - b; });
        var alto = verdi.length ? verdi[Math.floor(verdi.length * 0.9)] : 255;
        var cr = parseInt(hex.slice(1, 3), 16), cg = parseInt(hex.slice(3, 5), 16), cb = parseInt(hex.slice(5, 7), 16);
        for (i = 0; i < p.length; i += 4) {
          var r = p[i], gg = p[i + 1], b = p[i + 2], m = Math.max(r, b), k = Math.min(1, Math.max(0, (gg - m - 8) / 25));
          var gPulito = Math.min(gg, m + 5);
          if (!k) { p[i + 1] = gPulito; continue; }
          var luce = 0.35 + 0.9 * gg / alto;
          p[i] = r * (1 - k) + Math.min(255, cr * luce) * k;
          p[i + 1] = gPulito * (1 - k) + Math.min(255, cg * luce) * k;
          p[i + 2] = b * (1 - k) + Math.min(255, cb * luce) * k;
        }
        x.putImageData(dati, 0, 0);
        firma(c.toDataURL('image/jpeg', 0.9)).then(function (url) {
          // L 22/12 (voce 69): si mostra solo se è ancora il colore voluto (due tocchi in fretta)
          if (vivo() && stato.varianti) { stato.varianti[g] = url; if (stato.voluto === g) mostra(v, g); }
          ok();
        });
      };
      img.src = stato.verde;
    });
  }
  // L 22/12 15:19: «la foto con il gioiello/orologio quando pronta venga sostituita direttamente a quella grande mostrata qui».
  // Il risultato compare nello stesso riquadro dell'immagine che si vede adesso (la foto del cliente, o la prova col colore di
  // prima della giacca), in dissolvenza: sotto resta per un attimo l'immagine di prima. Finché il risultato non è caricato il
  // riquadro tiene l'altezza di prima (niente salti). arriva = prova appena arrivata: la finestra scorre, solo se serve, perché
  // la si veda tutta (durante l'attesa il messaggio poteva aver spinto la foto in parte fuori vista)
  var giroMostra = 0;
  function piano() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function inVista(v, fig) {
    var f = v.querySelector('.polso-finestra');
    if (!f || !fig || fig.offsetParent === null) return;
    var rf = f.getBoundingClientRect(), r = fig.getBoundingClientRect();
    var sopra = r.top - rf.top, sotto = r.bottom - rf.bottom, d = sopra < 0 ? sopra : sotto > 0 ? Math.min(sotto, sopra) : 0;
    if (Math.abs(d) < 2) return;
    if (f.scrollTo) f.scrollTo({ top: f.scrollTop + d, behavior: piano() ? 'auto' : 'smooth' }); else f.scrollTop += d;
  }
  function mostra(v, g, arriva) {
    stato.giacca = g; stato.risultato = stato.varianti[g];
    var fig = v.querySelector('.polso-esito'), img = fig.querySelector('img'), sotto = fig.querySelector('.polso-sotto');
    var vista = v.querySelector('.polso-passo:not([hidden]) .polso-foto'), vecchia = vista && vista.querySelector('img');
    var prima = (vecchia && vecchia.getAttribute('src')) || '', h = vista ? vista.offsetHeight : 0;
    var sfuma = !!prima && prima !== stato.risultato, n = ++giroMostra, fatto = false, tm = 0, fine = stato.fineSfuma;
    img.classList.remove('polso-appare');
    if (sfuma) { sotto.src = prima; sotto.hidden = false; img.classList.add('polso-attende'); if (h) fig.style.height = h + 'px'; }
    else if (fine) fine();
    function pronto() {
      if (fatto) return;
      fatto = true; clearTimeout(tm);
      if (n !== giroMostra) return;   // nel frattempo è arrivata un'altra immagine (due colori toccati in fretta)
      img.onload = img.onerror = null; fig.style.height = ''; img.classList.remove('polso-attende');
      if (sfuma && !piano()) { void img.offsetWidth; img.classList.add('polso-appare'); } else if (fine) fine();
      if (arriva) inVista(v, fig);
    }
    img.onload = img.onerror = pronto;
    tm = setTimeout(pronto, 1500);   // per sicurezza il riquadro non resta mai fermo all'altezza di prima
    img.src = stato.risultato;
    v.querySelector('.polso-giacche b').textContent = g === 'com' ? '' : '\u00b7 ' + stato.t.colori[g];
    Array.prototype.forEach.call(v.querySelectorAll('.polso-giacca'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-g') === g ? 'true' : 'false'); });
  }

  // Turnstile (Cloudflare): la casella «non sono un robot». Il servizio vero la controlla sempre (senza un gettone buono: 403 «robot»).
  // L3 22/12 (servizio vero, punto 3): si tiene l'id della casella (reset e remove toccano solo lei); il gettone vale una volta
  // sola e per 5 minuti: scaduto, in errore o fuori tempo si azzera, e Turnstile ne prepara da solo uno nuovo. attesaRobot =
  // chi aspetta il gettone (invia). Lo script di Cloudflare si carica una volta sola, alla prima foto scelta
  var tokenRobot = '', idRobot = null, attesaRobot = null, caricaRobot = null;
  function robot(v) {
    var box = v.querySelector('.polso-robot');
    if (!box || box.childNodes.length || idRobot !== null) return;
    function disegna() {
      // solo nella finestra aperta: una che si sta chiudendo ha già perso l'id «polso» (chiudi), e la casella già disegnata non si rifà
      var aperta = document.getElementById('polso');
      if (!aperta || !aperta.contains(box) || idRobot !== null) return;
      try {
        idRobot = window.turnstile.render(box, { sitekey: TURNSTILE, theme: 'light', appearance: 'interaction-only',
          // il callback arriva da Turnstile: chi aspetta parte subito dopo, fuori dal callback
          callback: function (k) { tokenRobot = k; var a = attesaRobot; attesaRobot = null; if (a) setTimeout(a, 0); },
          'expired-callback': function () { tokenRobot = ''; },
          'error-callback': function () { tokenRobot = ''; },
          'timeout-callback': function () { tokenRobot = ''; } });
      } catch (e) { if (window.console) console.warn('prova al polso: casella anti-robot', e); }
      if (idRobot === undefined) idRobot = null;
    }
    if (window.turnstile) return disegna();
    if (caricaRobot) { caricaRobot.push(disegna); return; }
    caricaRobot = [disegna];
    var s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = function () { var l = caricaRobot || []; caricaRobot = null; l.forEach(function (fz) { fz(); }); };
    s.onerror = function () { caricaRobot = null; };
    document.head.appendChild(s);
  }
  function azzeraRobot() { if (idRobot !== null && window.turnstile) { try { window.turnstile.reset(idRobot); } catch (e) { /* niente */ } } }
  function togliRobot() {
    attesaRobot = null; tokenRobot = '';
    if (idRobot !== null && window.turnstile) { try { window.turnstile.remove(idRobot); } catch (e) { /* niente */ } }
    idRobot = null;
  }
  // L3 22/12 (punto 3b): senza gettone non si parte. fatto(true) appena c'è il gettone, fatto(false) dopo 20 secondi senza
  function aspettaGettone(fatto) {
    if (tokenRobot) return fatto(true);
    var finito = false, tm = 0;
    function fine(si) { if (finito) return; finito = true; clearTimeout(tm); if (attesaRobot === arriva) attesaRobot = null; fatto(si); }
    function arriva() { fine(true); }
    attesaRobot = arriva;
    tm = setTimeout(function () { fine(false); }, 20000);
  }

  function invia(v, giacca) {
    var t = stato.t, o = stato.o, l = stato.l, crea = v.querySelector('.polso-crea'), mio = stato, giro = stato.giro;
    // L3 22/12 (punto 1): senza indirizzo E chiave anti-robot il servizio non si chiama mai (vale anche per il cambio giacca)
    if (!ACCESO) { messaggio(v, t.spento); return; }
    // L 22/12 (voci 16 e 42): una risposta in ritardo (dopo «Cambia foto», «Fai un'altra prova» o dopo aver chiuso la finestra,
    // anche se poi si è aperta la prova di un altro pezzo) non tocca più niente: niente foto vecchia col nome del pezzo nuovo
    function vivo() { return stato === mio && stato.giro === giro; }
    var d = new FormData();
    if (giacca) { d.append('foto', stato.grezzo, 'prova.jpg'); d.append('giacca', giacca); }
    else d.append('foto', stato.foto, 'polso.jpg');
    // L3 22/12 (servizio vero, punto 2): l'id del pezzo (obbligatorio), tipo e misura, e le prime 2 foto del pezzo: il servizio le
    // usa solo per un pezzo che il suo elenco non ha ancora. Il nome non si manda più: il servizio lo prende dal suo elenco
    d.append('id', String(o.id)); if (o.tipo === 'dito') d.append('tipo', 'dito'); d.append('mm', String(o.mm || ''));
    (o.foto || []).slice(0, 2).forEach(function (u) { d.append('orologio', u); });
    crea.disabled = true; v.classList.add('in-attesa'); messaggio(v, t.attesa);
    // L3 22/12 (punti 3b e 3d): si parte solo col gettone, anche nel cambio giacca; se non arriva in 20 secondi, t.robot e «Crea»
    // di nuovo toccabile. (Ritocco R) Il gettone vale una volta sola: si prende e si azzera quando la richiesta parte, e la
    // casella ne prepara subito uno nuovo durante l'attesa (reset con l'id): una prova nuova non rimanda mai lo stesso gettone.
    // Se lo script di Cloudflare non era arrivato (rete o blocco), qui si riprova a caricarlo: senza, t.robot tornerebbe a ogni tocco
    robot(v);
    aspettaGettone(function (ok) {
      if (!vivo()) return;
      if (!ok || !tokenRobot) { riaccendi(v); messaggio(v, t.robot); return; }
      d.append('token', tokenRobot); tokenRobot = '';
      azzeraRobot();
      manda();
    });
    function manda() {
      fetch(SERVIZIO, { method: 'POST', body: d }).then(function (r) {
        if (r.ok) {
          // L3 22/12 (punto 4a): per chi prova, quante foto ufficiali ha usato il servizio e se il pezzo era nel suo elenco
          if (window.console) console.info('prova al polso: foto ufficiali ' + (r.headers.get('X-Polso-Ufficiali') || '-') + ', pezzo ' + (r.headers.get('X-Polso-Pezzo') || '-'));
          return r.json();
        }
        // il motivo (modello, credito, verifica) resta nella console per chi prova, al cliente solo il messaggio. L3 22/12 (punto 4):
        // un corpo che non è JSON (pagina d'errore di Cloudflare, per esempio la 1102) vale come guasto
        return r.json().catch(function () { return null; }).then(function (j) {
          if (!j || typeof j !== 'object') { if (window.console) console.warn('prova al polso: risposta senza JSON, stato ' + r.status); throw new Error('rete'); }
          if (window.console) console.warn('prova al polso:', r.status, j.errore || '', j.motivo || j.quale || '', j.stato || '');
          // 403 «robot» = casella da rifare; 422 = nella foto non c'è un polso o una mano (o OpenAI l'ha rifiutata); 429 = tetto
          // del giorno di chi prova (t.limite) o del mese per tutti (t.mese); 503 «spento» = servizio senza segreti. Il resto
          // (400, 403 «origine», 502, 503 «servizio») è un guasto: messaggio generico, il dettaglio è nella console
          if (r.status === 403 && j.errore === 'robot') throw new Error('robot');
          if (r.status === 422) throw new Error('nopolso');
          if (r.status === 429) throw new Error(j.quale === 'mese' ? 'mese' : 'limite');
          if (r.status === 503 && j.errore === 'spento') throw new Error('spento');
          throw new Error('rete');
        });
      }).then(function (j) {
        if (!vivo()) return null;
        // il servizio passa la risposta di OpenAI così com'è: data[0].b64_json (la vecchia forma «immagine» resta valida)
        var b64 = j.immagine || (j.data && j.data[0] && j.data[0].b64_json);
        if (!b64) throw new Error('rete');
        var tipo = j.output_format === 'png' ? 'png' : j.output_format === 'webp' ? 'webp' : 'jpeg';
        var grezza = 'data:image/' + tipo + ';base64,' + b64;
        if (giacca === 'verde') {
          stato.verde = grezza;
          return colora(v, stato.voluto).then(function () { if (vivo() && stato.verde) messaggio(v, ''); return null; });
        }
        // la prima prova, senza marchio, è la base dei colori della giacca
        if (!giacca) fetch(grezza).then(function (r) { return r.blob(); }).then(function (bl) { if (vivo()) stato.grezzo = bl; });
        return firma(grezza);
      }).then(function (url) {
        if (!url || !vivo()) return;
        // L 22/12 (voce 15): una prova nuova (senza giacca) riparte da zero, anche la manica verde della prova di prima
        if (!giacca) { stato.varianti = {}; stato.verde = null; stato.voluto = null; }
        stato.varianti[giacca || 'com'] = url;
        mostra(v, giacca || 'com', true);
        messaggio(v, '');
        passo(v, 'risultato');
        salvaProva(o, url, function () { disegnaProve(v, l); });
      }).catch(function (e) {
        if (!vivo()) return;
        var m = e && e.message, noti = ['robot', 'nopolso', 'mese', 'limite', 'spento', 'rete'];
        if (noti.indexOf(m) < 0 && window.console) console.warn('prova al polso:', e);   // rete giù, risposta rotta: messaggio generico
        // L3 22/12 (punto 4c): dopo un 403 «robot» la casella riparte da capo (gettone vecchio buttato)
        if (m === 'robot') { tokenRobot = ''; azzeraRobot(); }
        messaggio(v, m === 'robot' ? t.robot : m === 'nopolso' ? t.nopolso : m === 'mese' ? t.mese : m === 'limite' ? t.limite : m === 'spento' ? t.spento : t.rete);
      }).then(function () {
        if (vivo()) riaccendi(v);
      });
    }
  }

  // il piccolo marchio in basso a destra, così chi condivide la foto porta in giro il nome della boutique
  function firma(src) {
    return new Promise(function (ok) {
      var img = new Image();
      img.onload = function () {
        var c = document.createElement('canvas'), g = c.getContext('2d');
        c.width = img.naturalWidth; c.height = img.naturalHeight;
        g.drawImage(img, 0, 0);
        var h = Math.round(c.height * 0.12), gr = g.createLinearGradient(0, c.height - h, 0, c.height);
        gr.addColorStop(0, 'rgba(14,13,11,0)'); gr.addColorStop(1, 'rgba(14,13,11,.55)');
        g.fillStyle = gr; g.fillRect(0, c.height - h, c.width, h);
        var px = Math.max(14, Math.round(c.width * 0.026));
        g.font = '500 ' + px + 'px "Cormorant Garamond", Georgia, serif';
        g.fillStyle = 'rgba(243,238,230,.92)'; g.textAlign = 'right'; g.textBaseline = 'alphabetic';
        g.fillText('LUXURY LABEL · MADRID', c.width - px * 1.2, c.height - px * 1.1);
        ok(c.toDataURL('image/jpeg', 0.9));
      };
      img.onerror = function () { ok(src); };
      img.src = src;
    });
  }

  // un pulsante solo: al telefono apre la condivisione (da lì anche «Salva immagine»), al computer scarica il file.
  // L 22/12 (voce 68): la condivisione solo sugli schermi touch (Chrome per Windows apriva quella del sistema, che non salva);
  // se la condivisione non parte per un motivo diverso dall'annullamento di chi guarda, si scarica il file
  function scarica(url, nome) {
    var a = document.createElement('a'); a.href = url; a.download = nome;
    document.body.appendChild(a); a.click(); a.remove();
  }
  function salva() {
    if (!stato || !stato.risultato) return;
    var url = stato.risultato, titolo = stato.o.nome;
    var nome = 'luxury-label-' + String(titolo).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.jpg';
    fetch(url).then(function (r) { return r.blob(); }).then(function (b) {
      var file = new File([b], nome, { type: 'image/jpeg' });
      if (aDito() && navigator.canShare && navigator.canShare({ files: [file] })) {
        return navigator.share({ files: [file], title: titolo }).catch(function (e) { if (!e || e.name !== 'AbortError') scarica(url, nome); });
      }
      scarica(url, nome);
    }).catch(function () { /* niente */ });
  }

  // «Le tue prove»: solo nel telefono di chi le fa, al massimo 4, piccole
  function salvaProva(o, url, fatto) {
    var img = new Image();
    img.onload = function () {
      var c = document.createElement('canvas'), s = 720 / img.naturalWidth;
      c.width = 720; c.height = Math.round(img.naturalHeight * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      var prove = leggiProve();
      // L 22/12 (voce 58): la prova ricorda se era al polso o al dito (per «Vedi l'orologio» o «Vedi l'anello» in grande)
      prove.unshift({ id: o.id, s: o.slug, nome: o.nome, tipo: o.tipo === 'dito' ? 'dito' : 'polso', quando: Date.now(), img: c.toDataURL('image/jpeg', 0.78) });
      prove = prove.slice(0, MAX_PROVE);
      while (prove.length && !scrivi('ll-prove', JSON.stringify(prove))) prove.pop();
      if (fatto) fatto();
    };
    img.src = url;
  }
  // 21/12 (L): le prove restano nel telefono 30 giorni, poi si cancellano da sole
  var DURATA_PROVE = 30 * 24 * 3600e3;
  // L 22/12 (voce 19): si tengono solo prove fatte come le salva il sito (indirizzo del pezzo, nome, immagine JPEG in base64):
  // un dato rovinato non rompe più la pagina e uno alterato apposta non diventa codice. Le altre si tolgono dal telefono
  var IMG_PROVA = /^data:image\/jpeg;base64,[A-Za-z0-9+\/]+=*$/;
  // L3 22/12 (servizio vero, punto 7b): una prova senza data (versioni vecchie delle anteprime) o con una data più lontana di 30
  // giorni, anche nel futuro (orologio del telefono sbagliato), vale come scaduta: prima quelle senza data restavano per sempre
  function provaBuona(p) {
    return !!p && typeof p.s === 'string' && p.s !== '' && typeof p.img === 'string' && IMG_PROVA.test(p.img) &&
      (p.nome == null || typeof p.nome === 'string') && typeof p.quando === 'number' && Math.abs(Date.now() - p.quando) < DURATA_PROVE;
  }
  function leggiProve() {
    var grezze = null;
    try { grezze = JSON.parse(leggi('ll-prove') || '[]'); } catch (e) { grezze = null; }
    var vive = (Array.isArray(grezze) ? grezze : []).filter(provaBuona);
    if (!Array.isArray(grezze) || vive.length !== grezze.length) scrivi('ll-prove', JSON.stringify(vive));
    return vive;
  }
  // L 22/12 (voce 71): la prova in grande è una finestra vera (role=dialog): focus sulla X, Esc la chiude e il focus torna
  // sulla miniatura; il resto della pagina è inert finché è aperta. Cambiando pagina la chiude app.js (POLSO.chiudi).
  // Voce 58: per un anello il link dice «Vedi l'anello» (le prove salvate prima del 22/12 si riconoscono dall'indirizzo)
  function apriGrande(p, l, dove, dopoLink) {
    if (grandeVia) grandeVia(false);
    var T = testi(l), dito = p.tipo === 'dito' || (!p.tipo && /anillo|sortija|alianza/i.test(p.s));
    var vedi = dito ? (DITO[l] || DITO.es).vedi : T.vedi, prima = document.activeElement, libera = null;
    var g = document.createElement('div');
    g.className = 'polso-grande';
    g.setAttribute('role', 'dialog'); g.setAttribute('aria-modal', 'true'); g.setAttribute('aria-label', String(p.nome || ''));
    g.innerHTML = '<button type="button" class="polso-grande-x" aria-label="' + esc(T.chiudi) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>' +
      '<img src="' + esc(p.img) + '" alt="' + esc(p.nome) + '"><p>' + esc(p.nome) + '</p><a href="#/p/' + esc(p.s) + '">' + esc(vedi) + '</a>';
    function tastoG(e) { if (e.key === 'Escape') { e.stopPropagation(); via(true); } }
    function via(rifocalizza) {
      if (grandeVia !== via) return;
      grandeVia = null;
      window.removeEventListener('keydown', tastoG, true);
      if (g.parentNode) g.parentNode.removeChild(g);
      if (libera) libera();
      if (rifocalizza && prima && prima.focus && document.body.contains(prima)) prima.focus();
    }
    g.querySelector('.polso-grande-x').addEventListener('click', function () { via(true); });
    // dentro la finestra della prova il link chiude anche lei (e prende il posto della sua voce nella cronologia)
    g.querySelector('a').addEventListener('click', function (e) { via(false); if (dopoLink) { e.preventDefault(); dopoLink(this.getAttribute('href')); } });
    dove.appendChild(g);
    libera = isola(g);
    grandeVia = via;
    window.addEventListener('keydown', tastoG, true);
    g.querySelector('.polso-grande-x').focus();
  }
  function disegnaProve(v, l) {
    var box = v.querySelector('.polso-prove'), prove = leggiProve();
    box.hidden = !prove.length;
    box.querySelector('div').innerHTML = prove.map(function (p, i) {
      return '<button type="button" data-i="' + i + '"><img src="' + esc(p.img) + '" alt="' + esc(p.nome) + '"></button>';
    }).join('');
    // 21/12 (L): la prova si apre grande sopra la finestra, con il link all'orologio
    Array.prototype.forEach.call(box.querySelectorAll('button'), function (b) {
      b.addEventListener('click', function () { apriGrande(prove[+b.getAttribute('data-i')], l, v.querySelector('.polso-finestra'), chiudi); });
    });
  }

  // L3 22/12 (scelta 9B di Luca): il ponte di prova è acceso solo quando Luca o i collaboratori provano. Prima di aprire la
  // finestra si chiede al ponte se è acceso (GET /api/acceso, al massimo 4 secondi): spento, errore o tempo scaduto = false, e
  // app.js mostra «arriva a breve» senza aprire la finestra. Col servizio vero si apre subito (col solo indirizzo, senza chiave
  // anti-robot, la finestra dice t.spento); senza servizio né ponte solo per i pezzi con un esempio (POLSO_DEMO)
  function pronta(id) {
    if (SERVIZIO) return Promise.resolve(true);
    if (!VIA_PONTE) return Promise.resolve(!!(window.POLSO_DEMO || {})[id]);
    return new Promise(function (ok) {
      var finito = false, ctl = window.AbortController ? new AbortController() : null, tm = 0;
      function fine(si) { if (finito) return; finito = true; clearTimeout(tm); ok(si); }
      tm = setTimeout(function () { fine(false); if (ctl) try { ctl.abort(); } catch (e) { /* niente */ } }, 4000);
      try {
        fetch(PONTE + 'acceso', { cache: 'no-store', signal: ctl ? ctl.signal : undefined })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (j) { fine(!!j && j.acceso === true); }, function () { fine(false); });
      } catch (e) { fine(false); }
    });
  }

  // per la pagina «Prova al polso» del menu: elenco delle prove e apertura in grande
  window.POLSO = { testi: testi, apri: apri, icona: ICONA, prove: leggiProve,
    // L 22/12 (voci 17 e 71): app.js la chiama a ogni cambio di pagina: chiude la finestra e la prova aperta in grande
    chiudi: function () { chiudi(); },
    // L3 22/12: app.js chiede pronta(id) (Promise) prima di aprire la finestra; attiva(id) resta per un app.js vecchio ancora in
    // memoria del browser (L 22/12, voce 25, scelta A: senza servizio, ponte o esempio del pezzo la prova è spenta)
    pronta: pronta,
    disponibile: DISPONIBILE, // R3 22/12: la legge app.js (provaSi) per far vedere o nascondere tutta la prova
    attiva: function (id) { return !!(SERVIZIO || VIA_PONTE || (window.POLSO_DEMO || {})[id]); },
    grande: function (i, l) { var p = leggiProve()[i]; if (p) apriGrande(p, l, document.body); } };

  // L3 22/12 (servizio vero, punto 7a, e passo L3, punto 5): «Le tue prove» più vecchie di 30 giorni si cancellano appena il sito
  // si apre, in ogni pagina (prima solo aprendo la prova o la pagina #/prova): così vale quello che dice l'informativa
  try { leggiProve(); } catch (e) { /* niente */ }
})();
