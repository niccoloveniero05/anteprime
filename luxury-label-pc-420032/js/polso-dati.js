// Prova al polso: indirizzo del servizio vero che mette l'orologio sulla foto del cliente (Cloudflare Pages, vedi
// progetti/01-prova-al-polso/servizio-pages/). Vuoto = spento.
// L3 22/12: il servizio vero è acceso solo con POLSO_SERVIZIO e POLSO_TURNSTILE (chiave pubblica della casella anti-robot)
// pieni tutti e due; si riempiono solo dopo aver pubblicato il polso.js del 22/12 (LEGGIMI del servizio, «Come si accende»,
// punto 0). Col solo POLSO_SERVIZIO la finestra dice «la prova adesso non è disponibile» e non manda niente a nessuno.
// L 22/12 (voce 25, scelta A di Luca): senza servizio, senza ponte e senza un esempio del pezzo in POLSO_DEMO la prova è
// spenta: «Provalo» mostra subito l'avviso «arriva a breve» e la finestra non si apre.
// 18/12 sera (Luca): tolte le immagini sul polso modello fatte con l'IA (POLSO_PRONTI, POLSO_SEZIONE): resta solo la
// prova sulla foto del cliente.
window.POLSO_SERVIZIO = '';
window.POLSO_TURNSTILE = '';
// 21/12 (L): nelle anteprime, senza servizio e senza ponte, i pezzi qui sotto mostrano un esempio fatto a mano col ChatGPT di
// Elia. Vuoto = prova spenta per tutti i pezzi
window.POLSO_DEMO = {};
// 21/12 (L): ponte di prova per Luca e collaboratori (Claude fa la prova a mano col ChatGPT di Elia). Vale solo con
// POLSO_SERVIZIO e POLSO_TURNSTILE vuoti; la casella del consenso dice che la foto passa dal nostro server di prova (voce 33).
// L3 22/12 (scelta 9B di Luca): il ponte è acceso solo quando Luca o i collaboratori provano: al tocco di «Provalo» il sito
// chiede /api/acceso e, se è spento, mostra «arriva a breve» senza aprire la finestra. Sul dominio vero va vuoto.
window.POLSO_PONTE = 'https://luxury-label-ponte.pages.dev/api/';
